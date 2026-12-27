import { VRIXORA_SOCIAL_META } from "../lib/vrixora-social";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ContactButton } from "../components/vrixora/contact";
import {
  NO_COMMITMENT,
  TUKTUK_CLIENT_URL,
  TUKTUK_DRIVER_URL,
  VRIXORA_EMAIL,
  VRIXORA_EMAIL_URL,
} from "../lib/vrixora-contact";
export const Route = createFileRoute("/soporte")({
  head: () => ({
    meta: [
      ...VRIXORA_SOCIAL_META,
      { title: "Contacto y soporte | Vrixora" },
      {
        name: "description",
        content:
          "Habla con Vrixora para un diagnóstico sin compromiso o encuentra los accesos a TukTuk.",
      },
    ],
    links: [{ rel: "canonical", href: "https://www.vrixora.com/soporte" }],
  }),
  component: SupportPage,
});
const TUKTUK_SUPPORT_EMAIL = "tuktuk@vrixora.com";
const faqs = [
  {
    q: "¿Qué es Vrixora?",
    a: "Vrixora desarrolla soluciones digitales e implementa agentes de inteligencia artificial para la gestión de negocios.",
  },
  {
    q: "¿Ofrecen desarrollo a medida?",
    a: "Sí. Desarrollamos aplicaciones y automatizaciones según las necesidades de cada empresa.",
  },
  {
    q: "¿TukTuk funciona sin internet?",
    a: "Sí. TukTuk funciona completamente offline. Todos tus datos se guardan en tu dispositivo.",
  },
  {
    q: "¿Dónde estará disponible TukTuk?",
    a: "Próximamente en Google Play. Estamos afinando los últimos detalles antes de publicarla.",
  },
  {
    q: "¿Se comparten mis datos?",
    a: "No. Nuestros productos priorizan la privacidad y no envían tus datos a terceros.",
  },
];

function SupportPage() {
  return (
    <div className="vx-home vx-section">
      <section className="vx-shell vx-contact-panel">
        <div>
          <span className="vx-eyebrow">Contacto comercial</span>
          <h1>
            Hablemos de <em>tu negocio</em>
          </h1>
          <p>{NO_COMMITMENT}</p>
          <ContactButton>Habla con Vrixora</ContactButton>
          <a href={VRIXORA_EMAIL_URL} className="vx-email">
            {VRIXORA_EMAIL}
          </a>
        </div>
        <div className="vx-contact-notes">
          <h2>Accesos de TukTuk</h2>
          <p>Si necesitas acceder a tu aplicación de transporte:</p>
          <div className="vx-case-links">
            <a href={TUKTUK_CLIENT_URL}>TukTuk Cliente ↗</a>
            <a href={TUKTUK_DRIVER_URL}>TukTuk Conductor ↗</a>
          </div>
        </div>
      </section>
      <div className="vx-shell">
        <h2 className="mt-14 text-2xl font-bold">Soporte por producto</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div className="glass rounded-xl p-6 shadow-[var(--shadow-card)]">
            <div className="flex items-center justify-between">
              <div className="h-9 w-9 rounded-md bg-[image:var(--gradient-brand)]" />
              <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                Disponible
              </span>
            </div>
            <h3 className="mt-4 text-lg font-semibold">TukTuk</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Consultas sobre la app: funciones, respaldos y descarga.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href={`mailto:${TUKTUK_SUPPORT_EMAIL}`}
                className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90"
              >
                {TUKTUK_SUPPORT_EMAIL}
              </a>
              <Link
                to="/tuktuk"
                className="rounded-lg border border-border px-4 py-2 text-sm hover:bg-accent hover:text-accent-foreground"
              >
                Ver producto
              </Link>
            </div>
          </div>

          <div className="glass rounded-xl border border-dashed border-border p-6">
            <div className="flex items-center justify-between">
              <div className="h-9 w-9 rounded-md bg-[image:var(--gradient-brand)] opacity-60" />
              <span className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">
                Próximamente
              </span>
            </div>
            <h3 className="mt-4 text-lg font-semibold">Nuevos productos</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Habilitaremos canales específicos para cada nuevo producto cuando estén disponibles.
            </p>
          </div>
        </div>

        <section className="mt-16">
          <h2 className="text-2xl font-bold md:text-3xl">Preguntas frecuentes</h2>
          <div className="mt-6 divide-y divide-border rounded-xl border border-border glass">
            {faqs.map((f, i) => (
              <FaqItem key={i} q={f.q} a={f.a} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between px-5 py-4 text-left"
      >
        <span className="font-medium">{q}</span>
        <span className={`transition-transform ${open ? "rotate-45" : ""}`}>+</span>
      </button>
      {open && <p className="px-5 pb-5 text-sm text-muted-foreground">{a}</p>}
    </div>
  );
}
