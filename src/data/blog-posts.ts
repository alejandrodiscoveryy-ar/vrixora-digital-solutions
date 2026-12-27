import { TUKTUK_CLIENT_BLOG_SLUG, TUKTUK_CONDUCTOR_BLOG_SLUG } from "../lib/vrixora-contact";

export type BlogSubSection = {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
};

export type BlogSection = {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  links?: { label: string; href: string }[];
  subSections?: BlogSubSection[];
};

export type BlogPost = {
  slug: string;
  title: string;
  summary: string;
  category: string;
  publishedAt: string;
  readingMinutes: number;
  audience?: "cliente" | "conductor" | "vrixora";
  coverCaption?: string;
  supportingImages?: { src: string; alt: string; caption?: string }[];
  author: "Vrixora Solutions";
  coverImage: string;
  coverAlt: string;
  seoTitle: string;
  seoDescription: string;
  canonicalPath: string;
  ogImage: string;
  sections: BlogSection[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: TUKTUK_CLIENT_BLOG_SLUG,
    title: "TukTuk Cliente: solicita tu viaje en La Habana",
    summary:
      "Pide un traslado o un servicio de mensajería, consulta el importe y elige la modalidad que necesitas desde el navegador de tu celular.",
    category: "TukTuk Cliente",
    publishedAt: "2026-12-27",
    readingMinutes: 3,
    audience: "cliente",
    author: "Vrixora Solutions",
    coverImage: "/blog/cliente-viaje-habana-editorial.jpg",
    coverAlt: "Pasajera con celular junto a un taxi en el Malecón habanero",
    coverCaption: "Imagen editorial ilustrativa.",
    supportingImages: [
      {
        src: "/blog/tuktuk-cliente-oficial.jpg",
        alt: "Pieza oficial de TukTuk Cliente sobre el Malecón de La Habana con el mensaje Solicita tu viaje",
      },
      {
        src: "/blog/tuktuk-cliente-contacto.jpg",
        alt: "Tarjeta oficial de atención al cliente de TukTuk para solicitar viajes o mensajería",
      },
    ],
    seoTitle: "TukTuk Cliente: solicita tu viaje en La Habana | Vrixora",
    seoDescription:
      "Solicita viajes y mensajería en La Habana con TukTuk Cliente. Conoce los pasos, modalidades y el canal de atención.",
    canonicalPath: `/blog/${TUKTUK_CLIENT_BLOG_SLUG}`,
    ogImage: "https://www.vrixora.com/blog/cliente-viaje-habana-editorial.jpg",
    sections: [
      {
        title: "Una forma directa de solicitar un traslado",
        paragraphs: [
          "TukTuk conecta a personas que necesitan trasladarse o enviar un paquete con conductores que trabajan con sus propios vehículos en La Habana. Puedes solicitar el servicio directamente desde TukTuk Cliente o pedir ayuda a nuestro equipo de atención.",
          "La aplicación web se abre desde el navegador del celular. No hace falta descargar TukTuk Conductor para pedir un viaje: cada aplicación tiene una función diferente.",
        ],
      },
      {
        title: "Cómo solicitar tu viaje",
        bullets: [
          "Abre TukTuk Cliente e indica si necesitas un traslado de pasajeros o mensajería.",
          "Selecciona el punto de recogida y el destino. Si necesitas una parada intermedia, agrégala antes de confirmar el recorrido.",
          "Indica la modalidad compatible con el servicio y, si corresponde, cuántas personas viajan.",
          "Revisa el recorrido y el importe que muestra la aplicación antes de enviar la solicitud.",
        ],
        paragraphs: [
          "Una solicitud no equivale a una carrera confirmada. La asignación depende de la disponibilidad de conductores compatibles y cercanos.",
        ],
      },
      {
        title: "El vehículo que se ajusta a tu recorrido",
        paragraphs: [
          "Disponemos de modalidades como moto, triciclo, auto, bicitaxi y auto de confort. La aplicación muestra las opciones que correspondan según el recorrido, la modalidad y la disponibilidad del servicio.",
          "Para un envío de mensajería, indica qué necesitas trasladar y facilita los datos necesarios para coordinar la recogida y la entrega. Para un viaje que requiere atención personalizada, puedes escribirnos por WhatsApp.",
        ],
      },
    ],
  },
  {
    slug: TUKTUK_CONDUCTOR_BLOG_SLUG,
    title: "TukTuk Conductor: trabaja con tu propio vehículo",
    summary:
      "Conoce cómo registrarte, activar tu disponibilidad, recibir solicitudes compatibles y gestionar las comisiones desde tu billetera.",
    category: "TukTuk Conductor",
    publishedAt: "2026-12-27",
    readingMinutes: 3,
    audience: "conductor",
    author: "Vrixora Solutions",
    coverImage: "/blog/conductor-vehiculo-propio-editorial.jpg",
    coverAlt: "Conductor junto a su triciclo en una calle habanera",
    coverCaption: "Imagen editorial ilustrativa.",
    supportingImages: [
      {
        src: "/blog/tuktuk-conductor-oficial.jpg",
        alt: "Arte oficial de TukTuk Conductor para triciclos con el crédito inicial de 500 CUP",
        caption:
          "Imagen promocional. Los importes ilustran la interfaz; no representan una garantía de ingresos.",
      },
    ],
    seoTitle: "TukTuk Conductor: trabaja con tu propio vehículo | Vrixora",
    seoDescription:
      "Regístrate en TukTuk Conductor, completa tu perfil y recibe solicitudes según la ubicación y modalidad de tu vehículo.",
    canonicalPath: `/blog/${TUKTUK_CONDUCTOR_BLOG_SLUG}`,
    ogImage: "https://www.vrixora.com/blog/conductor-vehiculo-propio-editorial.jpg",
    sections: [
      {
        title: "Tu vehículo, tus decisiones",
        paragraphs: [
          "TukTuk Conductor te permite trabajar con tu propio vehículo y decidir qué solicitudes deseas aceptar. No es una oferta de empleo con vehículo asignado ni garantiza un número de carreras. La plataforma conecta solicitudes de pasajeros y mensajería con conductores cercanos y compatibles.",
          "La operación se desarrolla en La Habana. Puedes registrarte con las modalidades habilitadas en la aplicación, siempre que tu vehículo cumpla sus requisitos.",
        ],
      },
      {
        title: "Antes de comenzar",
        bullets: [
          "Descarga TukTuk Conductor desde el enlace oficial e inicia sesión con tu cuenta de Google.",
          "Completa tu perfil con tus datos, un número de contacto válido y una foto clara de tu rostro. Una inicial de Google o una foto del vehículo no sustituyen tu retrato.",
          "Registra tu vehículo y verifica que tu perfil esté habilitado.",
          "Selecciona Trabajando y mantén la conexión a Internet, la ubicación precisa y las alertas de carreras activadas.",
        ],
      },
      {
        title: "Cómo funciona el radar y la billetera",
        paragraphs: [
          "El radar prioriza las solicitudes cercanas a tu ubicación y compatibles con tu vehículo para evitar desplazamientos innecesarios. Antes de aceptar, revisa la información y el importe del servicio. Después, completa el recorrido y finalízalo en la aplicación.",
          "La comisión general de TukTuk es del 15 % por carrera realizada. Para comenzar, los conductores elegibles disponen de hasta 500 CUP de crédito para cubrir la comisión de su primera carrera. Es crédito para la comisión, no dinero que puedas retirar. Si la comisión supera el crédito disponible o ya lo utilizaste, necesitarás saldo adicional y deberás regularizar el crédito cuando corresponda.",
          "Desde Billetera puedes consultar el saldo disponible y solicitar una recarga cuando la necesites. La cantidad de viajes y los ingresos dependen de la demanda y de los servicios que decidas aceptar.",
        ],
      },
    ],
  },
  {
    slug: "agentes-inteligencia-artificial-gestion-pymes-mipymes",
    title: "Agentes de inteligencia artificial para pymes y mipymes",
    summary:
      "Vrixora implementa y gestiona agentes a la medida de tu negocio para automatizar tareas, organizar operaciones y dar seguimiento a tus clientes.",
    category: "Vrixora Solutions",
    publishedAt: "2026-12-27",
    readingMinutes: 4,
    audience: "vrixora",
    author: "Vrixora Solutions",
    coverImage: "/blog/agentes-ia-pymes-editorial.jpg",
    coverAlt:
      "Equipo de una pequeña empresa trabajando con herramientas digitales y automatización",
    coverCaption: "Imagen editorial ilustrativa.",
    seoTitle: "Agentes de inteligencia artificial para pymes y mipymes | Vrixora",
    seoDescription:
      "Conoce los módulos de automatización y gestión de Vrixora Solutions para pymes y mipymes. Solicita un diagnóstico sin compromiso.",
    canonicalPath: "/blog/agentes-inteligencia-artificial-gestion-pymes-mipymes",
    ogImage: "https://www.vrixora.com/blog/agentes-ia-pymes-editorial.jpg",
    sections: [
      {
        title: "Aplicaciones inteligentes para negocios inteligentes",
        paragraphs: [
          "Atender consultas, revisar pedidos, dar seguimiento a las ventas y consolidar datos son tareas que cada día consumen parte del tiempo de un negocio. Vrixora implementa y gestiona agentes de inteligencia artificial para apoyar esos procesos y que puedas concentrarte en hacer crecer tu empresa.",
          "No se trata de contratar un paquete de herramientas idéntico para todos. Cada cliente define sus necesidades y selecciona las funciones que necesita.",
        ],
      },
      {
        title: "Qué funciones podemos integrar",
        bullets: [
          "Atención al cliente: respuestas a consultas frecuentes y derivación de casos que requieren intervención humana.",
          "Ventas y facturación: seguimiento de pedidos, estados y cobros, según los sistemas autorizados por la empresa.",
          "Contabilidad y gestión económica: apoyo al registro, organización y análisis de ingresos, gastos y reportes. Las decisiones y responsabilidades profesionales siguen en manos del equipo correspondiente.",
          "Operaciones: seguimiento de inventarios, movimientos de almacén, alertas de reposición y cierres de caja.",
          "Marketing y redes sociales: preparación de contenido, calendarios y seguimiento de publicaciones, con aprobación del cliente.",
        ],
      },
      {
        title: "Cómo se implementa el servicio",
        paragraphs: [
          "Empezamos con un diagnóstico para entender cómo trabaja tu negocio, qué herramientas utiliza y qué información puede consultar el agente. Después definimos una propuesta a medida, realizamos una prueba supervisada y acordamos la gestión y el soporte necesarios.",
          "El cliente define quién puede acceder a sus datos y qué decisiones requieren su autorización. Las tareas sensibles deben quedar sujetas a revisión o autorización humana según el proceso acordado.",
        ],
      },
      {
        title: "Nuestra experiencia con TukTuk",
        paragraphs: [
          "TukTuk es uno de los proyectos propios en los que Vrixora pone en práctica este enfoque de gestión y automatización.",
        ],
      },
    ],
  },
  {
    slug: "como-saber-si-tu-negocio-genera-ganancias",
    title: "Cómo saber si tu negocio realmente está generando ganancias",
    summary:
      "Aprende una forma práctica de medir rentabilidad con indicadores simples para tomar decisiones sin depender de intuición.",
    category: "Finanzas para negocios",
    publishedAt: "2026-07-30",
    readingMinutes: 7,
    author: "Vrixora Solutions",
    coverImage: "/blog/negocio-rentabilidad-editorial.jpg",
    coverAlt:
      "Propietaria de un pequeño negocio revisando su contabilidad y calculando la rentabilidad",
    coverCaption: "Imagen editorial ilustrativa.",
    seoTitle: "Cómo saber si tu negocio genera ganancias | Blog Vrixora",
    seoDescription:
      "Guía clara para calcular utilidad real, punto de equilibrio y flujo de caja para saber si tu negocio gana dinero de verdad.",
    canonicalPath: "/blog/como-saber-si-tu-negocio-genera-ganancias",
    ogImage: "https://www.vrixora.com/blog/negocio-rentabilidad-editorial.jpg",
    sections: [
      {
        title: "Empieza por separar ingresos, costos y gastos",
        paragraphs: [
          "Muchos negocios confunden vender más con ganar más. El primer paso es separar en categorías lo que entra y lo que sale.",
          "Si no distingues costos directos de operación y gastos generales, el resultado que ves puede estar inflado y llevarte a decisiones equivocadas.",
        ],
        bullets: [
          "Ingresos: todo lo cobrado por tus servicios.",
          "Costos directos: combustible, mantenimiento, comisiones o pagos vinculados al servicio.",
          "Gastos operativos: teléfono, internet, alquiler, salarios administrativos y otros fijos.",
        ],
      },
      {
        title: "Calcula utilidad bruta y utilidad neta cada semana",
        paragraphs: [
          "La utilidad bruta te muestra si tu operación principal es saludable. El resultado neto, después de todos los gastos e impuestos que correspondan, ayuda a evaluar si el negocio es rentable.",
          "Haz este corte semanalmente para detectar desviaciones rápido, no solo al cierre del mes.",
        ],
        bullets: [
          "Utilidad bruta = ingresos - costos directos.",
          "Resultado antes de impuestos = utilidad bruta - gastos operativos y otros gastos aplicables.",
          "Si la utilidad neta cae por dos semanas seguidas, revisa precios, rutas y gastos recurrentes.",
        ],
      },
      {
        title: "Controla flujo de caja y punto de equilibrio",
        paragraphs: [
          "Un negocio puede ser rentable en papel y aun así quedarse sin efectivo. Por eso debes mirar flujo de caja y punto de equilibrio en paralelo.",
        ],
        subSections: [
          {
            title: "Flujo de caja",
            paragraphs: [
              "Registra cuándo realmente cobras y cuándo realmente pagas. Esta vista evita sorpresas de liquidez.",
            ],
          },
          {
            title: "Punto de equilibrio",
            paragraphs: [
              "Define cuántas ventas o servicios necesitas para cubrir todos tus costos. Una vez cubiertos los costos, cada venta adicional aporta su margen después de los costos variables.",
            ],
          },
        ],
      },
      {
        title: "Toma decisiones con indicadores simples",
        paragraphs: [
          "No necesitas un sistema complejo para empezar. Necesitas consistencia en los datos y foco en pocos indicadores clave.",
        ],
        bullets: [
          "Margen neto (%): (utilidad neta / ingresos) × 100.",
          "Costo por servicio: costos directos / cantidad de servicios.",
          "Variación semanal de gastos: ayuda a detectar fugas rápido.",
        ],
        links: [
          { label: "Conoce nuestros servicios", href: "/servicios" },
          { label: "Descubre TukTuk Control", href: "/tuktuk" },
        ],
      },
    ],
  },
  {
    slug: "ventajas-de-digitalizar-la-gestion-de-un-vehiculo-electrico",
    title: "Ventajas de digitalizar la gestión de un vehículo eléctrico",
    summary:
      "Descubre cómo pasar de libretas a registros digitales mejora control, reduce errores y acelera decisiones operativas.",
    category: "Operación y productividad",
    publishedAt: "2026-07-24",
    readingMinutes: 6,
    author: "Vrixora Solutions",
    coverImage: "/blog/vehiculo-electrico-gestion-editorial.jpg",
    coverAlt: "Conductor de triciclo eléctrico revisando datos junto al punto de carga",
    coverCaption: "Imagen editorial ilustrativa.",
    seoTitle: "Ventajas de digitalizar la gestión de un vehículo eléctrico | Vrixora",
    seoDescription:
      "Beneficios concretos de registrar ingresos, gastos, kilometraje y mantenimiento en una app para operar con más control.",
    canonicalPath: "/blog/ventajas-de-digitalizar-la-gestion-de-un-vehiculo-electrico",
    ogImage: "https://www.vrixora.com/blog/vehiculo-electrico-gestion-editorial.jpg",
    sections: [
      {
        title: "Dejar el papel reduce errores desde el primer día",
        paragraphs: [
          "Las notas manuales suelen perderse, duplicarse o quedar incompletas. En operación diaria, eso afecta tus decisiones financieras.",
          "Con una herramienta digital, cada registro queda con estructura y fecha, lo que facilita revisar y comparar información.",
        ],
      },
      {
        title: "Tienes visibilidad inmediata de ingresos y gastos",
        paragraphs: [
          "Cuando los datos se registran en el momento, puedes ver resultados de la jornada sin esperar al cierre del mes.",
        ],
        bullets: [
          "Identificas rutas o turnos más rentables.",
          "Detectas picos de gasto en combustible o mantenimiento.",
          "Ajustas precios y metas con datos reales.",
        ],
      },
      {
        title: "Mejoras mantenimiento y vida útil del vehículo",
        paragraphs: [
          "Un historial digital ayuda a no depender de memoria para saber cuándo toca servicio, cambio de piezas o revisión de batería.",
        ],
        subSections: [
          {
            title: "Mantenimientos preventivos",
            bullets: [
              "Programar mantenimientos reduce paradas imprevistas.",
              "Registrar repuestos y fechas evita repetir trabajos.",
            ],
          },
          {
            title: "Control de batería",
            paragraphs: [
              "Registrar voltaje de forma periódica permite anticipar caídas de rendimiento y planificar reemplazos.",
            ],
          },
        ],
      },
      {
        title: "La sincronización aporta continuidad operativa",
        paragraphs: [
          "Las herramientas con funciones sin conexión pueden registrar ciertos datos al perder cobertura y sincronizarlos cuando vuelve Internet. Las solicitudes de viaje en tiempo real requieren conexión.",
          "Además, contar con respaldo facilita recuperación de datos ante cambio o pérdida de dispositivo.",
        ],
        links: [
          { label: "Ver TukTuk Control", href: "/tuktuk" },
          { label: "Hablar con nuestro equipo", href: "/soporte" },
        ],
      },
    ],
  },
  {
    slug: "como-controlar-ingresos-y-gastos-en-transporte",
    title: "Cómo controlar los ingresos y gastos de un negocio de transporte",
    summary:
      "Una metodología práctica para registrar operaciones diarias, organizar categorías y mejorar margen con decisiones basadas en datos.",
    category: "Gestión financiera",
    publishedAt: "2026-07-18",
    readingMinutes: 8,
    author: "Vrixora Solutions",
    coverImage: "/blog/transporte-finanzas-editorial.jpg",
    coverAlt: "Operador de transporte revisando recibos e ingresos y gastos diarios",
    coverCaption: "Imagen editorial ilustrativa.",
    seoTitle: "Control de ingresos y gastos para transporte | Blog Vrixora",
    seoDescription:
      "Guía paso a paso para organizar finanzas de un negocio de transporte y tomar mejores decisiones con información diaria.",
    canonicalPath: "/blog/como-controlar-ingresos-y-gastos-en-transporte",
    ogImage: "https://www.vrixora.com/blog/transporte-finanzas-editorial.jpg",
    sections: [
      {
        title: "Define un método único de registro diario",
        paragraphs: [
          "El control financiero empieza con disciplina. Si cada conductor o responsable anota distinto, no hay forma de comparar resultados.",
          "Establece campos obligatorios por jornada para que toda la operación hable el mismo idioma.",
        ],
        bullets: [
          "Fecha y turno.",
          "Total de ingresos cobrados.",
          "Gastos del día por categoría.",
          "Kilometraje recorrido.",
        ],
      },
      {
        title: "Clasifica gastos en categorías útiles",
        paragraphs: [
          "Además del importe, importa conocer a qué corresponde cada gasto. La categorización correcta permite encontrar oportunidades de ahorro.",
        ],
        bullets: [
          "Combustible o carga eléctrica.",
          "Mantenimiento preventivo y correctivo.",
          "Peajes, parqueos o permisos.",
          "Comisiones y gastos administrativos.",
        ],
      },
      {
        title: "Analiza resultados por período corto",
        paragraphs: [
          "Revisar datos semanalmente acelera mejoras. Un análisis mensual llega tarde cuando hay fugas de gasto o caídas de ingreso.",
        ],
        subSections: [
          {
            title: "Indicadores mínimos recomendados",
            bullets: [
              "Ingreso promedio por día.",
              "Gasto promedio por día.",
              "Margen por jornada.",
              "Costo por kilómetro.",
            ],
          },
          {
            title: "Alertas operativas",
            paragraphs: [
              "Si el gasto sube y el ingreso no crece al mismo ritmo, necesitas ajustar rutas, horarios o políticas de mantenimiento.",
            ],
          },
        ],
      },
      {
        title: "Digitaliza para escalar con control",
        paragraphs: [
          "Cuando pasas de una libreta a una aplicación, ganas velocidad para registrar, analizar y decidir. También reduces dependencia de una sola persona para consolidar datos.",
          "Un sistema digital bien implementado te permite crecer sin perder control financiero.",
        ],
        links: [
          { label: "Explora TukTuk Control", href: "/tuktuk" },
          { label: "Ver servicios de Vrixora", href: "/servicios" },
        ],
      },
    ],
  },
];

export const getBlogPostBySlug = (slug: string) => blogPosts.find((post) => post.slug === slug);

export const getSortedBlogPosts = () =>
  [...blogPosts].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  );

export const formatBlogDate = (isoDate: string) =>
  new Intl.DateTimeFormat("es-ES", {
    timeZone: "UTC",
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(new Date(isoDate));
