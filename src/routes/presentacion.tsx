import { createFileRoute } from "@tanstack/react-router";
import { Index } from "./index";
import {
  VRIXORA_SOCIAL_META,
  VRIXORA_SHARE_TITLE,
  VRIXORA_SHARE_DESCRIPTION,
} from "../lib/vrixora-social";

// Same corporate homepage, with a separate Open Graph identity for fresh shares.
// Keep the original homepage as the canonical search result.
export const Route = createFileRoute("/presentacion")({
  component: Index,
  head: () => ({
    meta: [
      ...VRIXORA_SOCIAL_META,
      { title: "Vrixora | Aplicaciones inteligentes para negocios inteligentes" },
      { name: "description", content: VRIXORA_SHARE_DESCRIPTION },
      { property: "og:title", content: VRIXORA_SHARE_TITLE },
      { property: "og:description", content: VRIXORA_SHARE_DESCRIPTION },
      { property: "og:url", content: "https://www.vrixora.com/presentacion" },
      { name: "twitter:title", content: VRIXORA_SHARE_TITLE },
      { name: "twitter:description", content: VRIXORA_SHARE_DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: "https://www.vrixora.com/" }],
  }),
});
