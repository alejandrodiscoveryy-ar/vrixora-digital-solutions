import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useLocation,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";

import { ContactButton } from "../components/vrixora/contact";
import {
  TUKTUK_CLIENT_URL,
  TUKTUK_DRIVER_URL,
  VRIXORA_EMAIL,
  VRIXORA_EMAIL_URL,
} from "../lib/vrixora-contact";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-gradient">404</h1>
        <h2 className="mt-4 text-xl font-semibold">Página no encontrada</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          La página que buscas no existe o ha sido movida.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:opacity-90"
          >
            Volver al inicio
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: unknown; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold">Esta página no cargó</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Algo salió mal. Puedes reintentar o volver al inicio.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
          >
            Reintentar
          </button>
          <a
            href="/"
            className="rounded-md border border-border px-4 py-2 text-sm hover:bg-accent hover:text-accent-foreground"
          >
            Ir al inicio
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Vrixora — Soluciones digitales para negocios" },
      {
        name: "description",
        content:
          "Vrixora desarrolla soluciones digitales para negocios. Descubre TukTuk, la app para controlar ingresos, gastos, kilometraje y mantenimientos.",
      },
      { name: "author", content: "Vrixora" },
      { property: "og:title", content: "Vrixora — Soluciones digitales para negocios" },
      {
        property: "og:description",
        content:
          "Vrixora desarrolla soluciones digitales para negocios. Descubre TukTuk, la app para controlar ingresos, gastos, kilometraje y mantenimientos.",
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Vrixora" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Vrixora — Soluciones digitales para negocios" },
      {
        name: "twitter:description",
        content:
          "Vrixora desarrolla soluciones digitales para negocios. Descubre TukTuk, la app para controlar ingresos, gastos, kilometraje y mantenimientos.",
      },
      { property: "og:image", content: "https://www.vrixora.com/vrixora-logo.png" },
      { name: "twitter:image", content: "https://www.vrixora.com/vrixora-logo.png" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap",
      },
      { rel: "icon", href: "/vrixora-symbol.png", type: "image/png" },
      { rel: "apple-touch-icon", href: "/vrixora-symbol.png" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function Nav() {
  const [open, setOpen] = useState(false);
  const links = [
    { to: "/#que-hacemos", label: "Qué hacemos" },
    { to: "/#servicios", label: "Servicios" },
    { to: "/#como-trabajamos", label: "Cómo trabajamos" },
    { to: "/#casos", label: "Casos" },
    { to: "/#contacto", label: "Contacto" },
  ];
  return (
    <header className="vx-header">
      <div className="vx-shell vx-header-inner">
        <Link to="/" className="vx-brand" aria-label="Vrixora, inicio">
          <img src="/vrixora-symbol.png" alt="" width={231} height={184} />
          <span>
            Vrixora<small>Solutions</small>
          </span>
        </Link>
        <nav className="vx-nav" aria-label="Navegación principal">
          {links.map((l) => (
            <a key={l.to} href={l.to}>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="vx-header-contact">
          <ContactButton>Habla con Vrixora</ContactButton>
        </div>
        <button
          className="vx-menu-toggle"
          type="button"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          aria-controls="vx-mobile-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? (
            <span>×</span>
          ) : (
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>
      {open && (
        <nav id="vx-mobile-nav" className="vx-mobile-nav vx-shell" aria-label="Navegación móvil">
          {links.map((l) => (
            <a key={l.to} href={l.to} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
          <ContactButton>Habla con Vrixora</ContactButton>
        </nav>
      )}
    </header>
  );
}

function Footer() {
  return (
    <footer className="vx-footer">
      <div className="vx-shell vx-footer-grid">
        <div>
          <Link to="/" className="vx-brand">
            <img src="/vrixora-symbol.png" alt="" width={231} height={184} />
            <span>
              Vrixora<small>Solutions</small>
            </span>
          </Link>
          <p>Implementación y gestión para negocios.</p>
          <a href={VRIXORA_EMAIL_URL}>{VRIXORA_EMAIL}</a>
        </div>
        <div>
          <h2>Vrixora</h2>
          <a href="/#servicios">Servicios</a>
          <a href="/#casos">Casos</a>
          <Link to="/blog">Blog</Link>
          <Link to="/soporte">Contacto y soporte</Link>
        </div>
        <div>
          <h2>TukTuk</h2>
          <a href={TUKTUK_CLIENT_URL}>Cliente</a>
          <a href={TUKTUK_DRIVER_URL}>Conductor</a>
          <Link to="/tuktuk">TukTuk Control</Link>
        </div>
        <div>
          <h2>Información</h2>
          <Link to="/privacidad">Privacidad</Link>
          <Link to="/terminos">Términos y condiciones</Link>
          <a href="https://admin.vrixora.com">Área admin</a>
          <Link to="/admin">Admin</Link>
        </div>
      </div>
      <div className="vx-shell vx-footer-bottom">
        © {new Date().getFullYear()} Vrixora Solutions.
      </div>
    </footer>
  );
}

function LegacyNav() {
  const [open, setOpen] = useState(false);
  const links = [
    { to: "/", label: "Inicio" },
    { to: "/soluciones", label: "Soluciones" },
    { to: "/blog", label: "Blog" },
    { to: "/servicios", label: "Servicios" },
    { to: "/soporte", label: "Soporte" },
    { to: "/privacidad", label: "Privacidad" },
  ] as const;

  return (
    <header className="sticky top-0 z-50 glass">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link to="/" aria-label="VRIXORA Solutions — Inicio">
          <span className="inline-flex items-center gap-2">
            <img
              src="/vrixora-symbol.png"
              alt=""
              width={231}
              height={184}
              className="h-8 w-auto shrink-0 object-contain"
            />
            <span className="text-sm font-semibold tracking-wide">VRIXORA Solutions</span>
          </span>
        </Link>
        <nav className="hidden gap-8 md:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              activeProps={{ className: "text-sm text-foreground font-medium" }}
              activeOptions={{ exact: l.to === "/" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="hidden md:block">
          <a
            href="https://admin.vrixora.com"
            className="rounded-md border border-border px-3 py-1.5 text-xs text-muted-foreground hover:text-foreground"
          >
            Área admin
          </a>
        </div>
        <button
          className="rounded-md border border-border p-2 md:hidden"
          aria-label="Abrir menú"
          onClick={() => setOpen((v) => !v)}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>
      </div>
      {open && (
        <div className="border-t border-border md:hidden">
          <div className="mx-auto flex max-w-6xl flex-col px-6 py-3">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="py-2 text-sm text-muted-foreground hover:text-foreground"
              >
                {l.label}
              </Link>
            ))}
            <a
              href="https://admin.vrixora.com"
              onClick={() => setOpen(false)}
              className="py-2 text-sm text-muted-foreground hover:text-foreground"
            >
              Área admin
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

function LegacyFooter() {
  return (
    <footer className="mt-24 border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 py-10 md:flex-row md:items-center">
        <div>
          <span className="inline-flex items-center gap-2">
            <img
              src="/vrixora-symbol.png"
              alt=""
              width={231}
              height={184}
              className="h-8 w-auto shrink-0 object-contain"
            />
            <span className="text-sm font-semibold tracking-wide">VRIXORA Solutions</span>
          </span>
          <p className="mt-2 text-xs text-muted-foreground">
            © {new Date().getFullYear()} Vrixora. Soluciones digitales para negocios.
          </p>
        </div>
        <div className="flex flex-wrap gap-6 text-xs text-muted-foreground">
          <Link to="/soluciones" className="hover:text-foreground">
            Soluciones
          </Link>
          <Link to="/blog" className="hover:text-foreground">
            Blog
          </Link>
          <Link to="/tuktuk" className="hover:text-foreground">
            TukTuk
          </Link>
          <Link to="/servicios" className="hover:text-foreground">
            Servicios
          </Link>
          <Link to="/soporte" className="hover:text-foreground">
            Soporte
          </Link>
          <Link to="/privacidad" className="hover:text-foreground">
            Privacidad
          </Link>
          <Link to="/terminos" className="hover:text-foreground">
            Términos y condiciones
          </Link>
          <Link to="/admin" className="hover:text-foreground">
            Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useLocation({ select: (location) => location.pathname });
  const showCorporateContact =
    ["/", "/servicios", "/soluciones", "/soporte", "/blog"].includes(pathname) ||
    pathname.startsWith("/blog/");
  return (
    <QueryClientProvider client={queryClient}>
      <div className="flex min-h-screen flex-col">
        {showCorporateContact ? <Nav /> : <LegacyNav />}
        <main className="flex-1">
          <Outlet />
        </main>
        {showCorporateContact ? <Footer /> : <LegacyFooter />}
        {showCorporateContact && <ContactButton floating>Habla con Vrixora</ContactButton>}
      </div>
    </QueryClientProvider>
  );
}
