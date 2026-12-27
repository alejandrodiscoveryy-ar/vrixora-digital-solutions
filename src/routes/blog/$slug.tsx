import { BrandSlogan } from "../../components/vrixora/brand-slogan";
import { VRIXORA_SHARE_TITLE } from "../../lib/vrixora-social";
import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { formatBlogDate, getBlogPostBySlug, type BlogPost } from "../../data/blog-posts";
import { ContactButton } from "../../components/vrixora/contact";
import {
  TUKTUK_CLIENT_URL,
  TUKTUK_DRIVER_URL,
  TUKTUK_DRIVER_WEB_URL,
  TUKTUK_SUPPORT_WHATSAPP_URL,
  VRIXORA_EMAIL,
  VRIXORA_EMAIL_URL,
} from "../../lib/vrixora-contact";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = getBlogPostBySlug(params.slug);
    if (!post) throw notFound();
    return { slug: post.slug };
  },
  head: ({ loaderData }) => {
    const post = loaderData && getBlogPostBySlug(loaderData.slug);

    if (!post) {
      return {
        meta: [
          { title: "Artículo no encontrado | Blog Vrixora" },
          {
            name: "description",
            content: "El artículo solicitado no existe o fue movido.",
          },
        ],
      };
    }

    const canonicalUrl = `https://www.vrixora.com${post.canonicalPath}`;

    return {
      meta: [
        { title: post.seoTitle },
        { name: "description", content: post.seoDescription },
        { property: "og:title", content: post.seoTitle },
        { property: "og:description", content: post.seoDescription },
        { property: "og:type", content: "article" },
        { property: "og:url", content: canonicalUrl },
        { property: "og:image", content: post.ogImage },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { property: "og:image:type", content: "image/jpeg" },
        { property: "og:image:alt", content: post.coverAlt },
        { name: "twitter:image", content: post.ogImage },
        { name: "twitter:title", content: post.seoTitle },
        { name: "twitter:description", content: post.seoDescription },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: canonicalUrl }],
    };
  },
  component: BlogArticlePage,
  notFoundComponent: BlogArticleNotFound,
});

function BlogArticleNotFound() {
  return (
    <div className="mx-auto max-w-3xl px-6 pt-20 pb-24 md:pt-28">
      <h1 className="text-3xl font-bold">Artículo no encontrado</h1>
      <p className="mt-4 text-muted-foreground">El contenido que buscas no está disponible.</p>
      <Link
        to="/blog"
        className="mt-6 inline-flex items-center rounded-lg border border-border px-4 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground"
      >
        Volver al blog
      </Link>
    </div>
  );
}

function BlogArticlePage() {
  const { slug } = Route.useLoaderData();
  const post = getBlogPostBySlug(slug);
  if (!post) throw notFound();

  const canonicalUrl = `https://www.vrixora.com${post.canonicalPath}`;
  const encodedUrl = encodeURIComponent(canonicalUrl);
  const encodedTitle = encodeURIComponent(post.title);

  const whatsappUrl = `https://wa.me/?text=${encodedTitle}%20${encodedUrl}`;
  const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`;
  const linkedinUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.seoDescription,
    image: [post.ogImage],
    author: {
      "@type": "Organization",
      name: post.author,
    },
    publisher: {
      "@type": "Organization",
      name: "Vrixora Solutions",
      logo: {
        "@type": "ImageObject",
        url: "https://www.vrixora.com/vrixora-symbol.png",
      },
    },
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    mainEntityOfPage: canonicalUrl,
  };

  return (
    <article
      className={`vx-blog-article mx-auto max-w-4xl px-6 pt-8 pb-16 md:pt-14 ${post.audience ? `vx-blog-${post.audience}` : ""}`}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <Link to="/blog" className="text-sm text-primary hover:underline">
        ← Volver al blog
      </Link>

      <div className="mt-6">
        <span className="vx-blog-badge inline-flex rounded-full px-3 py-1 text-xs font-medium">
          {post.category}
        </span>
        <h1 className="mt-4 text-4xl font-bold leading-tight">{post.title}</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          {formatBlogDate(post.publishedAt)} · {post.readingMinutes} min de lectura · Autor:{" "}
          {post.author}
        </p>
      </div>

      <figure className="mt-7">
        <img
          src={post.coverImage}
          alt={post.coverAlt}
          className="vx-blog-article-cover"
          width={1200}
          height={630}
        />
        {post.coverCaption && (
          <figcaption className="mt-2 text-center text-xs text-muted-foreground">
            {post.coverCaption}
          </figcaption>
        )}
      </figure>

      <div className="mt-10 space-y-10 text-base leading-relaxed">
        {post.sections.map((section) => (
          <section key={section.title}>
            <h2 className="text-2xl font-bold">
              {section.title === VRIXORA_SHARE_TITLE ? <BrandSlogan /> : section.title}
            </h2>

            {section.paragraphs?.map((paragraph) => (
              <p key={paragraph} className="mt-3 text-muted-foreground">
                {paragraph}
              </p>
            ))}

            {section.bullets && (
              <ul className="mt-4 list-disc space-y-2 pl-6 text-muted-foreground">
                {section.bullets.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}

            {section.subSections?.map((sub) => (
              <div key={sub.title} className="mt-6">
                <h3 className="text-xl font-semibold">{sub.title}</h3>

                {sub.paragraphs?.map((paragraph) => (
                  <p key={paragraph} className="mt-3 text-muted-foreground">
                    {paragraph}
                  </p>
                ))}

                {sub.bullets && (
                  <ul className="mt-4 list-disc space-y-2 pl-6 text-muted-foreground">
                    {sub.bullets.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}

            {section.links && (
              <div className="mt-5 flex flex-wrap gap-3">
                {section.links.map((link) => (
                  <a
                    key={link.href + link.label}
                    href={link.href}
                    className="text-sm font-medium text-primary hover:underline"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            )}
          </section>
        ))}
      </div>

      {!!post.supportingImages?.length && (
        <div className="mt-8 flex flex-wrap items-start justify-center gap-4">
          {post.supportingImages.map((art) => (
            <figure key={art.src} className="w-full max-w-xs">
              <img className="w-full rounded-xl" loading="lazy" src={art.src} alt={art.alt} />
              {art.caption && (
                <figcaption className="mt-2 text-center text-xs text-muted-foreground">
                  {art.caption}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      )}
      <ArticleContact post={post} />

      <div className="mt-10 rounded-xl border border-border p-5">
        <h2 className="text-xl font-bold">Comparte este artículo</h2>
        <div className="mt-4 flex flex-wrap gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="rounded-lg border border-border px-4 py-2 text-sm hover:bg-accent hover:text-accent-foreground"
          >
            Compartir en WhatsApp
          </a>
          <a
            href={facebookUrl}
            target="_blank"
            rel="noreferrer"
            className="rounded-lg border border-border px-4 py-2 text-sm hover:bg-accent hover:text-accent-foreground"
          >
            Facebook
          </a>
          <a
            href={linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="rounded-lg border border-border px-4 py-2 text-sm hover:bg-accent hover:text-accent-foreground"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </article>
  );
}

function ArticleContact({ post }: { post: BlogPost }) {
  if (post.audience === "cliente" || post.audience === "conductor") {
    const isClient = post.audience === "cliente";
    return (
      <section
        className="vx-blog-contact mt-10"
        aria-label={isClient ? "TukTuk Cliente" : "TukTuk Conductor"}
      >
        <span className="vx-blog-badge">{post.category}</span>
        <h2 className="mt-3 text-2xl font-bold">
          {isClient ? "Solicita tu viaje" : "Únete a TukTuk Conductor"}
        </h2>
        <div className="mt-4 flex flex-wrap gap-3">
          <a className="vx-blog-primary" href={isClient ? TUKTUK_CLIENT_URL : TUKTUK_DRIVER_URL}>
            {isClient ? "Abrir TukTuk Cliente" : "Descargar TukTuk Conductor"}
          </a>
          {!isClient && (
            <a className="vx-blog-secondary" href={TUKTUK_DRIVER_WEB_URL}>
              Abrir WebApp
            </a>
          )}
          <ContactButton className="vx-blog-whatsapp" href={TUKTUK_SUPPORT_WHATSAPP_URL}>
            WhatsApp TukTuk
          </ContactButton>
        </div>
      </section>
    );
  }
  return (
    <section className="vx-blog-contact mt-10" aria-label="Contacto de Vrixora">
      <span className="vx-blog-badge">Vrixora Solutions</span>
      <h2 className="mt-3 text-2xl font-bold">Hablemos de tu negocio</h2>
      <p className="mt-2 text-muted-foreground">
        Conoce los módulos de Vrixora y solicita un diagnóstico sin compromiso.
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <a className="vx-blog-primary" href="/servicios">
          Ver servicios de Vrixora
        </a>
        <ContactButton className="vx-blog-whatsapp">WhatsApp Vrixora</ContactButton>
        <a className="vx-blog-secondary" href={VRIXORA_EMAIL_URL}>
          {VRIXORA_EMAIL}
        </a>
      </div>
    </section>
  );
}
