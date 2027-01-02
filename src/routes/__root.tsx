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

import {
  Home,
  Layers3,
  BriefcaseBusiness,
  MessageCircle,
  Menu,
  X,
  ChevronRight,
} from "lucide-react";
import { ContactButton } from "../components/vrixora/contact";
import { VrixoraBrandProvider, VrixoraBrandImage } from "../components/vrixora/brand-identity";
import {
  TUKTUK_CLIENT_URL,
  TUKTUK_SUPPORT_WHATSAPP_URL,
  isTuktukBlogPath,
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
      {
        rel: "stylesheet",
        href: `${appCss}${appCss.includes("?") ? "&" : "?"}v=20261227-brand-slogan-ready`,
      },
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

// A deployment can briefly expose an asset before all CDN edges have it.
// Recover only the app stylesheet and only on an actual load failure.
// The retry URL bypasses a cached negative response; healthy loads add no requests.
const recoverAppStyles = String.raw`(() => {
  const started = new Set();
  const processed = new WeakSet();
  function recover(link) {
    if (!(link instanceof HTMLLinkElement) || link.rel !== "stylesheet") return;
    const url = new URL(link.href, location.href);
    if (url.origin !== location.origin ||
        !(/^\/assets\/styles-[a-zA-Z0-9_-]+\.css$/.test(url.pathname) ||
          url.pathname === "/src/styles.css")) return;
    const attempt = Number(link.dataset.vxStyleRetry || 0);
    if (attempt >= 2 || processed.has(link) || (!attempt && started.has(url.pathname))) return;
    processed.add(link);
    started.add(url.pathname);
    const retry = () => {
      url.searchParams.set("vx-retry", String(Date.now()));
      const next = document.createElement("link");
      next.rel = "stylesheet";
      next.href = url.href;
      next.dataset.vxStyleRetry = String(attempt + 1);
      next.addEventListener("load", () => {
        if (!hasAppStyles()) recover(next);
      }, { once: true });
      document.head.appendChild(next);
    };
    if (attempt) window.setTimeout(retry, 1200);
    else retry();
  }
  function hasAppStyles() {
    return getComputedStyle(document.documentElement).getPropertyValue("--vx-cyan").trim() !== "";
  }
  function verifyStyles() {
    if (hasAppStyles()) return;
    document.querySelectorAll('link[rel="stylesheet"]').forEach(recover);
  }
  window.addEventListener("error", (event) => recover(event.target), true);
  document.addEventListener("DOMContentLoaded", verifyStyles, { once: true });
  window.addEventListener("load", verifyStyles, { once: true });
})();`;

// The corporate drawer must work before hydration or if a CDN/module request fails.
// It uses the native modal dialog, normal hrefs and a tiny independent controller.
const activateCorporateMenu = String.raw`(() => {
  const dialogId = "vx-mobile-drawer";
  const opener = () => document.querySelector("[data-vx-menu-open]");
  const menu = () => document.getElementById(dialogId);
  const sync = () => opener()?.setAttribute("aria-expanded", menu()?.open ? "true" : "false");
  function close() {
    const dialog = menu();
    if (dialog?.open) dialog.close();
    sync();
  }
  document.addEventListener("click", (event) => {
    const target = event.target instanceof Element ? event.target : null;
    const dialog = menu();
    if (!target || !dialog) return;
    if (target.closest("[data-vx-menu-open]")) {
      event.preventDefault();
      if (!dialog.open) dialog.showModal();
      sync();
    } else if (target.closest("[data-vx-menu-close]")) {
      event.preventDefault();
      close();
    } else if (target === dialog || (dialog.contains(target) && target.closest("a[href]"))) {
      close();
    }
  }, true);
  document.addEventListener("close", (event) => {
    if (event.target === menu()) sync();
  }, true);
  const media = matchMedia("(min-width: 1025px)");
  media.addEventListener("change", () => { if (media.matches) close(); });
})();`;

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <head>
        <script dangerouslySetInnerHTML={{ __html: recoverAppStyles }} />
        <script dangerouslySetInnerHTML={{ __html: activateCorporateMenu }} />
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

const corporateLinks = [
  { to: "/#que-hacemos", label: "Qué hacemos" },
  { to: "/#servicios", label: "Servicios" },
  { to: "/#como-trabajamos", label: "Cómo trabajamos" },
  { to: "/#casos", label: "Casos" },
  { to: "/tuktuk", label: "TukTuk" },
  { to: "/#contacto", label: "Contacto" },
];

function CorporateBrand() {
  return (
    <Link to="/" className="vx-brand" aria-label="Vrixora Solutions, inicio">
      <VrixoraBrandImage kind="logo" src="/vrixora-logo-completo.svg" alt="Vrixora Solutions" width={172} height={50} />
    </Link>
  );
}

function Nav() {
  return (
    <header className="vx-header">
      <div className="vx-shell vx-header-inner">
        <CorporateBrand />
        <nav className="vx-nav" aria-label="Navegación principal">
          {corporateLinks.map((l) => (
            <a key={l.to} href={l.to}>
              {l.label}
            </a>
          ))}
          <Link to="/blog">Blog</Link>
        </nav>
        <button
          className="vx-menu-toggle"
          type="button"
          aria-label="Abrir menú"
          aria-expanded="false"
          aria-controls="vx-mobile-drawer"
          data-vx-menu-open
          {...{ command: "show-modal", commandfor: "vx-mobile-drawer" }}
        >
          <Menu size={25} aria-hidden="true" />
        </button>
      </div>
      <dialog id="vx-mobile-drawer" className="vx-mobile-drawer" aria-label="Menú de Vrixora">
        <div className="vx-drawer-body">
          <div className="vx-drawer-heading">
            <CorporateBrand />
            <button
              type="button"
              aria-label="Cerrar menú"
              data-vx-menu-close
              {...{ command: "close", commandfor: "vx-mobile-drawer" }}
            >
              <X size={24} />
            </button>
          </div>
          <nav id="vx-mobile-nav" aria-label="Navegación móvil">
            <a href="/">
              Inicio <ChevronRight size={17} />
            </a>
            {corporateLinks.map((l) => (
              <a key={l.to} href={l.to}>
                {l.label}
                <ChevronRight size={17} />
              </a>
            ))}
            <a href="/blog">
              Blog <ChevronRight size={17} />
            </a>
            <a href="/soporte">
              Contacto y soporte <ChevronRight size={17} />
            </a>
          </nav>
        </div>
      </dialog>
    </header>
  );
}

const tabs = [
  { label: "Inicio", to: "/", hash: "", icon: Home },
  { label: "Servicios", to: "/#servicios", hash: "servicios", icon: Layers3 },
  { label: "Casos", to: "/#casos", hash: "casos", icon: BriefcaseBusiness },
  { label: "Contacto", to: "/#contacto", hash: "contacto", icon: MessageCircle },
] as const;

function MobileBottomNav() {
  const location = useLocation();
  const hash = location.hash.replace(/^#/, "");
  const current =
    location.pathname === "/" || location.pathname === "/presentacion"
      ? hash || ""
      : location.pathname === "/servicios"
        ? "servicios"
        : location.pathname === "/soluciones"
          ? "casos"
          : location.pathname === "/soporte"
            ? "contacto"
            : undefined;
  return (
    <nav className="vx-bottom-nav" aria-label="Navegación rápida móvil">
      <div className="vx-bottom-tabs">
        {tabs.map(({ label, to, hash: target, icon: Icon }) => (
          <a key={label} href={to} aria-current={current === target ? "location" : undefined}>
            <Icon size={22} aria-hidden="true" strokeWidth={1.8} />
            <span>{label}</span>
          </a>
        ))}
      </div>
      <div className="vx-bottom-wa-space" aria-hidden="true" />
    </nav>
  );
}

function Footer() {
  return (
    <footer className="vx-footer">
      <div className="vx-shell vx-footer-grid">
        <div>
          <CorporateBrand />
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
          <a href={TUKTUK_DRIVER_URL}>Descargar app conductor</a>
          <a href="/tuktuk">TukTuk Control</a>
        </div>
        <div>
          <h2>Información</h2>
          <Link to="/privacidad">Privacidad</Link>
          <Link to="/terminos">Términos y condiciones</Link>
        </div>
      </div>
      <div className="vx-shell vx-footer-bottom">
        {`© ${new Date().getFullYear()} Vrixora Solutions.`}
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
            <VrixoraBrandImage kind="exterior"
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
            <VrixoraBrandImage kind="exterior"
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
    ["/", "/presentacion", "/servicios", "/soluciones", "/soporte", "/blog"].includes(pathname) ||
    pathname.startsWith("/blog/");
  return (
    <QueryClientProvider client={queryClient}>
      <VrixoraBrandProvider>
      {showCorporateContact ? (
        <div className="vx-corporate-frame">
          <Nav />
          <div className="vx-corporate-scroll">
            <main className="flex-1">
              <Outlet />
            </main>
            <Footer />
          </div>
          <MobileBottomNav />
          {isTuktukBlogPath(pathname) ? (
            <ContactButton floating href={TUKTUK_SUPPORT_WHATSAPP_URL}>
              Habla con TukTuk
            </ContactButton>
          ) : (
            <ContactButton floating>Habla con Vrixora</ContactButton>
          )}
        </div>
      ) : (
        <div className="flex min-h-screen flex-col">
          <LegacyNav />
          <main className="flex-1">
            <Outlet />
          </main>
          <LegacyFooter />
        </div>
      )}
      </VrixoraBrandProvider>
    </QueryClientProvider>
  );
}
