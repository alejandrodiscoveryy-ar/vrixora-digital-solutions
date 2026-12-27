// Corporate pages only: product preview metadata retains its existing image.
export const VRIXORA_SOCIAL_IMAGE = "https://www.vrixora.com/vrixora-social-card-v3.jpg";
export const VRIXORA_SOCIAL_META = [
  { property: "og:image", content: VRIXORA_SOCIAL_IMAGE },
  { property: "og:image:secure_url", content: VRIXORA_SOCIAL_IMAGE },
  { property: "og:image:type", content: "image/jpeg" },
  { property: "og:image:width", content: "1200" },
  { property: "og:image:height", content: "630" },
  {
    property: "og:image:alt",
    content: "Vrixora Solutions. Aplicaciones inteligentes para negocios inteligentes.",
  },
  { name: "twitter:image", content: VRIXORA_SOCIAL_IMAGE },
  {
    name: "twitter:image:alt",
    content: "Vrixora Solutions. Aplicaciones inteligentes para negocios inteligentes.",
  },
];

export const VRIXORA_SHARE_TITLE = "Aplicaciones inteligentes para negocios inteligentes";
export const VRIXORA_SHARE_DESCRIPTION =
  "Nos encargamos de las tareas que consumen tu tiempo para que puedas dedicarlo a hacer crecer tu negocio.";
