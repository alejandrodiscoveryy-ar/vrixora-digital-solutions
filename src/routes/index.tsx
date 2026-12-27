import {
  VRIXORA_SOCIAL_META,
  VRIXORA_SHARE_TITLE,
  VRIXORA_SHARE_DESCRIPTION,
} from "../lib/vrixora-social";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  BarChart3,
  Check,
  ChevronDown,
  Headphones,
  Mail,
  MessagesSquare,
  PackageCheck,
  PanelsTopLeft,
} from "lucide-react";
import { ModuleGrid, CasesGrid, FunctionsDiagram } from "../components/vrixora/sections";
import { ContactButton } from "../components/vrixora/contact";
import { NO_COMMITMENT, VRIXORA_EMAIL, VRIXORA_EMAIL_URL } from "../lib/vrixora-contact";

const title = "Vrixora | Implementación y gestión para negocios";
const description =
  "Vrixora implementa y gestiona agentes para atender clientes, dar seguimiento a ventas, ordenar la operación, preparar contenido y entregar reportes. Soluciones a medida para empresas y mipymes.";
export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      ...VRIXORA_SOCIAL_META,
      { title },
      { name: "description", content: description },
      { property: "og:title", content: VRIXORA_SHARE_TITLE },
      { property: "og:description", content: VRIXORA_SHARE_DESCRIPTION },
      { property: "og:url", content: "https://www.vrixora.com/" },
      { name: "twitter:title", content: VRIXORA_SHARE_TITLE },
      { name: "twitter:description", content: VRIXORA_SHARE_DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: "https://www.vrixora.com/" }],
  }),
});

const steps = [
  {
    title: "Diagnóstico",
    detail:
      "Nos reunimos contigo en persona o por llamada para conocer cómo funciona tu negocio, qué tareas te ocupan más tiempo y qué procesos podemos mejorar.",
  },
  {
    title: "Propuesta a medida",
    detail: "Definimos los módulos y el alcance del servicio según las necesidades de tu negocio.",
  },
  {
    title: "Prueba supervisada",
    detail:
      "Probamos la solución contigo y ajustamos su funcionamiento antes de ponerla en marcha.",
  },
  {
    title: "Gestión y soporte mensual",
    detail: "Gestionamos los agentes y ofrecemos soporte mensual para mantenerlos operativos.",
  },
];
const questions = [
  {
    q: "¿Necesito saber de tecnología?",
    a: "No necesitas conocimientos técnicos. Nos encargamos de la implementación y la gestión.",
  },
  {
    q: "¿Tengo que cambiar las herramientas que ya uso?",
    a: "No necesariamente. Evaluamos qué herramientas podemos integrar y si necesitas alguna adicional.",
  },
  {
    q: "¿Puedo contratar un solo módulo?",
    a: "Sí. Puedes contratar un módulo y ampliar el servicio cuando lo necesites.",
  },
  {
    q: "¿Cuánto cuesta?",
    a: "El precio depende de los módulos y del alcance. Te presentamos la cotización después del diagnóstico.",
  },
];

export function Index() {
  return (
    <div className="vx-home">
      <section className="vx-hero vx-shell" aria-labelledby="hero-title">
        <div className="vx-hero-copy">
          <span className="vx-eyebrow vx-hero-eyebrow">
            <span className="vx-dot" /> Implementación · Gestión · Inteligencia artificial
          </span>
          <h1 id="hero-title">
            Aplicaciones inteligentes <em>para negocios inteligentes</em>
          </h1>
          <p className="vx-hero-subtitle">
            Agentes de inteligencia artificial para la gestión de tu negocio
          </p>
          <p className="vx-hero-description">
            Vrixora implementa y gestiona agentes que atienden clientes, dan seguimiento a las
            ventas, organizan la operación y generan reportes. Tú decides, el trabajo repetitivo
            deja de depender de ti.
          </p>
          <div className="vx-hero-actions">
            <div className="vx-hero-primary">
              <ContactButton>Pide tu diagnóstico</ContactButton>
              <span className="vx-no-commitment">
                <Check size={16} aria-hidden="true" /> Primer contacto sin compromiso
              </span>
            </div>
            <a href="#servicios" className="vx-text-link">
              Conoce los servicios <ArrowRight size={18} />
            </a>
          </div>
        </div>
        <div
          className="vx-hero-visual"
          aria-label="Los cinco módulos conectados con Vrixora"
          role="img"
        >
          <div className="vx-diagram-head">
            <span>ECOSISTEMA Vrixora</span>
            <span>
              <i /> CONECTADO
            </span>
          </div>
          <div className="vx-diagram">
            <svg
              className="vx-links-graphic"
              viewBox="0 0 500 340"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="vx-link-gradient" x1="0" y1="0" x2="1" y2="1">
                  <stop stopColor="#00e9f0" />
                  <stop offset="1" stopColor="#5eead4" stopOpacity=".2" />
                </linearGradient>
              </defs>
              <circle
                cx="250"
                cy="183"
                r="112"
                fill="none"
                stroke="#00e9f0"
                strokeOpacity=".15"
                strokeDasharray="3 8"
              />
              <circle cx="250" cy="183" r="142" fill="none" stroke="#00e9f0" strokeOpacity=".08" />
              <g
                fill="none"
                stroke="url(#vx-link-gradient)"
                strokeWidth="1.7"
                vectorEffect="non-scaling-stroke"
              >
                <path d="M250 183 V42" />
                <path d="M250 183 H168 Q148 183 148 145 V115 H65" />
                <path d="M250 183 H332 Q352 183 352 145 V115 H435" />
                <path d="M250 183 H168 Q148 183 148 221 V265 H65" />
                <path d="M250 183 H332 Q352 183 352 221 V265 H435" />
              </g>
              <g fill="#00e9f0" opacity=".8">
                <circle cx="250" cy="91" r="3" />
                <circle cx="148" cy="115" r="3" />
                <circle cx="352" cy="115" r="3" />
                <circle cx="148" cy="265" r="3" />
                <circle cx="352" cy="265" r="3" />
              </g>
            </svg>
            <div className="vx-visual-center">
              <img src="/vrixora-v.svg" alt="" width="3636" height="2932" />
              <small>
                Tu negocio
                <br />
                bajo control
              </small>
            </div>
            {[
              { cls: "a", Label: "Atención al cliente", Icon: Headphones },
              { cls: "b", Label: "Ventas", Icon: MessagesSquare },
              { cls: "c", Label: "Reportes", Icon: BarChart3 },
              { cls: "d", Label: "Operación", Icon: PackageCheck },
              { cls: "e", Label: "Contenido", Icon: PanelsTopLeft },
            ].map(({ cls, Label, Icon }) => (
              <div className={`vx-node vx-node-${cls}`} key={Label}>
                <Icon size={22} strokeWidth={1.6} />
                <span>{Label}</span>
              </div>
            ))}
          </div>
          <div className="vx-visual-footer">
            <span className="vx-dot" /> Gestión a medida <span>Control humano</span>
          </div>
        </div>
      </section>
      <section id="que-hacemos" className="vx-section vx-intro">
        <div className="vx-shell vx-two-column">
          <div>
            <span className="vx-eyebrow">Qué hacemos</span>
            <h2>
              Tu tiempo <em>mejor invertido</em>
            </h2>
          </div>
          <div>
            <p className="vx-lead">
              Conocemos cómo funciona tu negocio e integramos agentes con las herramientas que ya
              utilizas o con las que necesites incorporar.
            </p>
            <p className="vx-inline-check">
              <Check size={18} /> No necesitas conocimientos técnicos.
            </p>
          </div>
        </div>
        <div className="vx-shell">
          <FunctionsDiagram />
        </div>
      </section>
      <section id="servicios" className="vx-section vx-shell">
        <div className="vx-section-heading">
          <div>
            <span className="vx-eyebrow">Servicios por módulos</span>
            <h2>
              Elige los módulos <em>que necesitas</em>
            </h2>
          </div>
          <p>Puedes contratar uno o varios módulos según tus prioridades.</p>
        </div>
        <ModuleGrid />
      </section>
      <section id="como-trabajamos" className="vx-section vx-process">
        <div className="vx-shell">
          <div className="vx-section-heading">
            <div>
              <span className="vx-eyebrow">Cómo trabajamos</span>
              <h2>
                Diagnóstico, implementación <em>y gestión</em>
              </h2>
            </div>
            <p>El servicio incluye cuatro etapas.</p>
          </div>
          <ol className="vx-steps">
            {steps.map((s, i) => (
              <li key={s.title}>
                <span className="vx-step-number">0{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.detail}</p>
              </li>
            ))}
          </ol>
          <div className="vx-control">
            <span>
              <Check size={20} />
            </span>
            <div>
              <strong>Lo básico avanza solo, lo delicado se consulta.</strong>
              <p>Tú mantienes el control de las decisiones importantes.</p>
            </div>
          </div>
        </div>
      </section>
      <section id="casos" className="vx-section vx-shell">
        <div className="vx-section-heading">
          <div>
            <span className="vx-eyebrow">Casos que ya funcionan</span>
            <h2>
              Soluciones <em>en funcionamiento</em>
            </h2>
          </div>
          <p>Implementamos agentes en nuestro propio proyecto y en otros negocios.</p>
        </div>
        <CasesGrid />
      </section>
      <section id="propuesta" className="vx-section vx-proposal">
        <div className="vx-shell vx-two-column">
          <div>
            <span className="vx-eyebrow">Propuesta a medida</span>
            <h2>
              Diseñamos una propuesta <em>a la medida de tu negocio</em>
            </h2>
          </div>
          <div>
            <p className="vx-lead">
              Definimos los servicios según las necesidades y prioridades de tu negocio, con una
              cotización después del diagnóstico.
            </p>
            <p>
              Conversemos sin compromiso y encontremos la solución que mejor se adapte a tu negocio.
            </p>
          </div>
        </div>
      </section>
      <section id="contacto" className="vx-section vx-shell">
        <div className="vx-contact-panel">
          <div>
            <span className="vx-eyebrow">Contacto</span>
            <h2>
              Hablemos de <em>tu negocio</em>
            </h2>
            <p>{NO_COMMITMENT}</p>
            <ContactButton>Habla con Vrixora</ContactButton>
            <a className="vx-email" href={VRIXORA_EMAIL_URL}>
              <Mail size={17} />
              {VRIXORA_EMAIL}
            </a>
          </div>
          <div className="vx-contact-notes">
            <h3>Para comenzar</h3>
            <ul>
              <li>
                <Check size={17} /> El tipo de negocio que tienes
              </li>
              <li>
                <Check size={17} /> Las tareas que consumen más tiempo
              </li>
              <li>
                <Check size={17} /> Los procesos que quieres mejorar
              </li>
            </ul>
          </div>
        </div>
      </section>
      <section id="preguntas" className="vx-section vx-shell vx-faq">
        <div>
          <span className="vx-eyebrow">Preguntas frecuentes</span>
          <h2>
            Lo que debes saber <em>antes de empezar</em>
          </h2>
        </div>
        <div>
          {questions.map(({ q, a }) => (
            <details key={q}>
              <summary>
                {q}
                <ChevronDown size={19} />
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
