import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";
import { impulsaShortLinkResponse } from "./lib/impulsa-short-link";
import { allyShortLinkResponse } from "./lib/ally-short-link";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    try {
      const ally = await allyShortLinkResponse(request);
      if (ally) {
        ally.headers.set("X-TukTuk-Link-Resolver", "aliado-v1");
        return ally;
      }
      const impulsa = await impulsaShortLinkResponse(request);
      if (impulsa) {
        impulsa.headers.set("X-TukTuk-Link-Resolver", "impulsa-fallback-v1");
        return impulsa;
      }
      const handler = await getServerEntry();
      const url = new URL(request.url);
      // Avoid the router's encoding redirect for the literal placeholder:
      // serve the same genuine 404 as the percent-encoded URL.
      const isBlogPlaceholder = url.pathname === "/blog/$slug";
      if (isBlogPlaceholder) url.pathname = "/blog/%24slug";
      const response = await handler.fetch(isBlogPlaceholder ? new Request(url, request) : request, env, ctx);
      return await normalizeCatastrophicSsrResponse(response);
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};
