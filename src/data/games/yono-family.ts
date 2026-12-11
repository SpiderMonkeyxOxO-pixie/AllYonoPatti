import { defineGame } from "./define";
import type { GameEntry } from "./types";

/**
 * Yono-branded platforms supplied by the project owner.
 * All facts not supplied by the owner are marked awaiting verification.
 */
export const yonoFamily: GameEntry[] = [
  defineGame({
    name: "Yono Rummy",
    slug: "yono-rummy",
    downloadUrl: "https://yonorummy044.com/?code=VIPDW9AGUXM&t=1781968802",
    aliases: ["YonoRummy", "Yono Rummy App"],
    category: "Rummy-focused platform",
    featured: true,
    shortDescription:
      "A rummy-first platform in the Yono family that is commonly listed alongside Teen Patti-style card games.",
    fullDescription:
      "Yono Rummy is presented as the card-game centrepiece of the Yono family of apps, with Indian rummy as its headline offering. Listings for the app typically group it with Teen Patti-style table games, which is why it appears in this directory. As with every entry here, we have not independently confirmed its operator, game catalogue, or payment handling, so treat the details on this page as a starting point for your own checks rather than a final answer.",
    // Incidental: the app is described as being grouped with Teen Patti
    // games in third-party listings ("typically group it with"), not as
    // documenting a Teen Patti mode within the app itself.
    teenPattiRelevance: "incidental",
    tags: ["yono", "rummy", "card-games"],
    safetyNotes:
      "Yono-branded apps are distributed under many similar names. Before installing anything, compare the exact app name, publisher, and source against the version you intend to use.",
    relatedGameSlugs: ["yono-games", "yono-777", "ind-rummy", "rummy-888"],
    // Title/meta override: GSC showed /promo-codes/yono-rummy's impressions
    // tripling while its position stayed stuck around 21 — a sign the
    // generic promo title was too close to /games/yono-rummy's own framing
    // to win the broad "yono rummy" query, splitting rather than sharing it.
    // /games/yono-rummy stays the broad-intent page (richer profile
    // content, already cross-linked from here); this override sharpens the
    // promo page toward the narrower "yono rummy promo code" query, honest
    // about no code being on record (promoStatus defaults to
    // awaiting-review).
    promoMetaTitle: "Yono Rummy Promo Code: What's Confirmed So Far",
    promoMetaDescription:
      "Yono Rummy promo code status, checked and explained: no code is currently on record, what that means, and what a future code may include.",
  }),
  defineGame({
    name: "Yono Games",
    slug: "yono-games",
    downloadUrl: "https://yonogamese.com/?code=GK19NGYEZT2&t=1781968659",
    aliases: ["YonoGames", "Yono Game"],
    category: "Multi-game platform",
    featured: true,
    shortDescription:
      "A multi-game hub in the Yono family that reportedly bundles card, spin, and casual titles in one app.",
    fullDescription:
      "Yono Games positions itself as an umbrella app rather than a single game: reports describe a lobby that collects rummy, Teen Patti-style tables, spin-style games, and smaller casual titles behind one login. That breadth is the main reason people search for it, and also the main reason to be careful — a large catalogue makes it harder to judge each individual game. The operator, licensing status, and current game list have not been verified by this directory.",
    // Mode: Teen Patti-style tables are named as a specific, identifiable
    // component of the documented lobby, alongside rummy and spin.
    teenPattiRelevance: "mode",
    tags: ["yono", "multi-game", "card-games"],
    safetyNotes:
      "Multi-game hubs change their catalogues frequently. A review that praised or criticised the app months ago may describe a different set of games than the one you would see today.",
    relatedGameSlugs: ["yono-rummy", "yono-arcade", "yono-vip", "maha-games"],
    // Title/meta override: "yono all games promo code" ranks pos 23.1 on
    // the generic template — a near-miss query close enough to climb with a
    // sharper promo title, honest about no code being on record
    // (promoStatus defaults to awaiting-review).
    promoMetaTitle: "Yono Games Promo Code: What's Confirmed So Far",
    promoMetaDescription:
      "Yono Games promo code status, checked and explained: no code is currently on record, what that means, and what a future code may include.",
  }),
  defineGame({
    name: "Yono 777",
    slug: "yono-777",
    downloadUrl: "https://yononewgames.vip/?code=SCHFQRY8DAS",
    aliases: ["Yono777"],
    category: "Slots-style platform",
    featured: true,
    shortDescription:
      "A slots-leaning entry in the Yono family, usually described with 777-style reel games plus card tables.",
    fullDescription:
      "The '777' in the name signals the focus: Yono 777 is generally described as a slots-style app with reel games as the main draw and card games, including Teen Patti-style tables, as secondary options. Apps in this naming pattern often share design and infrastructure with sibling apps, so experiences reported for one may or may not apply to another. Nothing about its operator or payout behaviour has been independently confirmed for this listing.",
    // Mode: Teen Patti-style tables are named explicitly as a documented
    // secondary option alongside the slots-style main draw.
    teenPattiRelevance: "mode",
    tags: ["yono", "slots", "777"],
    relatedGameSlugs: ["yono-slots", "jaiho-777", "yn-777"],
    // Title/meta override: "yono777 promo code" (pos 11.1) and "yono 777
    // promo code" (pos 16.1) are both near-miss queries on the generic
    // template — a sharper promo title should help both variants, honest
    // about no code being on record (promoStatus defaults to
    // awaiting-review).
    promoMetaTitle: "Yono 777 Promo Code: What's Confirmed So Far",
    promoMetaDescription:
      "Yono 777 promo code status, checked and explained: no code is currently on record, what that means, and what a future code may include.",
  }),
  defineGame({
    name: "Yono Slots",
    slug: "yono-slots",
    downloadUrl: "https://www.uonoslots.fun/?code=59YLFBFUNDL&t=1781968918",
    aliases: ["YonoSlots"],
    category: "Slots-style platform",
    // Reviewed: copy names only "card tables" generically, no Teen Patti text.
    teenPattiRelevance: "none",
    shortDescription:
      "The dedicated slots app of the Yono family, reportedly built around reel and jackpot-style games.",
    fullDescription:
      "Where Yono Games spreads across genres, Yono Slots narrows down to reel-based play. Public descriptions mention a catalogue of slot-machine-style games with themed variations, and some listings mention card tables on the side. Because slots-style apps in this family look very similar to one another, double-check that any review, tutorial, or promo you read actually refers to this exact app. Operator and licensing details are awaiting review.",
    tags: ["yono", "slots"],
    relatedGameSlugs: ["yono-777", "ind-slots", "saga-slots", "slots-winner"],
    promoMetaTitle: "Yono Slots Promo Code: What's Confirmed So Far",
    promoMetaDescription:
      "Yono Slots promo code status, checked and explained: no code is currently on record, what that means, and what a future code may include.",
  }),
  defineGame({
    name: "Yono Arcade",
    slug: "yono-arcade",
    downloadUrl: "https://yonoofficial1.com/?code=96LVCHSK6LN&t=1781968544",
    aliases: ["YonoArcade"],
    category: "Arcade & casual games",
    shortDescription:
      "An arcade-flavoured Yono app that reportedly mixes quick casual games with familiar card options.",
    fullDescription:
      "Yono Arcade is described as the lighter corner of the Yono family — short-session arcade and casual games rather than long card tables, though Teen Patti-style games are reported to appear in its lobby as well. Arcade-style apps in this space frequently rotate their mini-game line-ups, so the catalogue you find may differ from older descriptions. This directory has not verified its operator, game list, or reward mechanics.",
    // Mode: Teen Patti-style games are named as reported lobby content,
    // secondary to the arcade/casual focus, but named specifically rather
    // than left as vague "card games."
    teenPattiRelevance: "mode",
    tags: ["yono", "arcade", "casual"],
    relatedGameSlugs: ["yono-games", "jaiho-arcade", "yono-vip"],
    // Title/meta override: "yono arcade promo" ranks pos 9.3 / 42 impr / 0
    // clicks on the generic template — real query phrasing, honest about no
    // code being on record (promoStatus defaults to awaiting-review).
    promoMetaTitle: "Yono Arcade Promo Code: What's Confirmed So Far",
    promoMetaDescription:
      "Yono Arcade promo code status, checked and explained: no code is currently on record, what that means, and what a future code may include.",
  }),
  defineGame({
    name: "Yono Vip",
    slug: "yono-vip",
    downloadUrl: "https://uonovipplay.vip/?code=9U8GYEWZ9LN&t=1781969008",
    aliases: ["Yono VIP"],
    category: "Multi-game platform",
    // Reviewed: copy names only "card tables" generically, no Teen Patti text.
    teenPattiRelevance: "none",
    shortDescription:
      "A Yono-family app whose 'VIP' branding suggests tiered membership features around a familiar game mix.",
    fullDescription:
      "Yono Vip carries the same core catalogue reported for other Yono apps — card tables and spin-style games — with branding that implies loyalty tiers or membership perks. Treat any specific claims about VIP benefits with extra care: tiered-reward language is exactly where exaggerated marketing tends to concentrate, and none of this app's membership mechanics have been verified. The operator and reward structure are awaiting review.",
    tags: ["yono", "vip", "multi-game"],
    safetyNotes:
      "Be sceptical of screenshots showing VIP reward tables. Membership perks can change or disappear, and images circulating on social media are easy to fabricate.",
    relatedGameSlugs: ["yono-games", "neta-vip", "yono-arcade"],
  }),
  defineGame({
    name: "Yn 777",
    slug: "yn-777",
    downloadUrl: "https://www.y754.com/?code=4SW8P8RDE8P&t=1781968442",
    aliases: ["YN777", "Yn777"],
    category: "Slots-style platform",
    // Reviewed: copy names only "card tables" generically, no Teen Patti text.
    teenPattiRelevance: "none",
    shortDescription:
      "A compactly-named 777-style app associated with the Yono naming family, focused on reel-style games.",
    fullDescription:
      "Yn 777 appears to be a shortened-brand sibling of the Yono 777 line, and descriptions of it follow the same pattern: reel-based 777-style games in front, card tables behind. The abbreviated name makes it especially easy to confuse with lookalike apps, so matching the exact spelling and publisher matters more here than usual. No operator, catalogue, or payment information has been independently confirmed.",
    tags: ["yono", "slots", "777"],
    safetyNotes:
      "Short, generic app names attract imitators. Verify the exact title 'Yn 777' and its publisher before assuming any information you read applies to the app you have found.",
    relatedGameSlugs: ["yono-777", "hindi-777", "777-game"],
  }),
];
