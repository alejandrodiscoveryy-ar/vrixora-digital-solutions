import {
  ArrowUpRight,
  BarChart3,
  Calculator,
  ChartNoAxesCombined,
  Megaphone,
  ReceiptText,
  Share2,
  Check,
  ClipboardList,
  Headphones,
  MessagesSquare,
  PackageCheck,
  PanelsTopLeft,
} from "lucide-react";
import { TUKTUK_CLIENT_URL, TUKTUK_DRIVER_URL } from "../../lib/vrixora-contact";
const modules = [
  {
    icon: Headphones,
    name: "Atención al cliente",
    description:
      "Atendemos las consultas frecuentes de tus clientes y derivamos a tu equipo las situaciones que requieren su intervención.",
  },
  {
    icon: MessagesSquare,
    name: "Ventas y seguimiento",
    description:
      "Registramos los pedidos y damos seguimiento a cada venta para saber qué se solicitó, qué se entregó y qué falta por cobrar.",
  },
  {
    icon: PanelsTopLeft,
    name: "Contenido",
    description:
      "Preparamos materiales y textos para redes sociales con un calendario de publicaciones que requiere tu aprobación.",
  },
  {
    icon: PackageCheck,
    name: "Operación",
    description:
      "Registramos los movimientos de inventario entre almacenes, identificamos los productos más vendidos y avisamos cuándo es necesario reponerlos. Integramos la facturación con el punto de venta y facilitamos la actualización de precios, los cierres de caja y el cuadre de ventas.",
  },
  {
    icon: BarChart3,
    name: "Reportes",
    description:
      "Generamos reportes de ventas, caja e inventario y avisamos cuando algún indicador requiere atención.",
  },
];
export function ModuleGrid() {
  return (
    <div className="vx-modules">
      {modules.map(({ icon: Icon, name, description }, index) => (
        <article className="vx-module" key={name}>
          <div className="vx-module-top">
            <Icon aria-hidden="true" size={27} strokeWidth={1.6} />
            <span>0{index + 1}</span>
          </div>
          <h3>{name}</h3>
          <p>{description}</p>
        </article>
      ))}
    </div>
  );
}

const functions = [
  { label: "Contabilidad", icon: Calculator },
  { label: "Gestión económica", icon: ChartNoAxesCombined },
  { label: "Facturación", icon: ReceiptText },
  { label: "Ventas", icon: MessagesSquare },
  { label: "Marketing", icon: Megaphone },
  { label: "Redes sociales", icon: Share2 },
  { label: "Operaciones", icon: PackageCheck },
  { label: "Atención al cliente", icon: Headphones },
];

export function FunctionsDiagram() {
  return (
    <div className="vx-functions" aria-labelledby="vx-functions-title">
      <div className="vx-functions-hub">
        <img src="/vrixora-v.svg" alt="" width="3636" height="2932" />
        <div>
          <h3 id="vx-functions-title">Un agente para tu negocio</h3>
          <p>Configura el servicio con las funciones que necesitas.</p>
        </div>
      </div>
      <div className="vx-functions-rail" aria-hidden="true" />
      <ul className="vx-functions-grid">
        {functions.map(({ label, icon: Icon }) => (
          <li key={label}>
            <Icon size={22} strokeWidth={1.65} aria-hidden="true" />
            <span>{label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function CasesGrid() {
  return (
    <div className="vx-cases">
      <article id="tuktuk-control" className="vx-case vx-case-featured relative">
        <div className="vx-case-art" aria-hidden="true">
          <img
            src="/tuktuk-brand-mark.svg"
            alt=""
            width={1620}
            height={1620}
            style={{ width: 144, height: 144, maxWidth: "100%", objectFit: "contain", opacity: 1 }}
          />
          <div className="vx-case-route" />
          <span className="vx-case-point vx-case-point-a" />
          <span className="vx-case-point vx-case-point-b" />
        </div>
        <div className="vx-case-content">
          <span className="vx-eyebrow">Proyecto propio</span>
          <h3>
            <a href="/tuktuk" className="after:absolute after:inset-0 after:z-10" style={{ fontWeight: 900, letterSpacing: "-0.045em" }}>
              <span style={{ color: "#FFFFFF" }}>TUK</span><span style={{ color: "#E5A84E" }}>TUK</span>
            </a>
          </h3>
          <p>
            Atención a clientes y conductores, operación diaria, contenido y reportes. Lo que
            ofrecemos a otros es lo que ya probamos en casa, todos los días.
          </p>
          <div className="vx-case-links relative z-20">
            <a href="/tuktuk">
              Ver TukTuk <ArrowUpRight size={15} />
            </a>
            <a href={TUKTUK_CLIENT_URL}>
              Acceso Cliente <ArrowUpRight size={15} />
            </a>
            <a href={TUKTUK_DRIVER_URL}>
              Descargar app conductor <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      </article>
      <article className="vx-case vx-case-secondary">
        <div className="vx-case-art vx-case-art-simple" aria-hidden="true">
          <ClipboardList size={70} strokeWidth={1} />
          <span className="vx-case-check">
            <Check size={24} />
          </span>
        </div>
        <div className="vx-case-content">
          <h3>Implementación en pymes y mipymes</h3>
        </div>
      </article>
    </div>
  );
}
