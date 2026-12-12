import { isIndexableGamePage, isIndexablePromoPage, NOINDEX_RECRAWL_LASTMOD } from "@/lib/seo";
import type { MetadataRoute } from "next";
import { blogPosts, guideArticles } from "@/data/articles";
import { games } from "@/data/games";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "/",
    "/games",
    "/promo-codes",
    "/rewards",
    "/blog",
    "/guides",
    "/about",
    "/contact",
    "/legalities",
    "/terms-and-conditions",
    "/privacy-policy",
    "/disclaimer",
    "/gambling-awareness",
    "/responsible-gaming",
    "/editorial-policy",
    "/corrections-policy",
    "/affiliate-disclosure",
    "/cookie-policy",
    "/copyright",
  ].map((path) => ({
    url: absoluteUrl(path),
    lastModified: new Date("2026-07-17"),
    changeFrequency: "weekly" as const,
  }));

  const gameRoutes = games.flatMap((game) => [
    // Dec 2026 spam update: noindexed game and promo pages stay listed
    // TEMPORARILY with a fresh lastModified so Google recrawls them and sees
    // the noindex sooner. Drop non-indexable entries once GSC shows them as
    // "Excluded by noindex" (target: early January 2027).
    {
      url: absoluteUrl(`/games/${game.slug}`),
      lastModified: isIndexableGamePage(game.slug) ? new Date(game.updatedAt) : NOINDEX_RECRAWL_LASTMOD,
      changeFrequency: "weekly" as const,
      images: [absoluteUrl(game.logo)],
    },
    {
      url: absoluteUrl(`/promo-codes/${game.slug}`),
      lastModified: isIndexablePromoPage(game.slug) ? new Date(game.updatedAt) : NOINDEX_RECRAWL_LASTMOD,
      changeFrequency: "weekly" as const,
    },
  ]);

  const articleRoutes = [
    ...blogPosts.map((post) => ({
      url: absoluteUrl(`/blog/${post.slug}`),
      lastModified: new Date(post.updatedAt),
      changeFrequency: "monthly" as const,
    })),
    ...guideArticles.map((guide) => ({
      url: absoluteUrl(`/guides/${guide.slug}`),
      lastModified: new Date(guide.updatedAt),
      changeFrequency: "monthly" as const,
    })),
  ];

  return [...staticRoutes, ...gameRoutes, ...articleRoutes];
}
