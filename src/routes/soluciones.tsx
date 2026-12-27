import { VRIXORA_SOCIAL_META } from "../lib/vrixora-social";
import { createFileRoute } from "@tanstack/react-router";
import { ContactButton } from "../components/vrixora/contact";
import { CasesGrid } from "../components/vrixora/sections";
export const Route = createFileRoute("/soluciones")({
  head: () => ({
    meta: [
      ...VRIXORA_SOCIAL_META,
      { title: "Casos y soluciones | Vrixora" },
      {
        name: "description",
        content:
          "Casos de implementación y gestión: TukTuk, nuestro proyecto propio, y una mipyme en funcionamiento.",
      },
    ],
    links: [{ rel: "canonical", href: "https://www.vrixora.com/soluciones" }],
  }),
  component: SolucionesPage,
});
function SolucionesPage() {
  return (
    <div className="vx-home vx-section">
      <section className="vx-shell">
        <div className="vx-section-heading">
          <div>
            <span className="vx-eyebrow">Casos que ya funcionan</span>
            <h1>
              Probado en <em>la operación real.</em>
            </h1>
          </div>
          <p>Aplicamos el mismo enfoque a nuestro propio producto y a otros negocios.</p>
        </div>
        <CasesGrid />
        <div className="vx-section-cta">
          <ContactButton>Pide tu diagnóstico</ContactButton>
        </div>
      </section>
    </div>
  );
}
