import type { Metadata } from "next";
import { absoluteUrl, siteConfig } from "./site";

type BuildMetadataInput = {
  title: string;
  description: string;
  /** Route path beginning with "/". Used for the canonical URL. */
  path: string;
  /** Optional Open Graph image path under /public. */
  image?: string;
  /** Set true for pages that should not be indexed. */
  noindex?: boolean;
  /** Optional per-page keywords. Google/Bing ignore this for ranking, but
   * it's harmless and some audit tools still check for it. */
  keywords?: string[];
};

export function buildMetadata({
  title,
  description,
  path,
  image,
  noindex,
  keywords,
}: BuildMetadataInput): Metadata {
  const url = absoluteUrl(path);
  const ogImage = absoluteUrl(image ?? siteConfig.logo);

  return {
    title,
    description,
    keywords,
    authors: [{ name: siteConfig.name, url: siteConfig.url }],
    other: { publisher: siteConfig.name },
    alternates: { canonical: url },
    robots: noindex
      ? { index: false, follow: true }
      : { index: true, follow: true },
    openGraph: {
      title,
      description,
      url,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type: "website",
      images: [{ url: ogImage }],
    },
    twitter: {
      card: "summary",
      title,
      description,
      images: [ogImage],
    },
  };
}

export function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

/**
 * Per-app /promo-codes/[slug] pages allowed into Google's index. Empty by
 * default: after the December 2026 spam update these pages shared one
 * near-identical template (~94% pairwise text overlap) and duplicated each
 * app's /games/[slug] page. Add a slug only once its promo page has been
 * rewritten with genuinely unique content.
 */
export const INDEXABLE_PROMO_SLUGS: ReadonlySet<string> = new Set<string>([]);

export function isIndexablePromoPage(slug: string): boolean {
  return INDEXABLE_PROMO_SLUGS.has(slug);
}

/**
 * Per-app /games/[slug] pages allowed into Google's index. Empty by default:
 * these pages share one near-identical template (~80% pairwise text overlap,
 * identical headings, 13-16 "not verified" hedges each). Add a slug only once
 * its page has been rewritten with genuinely unique, first-hand content.
 */
export const INDEXABLE_GAME_SLUGS: ReadonlySet<string> = new Set<string>([]);

export function isIndexableGamePage(slug: string): boolean {
  return INDEXABLE_GAME_SLUGS.has(slug);
}

/** Fresh lastModified for noindexed URLs kept in the sitemap temporarily (Dec 2026 spam update). */
export const NOINDEX_RECRAWL_LASTMOD = new Date("2026-12-12");
