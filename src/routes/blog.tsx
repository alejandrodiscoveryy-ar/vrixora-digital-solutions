import { Outlet, createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Blog de Vrixora Solutions" },
      {
        name: "description",
        content:
          "Consejos prácticos para mejorar la gestión, la rentabilidad y la operación en negocios de transporte y servicios.",
      },
      { property: "og:title", content: "Blog de Vrixora Solutions" },
      {
        property: "og:description",
        content:
          "Artículos de Vrixora sobre control financiero, digitalización de procesos y gestión de negocios.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.vrixora.com/blog" },
      {
        property: "og:image",
        content: "https://www.vrixora.com/vrixora-logo.png",
      },
    ],
  }),
  component: BlogLayout,
});

function BlogLayout() {
  return <Outlet />;
}
