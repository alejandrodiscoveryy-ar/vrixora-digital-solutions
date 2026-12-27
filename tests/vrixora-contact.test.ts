import test from "node:test";
import assert from "node:assert/strict";
import {
  NO_COMMITMENT,
  TUKTUK_CLIENT_URL,
  TUKTUK_DRIVER_URL,
  VRIXORA_EMAIL_URL,
  VRIXORA_WHATSAPP_MESSAGE,
  VRIXORA_WHATSAPP_URL,
} from "../src/lib/vrixora-contact.ts";

test("commercial contact uses the confirmed WhatsApp and exact message", () => {
  const wa = new URL(VRIXORA_WHATSAPP_URL);
  assert.equal(wa.hostname, "wa.me");
  assert.equal(wa.pathname, "/5352965055");
  assert.equal(
    wa.searchParams.get("text"),
    "Hola, estoy interesado en los servicios que brinda Vrixora.",
  );
  assert.equal(wa.searchParams.get("text"), VRIXORA_WHATSAPP_MESSAGE);
  assert.ok(NO_COMMITMENT.startsWith("El primer contacto no te obliga a contratar."));
  assert.ok(!wa.searchParams.get("text")!.includes("compromiso"));
  assert.equal(VRIXORA_EMAIL_URL, "mailto:vrixoraa@gmail.com");
});

test("the existing TukTuk entry points remain separate", () => {
  assert.equal(TUKTUK_CLIENT_URL, "https://www.vrixora.com/cliente/tuk");
  assert.equal(TUKTUK_DRIVER_URL, "https://www.vrixora.com/tuk");
});
