import { VRIXORA_SOCIAL_META } from "../lib/vrixora-social";
import { createFileRoute } from "@tanstack/react-router";
import { ContactButton } from "../components/vrixora/contact";
import { ModuleGrid } from "../components/vrixora/sections";
export const Route = createFileRoute("/servicios")({
  head: () => ({
    meta: [
      ...VRIXORA_SOCIAL_META,
      { title: "Servicios por módulos | Vrixora" },
      {
        name: "description",
        content:
          "Módulos de atención al cliente, ventas, contenido, operación y reportes para la gestión de tu negocio.",
      },
    ],
    links: [{ rel: "canonical", href: "https://www.vrixora.com/servicios" }],
  }),
  component: ServiciosPage,
});
function ServiciosPage() {
  return (
    <div className="vx-home vx-section">
      <section className="vx-shell">
        <div className="vx-section-heading">
          <div>
            <span className="vx-eyebrow">Servicios por módulos</span>
            <h1>
              Elige los módulos <em>que necesitas</em>
            </h1>
          </div>
          <p>Puedes contratar uno o varios módulos según tus prioridades.</p>
        </div>
        <ModuleGrid />
        <div className="vx-section-cta">
          <ContactButton>Pide tu diagnóstico</ContactButton>
        </div>
      </section>
    </div>
  );
}
