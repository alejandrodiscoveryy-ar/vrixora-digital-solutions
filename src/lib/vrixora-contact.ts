// Commercial enquiries only. Keep the product-support channels separate.
export const VRIXORA_EMAIL = "vrixoraa@gmail.com";
export const VRIXORA_WHATSAPP_MESSAGE =
  "Hola, estoy interesado en los servicios que brinda Vrixora.";
const VRIXORA_WHATSAPP_NUMBER = "5352965055";
export const VRIXORA_WHATSAPP_URL = `https://wa.me/${VRIXORA_WHATSAPP_NUMBER}?text=${encodeURIComponent(VRIXORA_WHATSAPP_MESSAGE)}`;
export const VRIXORA_EMAIL_URL = `mailto:${VRIXORA_EMAIL}`;
export const TUKTUK_CLIENT_URL = "https://www.vrixora.com/cliente/tuk";
export const TUKTUK_DRIVER_URL = "https://www.vrixora.com/tuk";
export const NO_COMMITMENT =
  "El primer contacto no te obliga a contratar. Nos reunimos para conocer las necesidades de tu negocio y definir qué servicios podemos ofrecerte.";

// Public TukTuk support is separate from the commercial Vrixora contact.
export const TUKTUK_SUPPORT_WHATSAPP_URL = "https://wa.me/5355592873";
export const TUKTUK_DRIVER_WEB_URL = "https://www.vrixora.com/tuktuk/app/";
export const TUKTUK_CLIENT_BLOG_SLUG = "tuktuk-cliente-como-solicitar-tu-viaje-en-la-habana";
export const TUKTUK_CONDUCTOR_BLOG_SLUG = "tuktuk-conductor-como-trabajar-con-tu-vehiculo";
export const isTuktukBlogPath = (path: string) =>
  [TUKTUK_CLIENT_BLOG_SLUG, TUKTUK_CONDUCTOR_BLOG_SLUG].some(
    (slug) => path.replace(/\/$/, "") === `/blog/${slug}`,
  );
