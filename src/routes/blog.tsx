import { Outlet, createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Blog de Vrixora Solutions" },
      {
        name: "description",
        content:
          "Novedades de TukTuk Cliente, TukTuk Conductor y los servicios de inteligencia artificial de Vrixora.",
      },
      { property: "og:title", content: "Blog de Vrixora Solutions" },
      {
        property: "og:description",
        content: "Conoce nuestros productos y servicios, con guías prácticas para tu negocio.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.vrixora.com/blog" },
      {
        property: "og:image",
        content: "https://www.vrixora.com/vrixora-social-card-v4.jpg",
      },
    ],
  }),
  component: BlogLayout,
});

function BlogLayout() {
  return <Outlet />;
}
