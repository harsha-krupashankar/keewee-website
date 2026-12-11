import { richTextToPlainText } from "@/lib/format";
import { SITE_URL } from "@/lib/site";
import { urlFor } from "@/sanity/lib/image";
import type {
  BlogIndexPage,
  FaqItem,
  FractionalCmoPage,
  HomePage,
  Post,
  ServicePage,
  SiteSettings,
} from "@/sanity/lib/types";

/**
 * schema.org builders. The root layout emits the Organization and WebSite
 * nodes under stable `@id`s; page-level nodes reference them by id instead of
 * repeating them, so crawlers see one entity graph across the site.
 */

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

const ref = (id: string) => ({ "@id": id });

export function siteGraph(settings?: SiteSettings | null) {
  const name = settings?.title ?? "keewee.in";
  const description = settings?.defaultSeo?.description ?? undefined;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORGANIZATION_ID,
        name,
        url: SITE_URL,
        description,
        slogan: settings?.tagline ?? undefined,
        email: settings?.contactEmail ?? undefined,
        sameAs: settings?.socialLinks?.map((s) => s.href),
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        name,
        url: SITE_URL,
        description,
        inLanguage: "en",
        publisher: ref(ORGANIZATION_ID),
      },
    ],
  };
}

export function faqPage(items?: FaqItem[] | null) {
  if (!items?.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: richTextToPlainText(item.answer),
      },
    })),
  };
}

export function homeWebPage(page: HomePage) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE_URL}/#webpage`,
    url: SITE_URL,
    name: page.seo?.title?.trim() ?? undefined,
    description: page.seo?.description?.trim() ?? undefined,
    dateModified: page._updatedAt,
    isPartOf: ref(WEBSITE_ID),
    about: ref(ORGANIZATION_ID),
  };
}

export function blogPosting(post: Post) {
  const url = `${SITE_URL}/blogs/${post.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    mainEntityOfPage: url,
    url,
    headline: post.title,
    description: post.dek,
    datePublished: post.publishedAt,
    dateModified: post._updatedAt,
    image: post.heroImage?.asset?._ref
      ? urlFor(post.heroImage).width(1200).height(630).fit("crop").url()
      : undefined,
    articleSection: post.category?.title,
    author: post.author
      ? {
          "@type": "Person",
          name: post.author.name,
          jobTitle: post.author.role ?? undefined,
          worksFor: ref(ORGANIZATION_ID),
        }
      : undefined,
    publisher: ref(ORGANIZATION_ID),
    isPartOf: ref(WEBSITE_ID),
    inLanguage: "en",
  };
}

/**
 * The /blogs index as a schema.org Blog listing every post, so crawlers see
 * the archive as one entity rather than an untyped page of links.
 */
export function blogIndex(page: BlogIndexPage) {
  const url = `${SITE_URL}/blogs`;
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${url}#blog`,
    url,
    name: page.seo?.title?.trim() || undefined,
    description: page.seo?.description?.trim() || undefined,
    publisher: ref(ORGANIZATION_ID),
    isPartOf: ref(WEBSITE_ID),
    inLanguage: "en",
    blogPost: page.posts.map((post) => ({
      "@type": "BlogPosting",
      "@id": `${SITE_URL}/blogs/${post.slug}#article`,
      url: `${SITE_URL}/blogs/${post.slug}`,
      headline: post.title,
      datePublished: post.publishedAt,
    })),
  };
}

/**
 * A BreadcrumbList for a page nested under a section (a post under /blogs, a
 * service under /services). The section's name is its header-nav label, so the
 * breadcrumb reads exactly as the menu does and needs no copy of its own; the
 * root crumb is the site title. Returns null when the section is not in the
 * nav, rather than inventing a label.
 */
export function breadcrumbs({
  settings,
  section,
  name,
  path,
}: {
  settings?: SiteSettings | null;
  section: string;
  name: string;
  path: string;
}) {
  const sectionLabel = navLabel(settings, section);
  if (!sectionLabel || !settings?.title) return null;
  const crumbs = [
    { name: settings.title, item: SITE_URL },
    { name: sectionLabel, item: `${SITE_URL}${section}` },
    { name, item: `${SITE_URL}${path}` },
  ];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, i) => ({
      "@type": "ListItem",
      position: i + 1,
      ...crumb,
    })),
  };
}

function navLabel(settings: SiteSettings | null | undefined, href: string) {
  for (const item of settings?.headerNav ?? []) {
    if (item._type === "link" && item.href === href) return item.label;
    if (item._type === "navGroup") {
      const match = item.links.find((link) => link.href === href);
      if (match) return match.label;
    }
  }
  return null;
}

export function service(doc: ServicePage) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL}/services/${doc.slug}#service`,
    url: `${SITE_URL}/services/${doc.slug}`,
    name: doc.category,
    serviceType: doc.category,
    description: doc.heroSub,
    provider: ref(ORGANIZATION_ID),
    hasOfferCatalog: doc.offerings?.length
      ? {
          "@type": "OfferCatalog",
          name: doc.category,
          itemListElement: doc.offerings.map((o) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: o.title, description: o.description },
          })),
        }
      : undefined,
  };
}

/** The /fractional-cmo offer, with each responsibility as a catalog entry. */
export function fractionalCmoService(page: FractionalCmoPage) {
  const url = `${SITE_URL}/fractional-cmo`;
  const name = richTextToPlainText(page.heroHeadline);
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    url,
    name,
    serviceType: page.compareFractionalLabel ?? name,
    description: page.seo?.description?.trim() || page.heroLead || undefined,
    provider: ref(ORGANIZATION_ID),
    hasOfferCatalog: page.duties?.length
      ? {
          "@type": "OfferCatalog",
          name,
          itemListElement: page.duties.map((duty) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: duty.title,
              description: duty.description,
            },
          })),
        }
      : undefined,
  };
}
