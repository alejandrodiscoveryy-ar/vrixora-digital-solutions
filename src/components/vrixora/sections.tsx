import {
  ArrowUpRight,
  BarChart3,
  Check,
  CarFront,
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
      "Respuestas claras y rápidas a las preguntas de siempre. Lo básico se resuelve solo; lo delicado se consulta antes de responder. Ningún cliente olvidado.",
  },
  {
    icon: MessagesSquare,
    name: "Ventas y seguimiento",
    description:
      "Cada interesado registrado con su pedido y su estado. Seguimiento para que ninguna venta se enfríe. Qué se pidió, qué se entregó y qué falta por cobrar.",
  },
  {
    icon: PanelsTopLeft,
    name: "Contenido",
    description:
      "Piezas y textos para redes, preparados con anticipación y con calendario sencillo. Nada se publica sin el visto bueno del cliente.",
  },
  {
    icon: PackageCheck,
    name: "Operación",
    description:
      "Inventario y almacenes con traslados registrados; productos estrella identificados; aviso a tiempo para reponer; facturación y punto de venta conectados; cierre de caja y cuadres de ventas y precios; precios actualizados y ventas cuadradas.",
  },
  {
    icon: BarChart3,
    name: "Reportes",
    description:
      "Resumen claro de ventas, caja e inventario en pocas líneas. Avisos cuando algo necesita atención. Decisiones con datos, no de memoria.",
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

export function CasesGrid() {
  return (
    <div className="vx-cases">
      <article id="tuktuk-control" className="vx-case vx-case-featured">
        <div className="vx-case-art" aria-hidden="true">
          <CarFront className="vx-case-mobility" size={72} strokeWidth={1.25} />
          <div className="vx-case-route" />
          <span className="vx-case-point vx-case-point-a" />
          <span className="vx-case-point vx-case-point-b" />
        </div>
        <div className="vx-case-content">
          <span className="vx-eyebrow">Proyecto propio</span>
          <h3>TukTuk</h3>
          <p>
            Atención a clientes y conductores, operación diaria, contenido y reportes. Lo que
            ofrecemos a otros es lo que ya probamos en casa, todos los días.
          </p>
          <div className="vx-case-links">
            <a href={TUKTUK_CLIENT_URL}>
              Acceso Cliente <ArrowUpRight size={15} />
            </a>
            <a href={TUKTUK_DRIVER_URL}>
              Acceso Conductor <ArrowUpRight size={15} />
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
          <span className="vx-eyebrow">Implementación a medida</span>
          <h3>Una mipyme</h3>
          <p>
            El servicio ya está implementado y funcionando en su operación diaria, con los módulos
            que su negocio necesitaba.
          </p>
        </div>
      </article>
    </div>
  );
}
