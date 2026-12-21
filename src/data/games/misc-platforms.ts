import { defineGame } from "./define";
import type { GameEntry } from "./types";

/**
 * Remaining platforms supplied by the project owner that sit outside the
 * main Yono / Jaiho / Rummy / Spin / Slots naming families.
 */
export const miscPlatforms: GameEntry[] = [
  defineGame({
    name: "101Z",
    slug: "101z",
    downloadUrl: "https://101z19.com/?code=398FMU1E4UC&t=1781948650",
    aliases: ["101z", "101 Z"],
    category: "Multi-game platform",
    // Reviewed: no Teen Patti text anywhere in this entry's copy.
    teenPattiRelevance: "none",
    shortDescription:
      "A tersely-named app in the 101 cluster with a reported mixed catalogue of quick games.",
    fullDescription:
      "101Z is the most cryptic name in this directory, and public documentation is correspondingly thin. It appears to belong to the same 101-branded cluster as Spin 101 and Bingo 101, with reports suggesting a mixed lobby of quick chance-based games. When an app is this hard to research, treat the information gap itself as a signal: you would be relying almost entirely on the operator's own claims, none of which have been verified here.",
    tags: ["numbered", "multi-game"],
    safetyNotes:
      "Very little public information exists about this app. Assume nothing, verify everything, and be cautious with any page claiming detailed knowledge of it.",
    relatedGameSlugs: ["spin-101", "bingo-101"],
  }),
  defineGame({
    name: "777 Game",
    slug: "777-game",
    aliases: ["777Game"],
    category: "Slots-style platform",
    // Reviewed: no Teen Patti text anywhere in this entry's copy.
    teenPattiRelevance: "none",
    shortDescription:
      "A plainly-named 777 app whose reported focus is classic lucky-seven reel play.",
    fullDescription:
      "777 Game strips the formula to its base elements: sevens and reels. Reports describe classic slot-style rounds without the family branding of its Yono and Jaiho counterparts, which may mean an independent operator or simply quieter marketing. The unadorned name makes it particularly prone to confusion with the many other 777-titled apps in circulation. Its operator and catalogue remain unverified.",
    tags: ["slots", "777"],
    relatedGameSlugs: ["yono-777", "jaiho-777", "hindi-777"],
  }),
  defineGame({
    name: "789 Jackpot",
    slug: "789-jackpot",
    downloadUrl: "https://join789jackpots.cc/?code=VJJL7DL96SG&t=1781948943",
    aliases: ["789Jackpot"],
    category: "Slots-style platform",
    // Reviewed: no Teen Patti text anywhere in this entry's copy.
    teenPattiRelevance: "none",
    shortDescription:
      "A jackpot-branded reel app; jackpot terms are exactly the details to verify before believing.",
    fullDescription:
      "789 Jackpot extends the number theme past seven and puts the jackpot promise front and centre. Jackpot mechanics — how prize pools accumulate, who is eligible, and how winners are paid — are among the most misrepresented details in this segment, so any specific jackpot figures you see attributed to this app should be treated as unverified marketing until proven otherwise. This directory has confirmed none of its mechanics.",
    tags: ["slots", "jackpot"],
    safetyNotes:
      "Specific jackpot amounts circulating in ads or messages are unverifiable without operator documentation. Never deposit on the strength of a screenshotted jackpot figure.",
    relatedGameSlugs: ["567-slots", "777-game", "slots-winner"],
  }),
  defineGame({
    name: "Bet 213",
    slug: "bet-213",
    aliases: ["Bet213"],
    category: "Multi-game platform",
    // Reviewed: no Teen Patti text anywhere in this entry's copy.
    teenPattiRelevance: "none",
    shortDescription:
      "An explicitly betting-branded app, which makes local-law checks especially important.",
    fullDescription:
      "Bet 213 carries 'bet' directly in its name, which removes any ambiguity about its category: this is staked gaming, presented as such. That directness has a practical consequence — the legal considerations that apply to real-money gaming apply squarely here, and several Indian states restrict or prohibit such products. Check your state's current rules before going further. The app's operator, catalogue, and licensing are all unverified.",
    tags: ["betting", "multi-game"],
    safetyNotes:
      "Betting-branded apps sit clearly inside real-money gaming regulation. Confirm the current legal position in your state before creating an account or depositing.",
    relatedGameSlugs: ["mbm-bet", "club-inr", "789-jackpot"],
  }),
  defineGame({
    name: "Bingo 101",
    slug: "bingo-101",
    downloadUrl: "https://bingo101.info/?code=3WFYXGESSL8&t=1781949273",
    aliases: ["Bingo101"],
    category: "Bingo-style platform",
    // Reviewed: no Teen Patti text anywhere in this entry's copy.
    teenPattiRelevance: "none",
    shortDescription:
      "A bingo-first app in the 101 cluster, the only bingo-focused title listed here.",
    fullDescription:
      "Bingo 101 brings number-draw bingo to the 101 cluster, making it the only bingo-focused entry in this directory. Bingo's simple format can obscure that staked versions are still gambling products, with the same questions about odds, operators, and fund handling as any slots app. Descriptions suggest standard bingo rooms with themed variations; none of this has been independently confirmed.",
    tags: ["bingo", "numbered"],
    relatedGameSlugs: ["spin-101", "101z"],
  }),
  defineGame({
    name: "Club INR",
    slug: "club-inr",
    downloadUrl: "https://clubinr2.top/?code=WZJ9KYQMY2X&t=1781949863",
    aliases: ["ClubINR"],
    category: "Multi-game platform",
    // Reviewed: copy names only "card tables" generically, no Teen Patti text.
    teenPattiRelevance: "none",
    featured: true,
    shortDescription:
      "A club-styled, rupee-branded platform reportedly organising mixed games in a members' lobby.",
    fullDescription:
      "Club INR combines the members-club framing of Ind Club with the currency branding of INR Rummy: a lobby of mixed games — card tables reportedly among them — presented as a club for Indian players. Club framing plus cash branding is a combination that warrants double care, since both elements are designed to build commitment. Membership mechanics, fund handling, and the operator behind it all remain unverified.",
    tags: ["club", "cash-tables", "multi-game"],
    relatedGameSlugs: ["inr-rummy", "ind-club", "neta-vip"],
  }),
  defineGame({
    name: "Hindi777",
    slug: "hindi-777",
    downloadUrl: "https://www.hindi777agent4.com/?code=7LFAXV7ZFX2&t=1781953691",
    aliases: ["Hindi 777"],
    category: "Slots-style platform",
    // Reviewed: no Teen Patti text anywhere in this entry's copy.
    teenPattiRelevance: "none",
    shortDescription:
      "A 777 app branded for Hindi-speaking players, suggesting localised presentation.",
    fullDescription:
      "Hindi777 is the one app in this directory whose name promises language localisation, pairing lucky-seven reel branding with an explicit appeal to Hindi-speaking players. Whether the interface is genuinely available in Hindi is exactly the kind of claim worth confirming first-hand, since language support listed in promotional material does not always survive into the app itself. Its catalogue and operator details are awaiting review.",
    tags: ["slots", "777", "hindi"],
    relatedGameSlugs: ["777-game", "yn-777", "maha-games"],
  }),
  defineGame({
    name: "Ind Club",
    slug: "ind-club",
    downloadUrl: "https://indclub38.com/?code=W231VYT9S4K&t=1781953944",
    category: "Multi-game platform",
    // Reviewed: no Teen Patti text anywhere in this entry's copy.
    teenPattiRelevance: "none",
    shortDescription:
      "The club-styled hub of the Ind series, reportedly gathering the family's games in one lobby.",
    fullDescription:
      "Ind Club presents itself as the gathering point of the Ind series — a club-styled lobby that reportedly brings the family's rummy, slots, and bingo offerings together. Hub apps concentrate convenience and risk in equal measure: one account touching many staked games means one set of terms governing all of them. Read those terms directly from the operator if you proceed; this directory has not been able to verify them.",
    tags: ["club", "ind-series", "multi-game"],
    relatedGameSlugs: ["ind-rummy", "ind-slots", "club-inr"],
  }),
  defineGame({
    name: "Maha Games",
    slug: "maha-games",
    downloadUrl: "https://mahagames-a.com/?code=J245HMNW4C3&t=1781958855",
    aliases: ["MahaGames"],
    category: "Multi-game platform",
    // Reviewed: no Teen Patti text anywhere in this entry's copy.
    teenPattiRelevance: "none",
    shortDescription:
      "A grandly-named multi-game app whose 'maha' branding promises scale across genres.",
    fullDescription:
      "Maha Games reaches for scale in its very name — 'maha' meaning great — and reports describe a correspondingly broad lobby spanning card, spin, and casual titles. Grand branding sets expectations that catalogues do not always meet, and in this segment catalogue size is also unverifiable without inspection. Judge the app by specifics you can confirm with the operator, none of which have been confirmed here.",
    tags: ["multi-game", "hindi"],
    relatedGameSlugs: ["yono-games", "rummy-ludo", "hindi-777"],
  }),
  defineGame({
    name: "MBM Bet",
    slug: "mbm-bet",
    downloadUrl: "https://www.mbmbet21.com/?code=UPHZHE49PH6&t=1781958952",
    aliases: ["MBMBet"],
    category: "Multi-game platform",
    // Reviewed: no Teen Patti text anywhere in this entry's copy.
    teenPattiRelevance: "none",
    shortDescription:
      "An initialled betting app with minimal public documentation of what the initials stand for.",
    fullDescription:
      "MBM Bet pairs unexplained initials with explicit betting branding, and public information about it is among the thinnest in this directory — we found no reliable account of what MBM stands for or who operates the app. Betting-branded products with opaque ownership are the highest-caution combination this directory lists. If you research it, prioritise identifying the operator before considering anything else; every detail here awaits verification.",
    tags: ["betting", "initials"],
    safetyNotes:
      "Opaque ownership plus betting branding warrants maximum caution. Do not deposit funds with an operator you cannot identify.",
    relatedGameSlugs: ["bet-213", "club-inr"],
  }),
  defineGame({
    name: "Neta Vip",
    slug: "neta-vip",
    downloadUrl: "https://neta7.vip/?code=DR0TFBX29CG&t=1781959176",
    aliases: ["Neta VIP", "NetaVip"],
    category: "Multi-game platform",
    // Reviewed: no Teen Patti text anywhere in this entry's copy.
    teenPattiRelevance: "none",
    shortDescription:
      "A VIP-styled multi-game app whose leader-flavoured branding targets status-conscious players.",
    fullDescription:
      "Neta Vip layers status branding — 'neta' evoking a leader — over what reports suggest is a standard mixed-game lobby. Like Yono Vip, its VIP framing implies membership tiers and perks, claims that live entirely in unverified territory for this listing. Status mechanics are designed to reward continued spending, which is worth keeping in view however the app actually implements them. Operator and catalogue details are awaiting review.",
    tags: ["vip", "multi-game"],
    relatedGameSlugs: ["yono-vip", "club-inr", "maha-games"],
  }),
  defineGame({
    name: "DhanGame",
    slug: "dhan-game",
    downloadUrl: "https://dhanwinplay.com/?code=L2VRQRRF2UK&t=1784778249",
    aliases: ["Dhan Win Play", "DhanWinPlay"],
    category: "Multi-game platform",
    shortDescription:
      "A Teen Patti platform that launched 23 July 2026 at dhanwinplay.com, advertising multiple tables and a launch bonus — not yet independently reviewed.",
    fullDescription:
      "DhanGame launched on 23 July 2026 at dhanwinplay.com, positioning itself around classic Teen Patti with multiple concurrent tables. The operator's own promotional material advertises 'fair and safe play,' round-the-clock support, and the welcome bonus described below — none of these claims have been independently verified by this directory. As with any newly launched platform, treat marketing copy as marketing copy until you've checked the operator's own terms, permissions, and support channels yourself — this directory's platform review guide walks through exactly what to check.",
    informationalStatus:
      "DhanGame launched 23 July 2026. This is a newly added listing — features, terms, and safety details are based on the operator's own promotional materials and have not yet been independently confirmed.",
    rewardInformation:
      "DhanGame advertises a welcome bonus of ₹100–₹500 and a first-deposit match of up to 200%, according to the operator's own promotional materials. Neither figure has been independently verified by this directory, and advertised bonus terms commonly carry wagering requirements or eligibility conditions that aren't disclosed upfront.",
    // Core: operator's own positioning names classic Teen Patti as the
    // headline offering ("positioning itself around classic Teen Patti with
    // multiple concurrent tables"), not one mode among several — unverified
    // but explicit and central, per the entry's own fullDescription above.
    teenPattiRelevance: "core",
    tags: ["newly-launched", "teen-patti"],
    featured: true,
    publishedAt: "2026-07-18",
    updatedAt: "2026-07-23",
  }),
  defineGame({
    name: "VIP Rummy",
    slug: "vip-rummy",
    downloadUrl: "https://viprummy6.com/?code=XSDWNSC153Q&t=1792476153",
    category: "Rummy-focused platform",
    shortDescription:
      "VIP Rummy pairs a crowned-rummy branding with a green-diamond background — launched 20 October 2026.",
    fullDescription:
      "VIP Rummy launched on 20 October 2026 at 8:00 AM IST, pairing a crowned-rummy brand identity with a green-diamond background. Beyond the branding and launch timing, nothing about the app has been independently verified yet — no package name, permissions, signing certificate, welcome bonus, or promo code has been confirmed. Treat marketing copy as marketing copy until this directory's own technical review is complete.",
    informationalStatus:
      "VIP Rummy launched 20 October 2026. This is a newly added listing — features, terms, and safety details are not yet independently confirmed.",
    // Reviewed: no Teen Patti text anywhere in the app's own branding/copy
    // seen so far.
    teenPattiRelevance: "none",
    tags: ["newly-launched", "rummy"],
    featured: true,
    safetyNotes:
      "This app launched today. No package name, permissions, or signing certificate have been independently checked yet — verify before installing.",
    publishedAt: "2026-10-20",
    updatedAt: "2026-10-20",
  }),
  defineGame({
    name: "Spin Rummy",
    slug: "spin-rummy",
    downloadUrl: "https://spinrummy.cx/?code=31X42Q6DH9P&t=1793332810",
    category: "Rummy-focused platform",
    shortDescription:
      "Spin Rummy pairs a spin-wheel icon with the rummy format in the same green-diamond branding as others in this network — launched 30 October 2026.",
    fullDescription:
      "Spin Rummy launched on 30 October 2026 at 8:00 AM IST, pairing a spin-wheel icon with the standard rummy card format in the same green-diamond branding seen elsewhere in this network. Beyond the branding and launch timing, nothing about the app has been independently verified yet — no package name, permissions, signing certificate, welcome bonus, or promo code has been confirmed. Treat marketing copy as marketing copy until this directory's own technical review is complete.",
    informationalStatus:
      "Spin Rummy launched 30 October 2026. This is a newly added listing — features, terms, and safety details are not yet independently confirmed.",
    // Reviewed: no Teen Patti text anywhere in the app's own branding/copy
    // seen so far.
    teenPattiRelevance: "none",
    tags: ["newly-launched", "rummy"],
    featured: true,
    safetyNotes:
      "This app launched today. No package name, permissions, or signing certificate have been independently checked yet — verify before installing.",
    publishedAt: "2026-10-30",
    updatedAt: "2026-10-30",
  }),
  defineGame({
    name: "Cash Rummy",
    slug: "cash-rummy",
    downloadUrl: "https://www.cashrummy99.com/?code=RS9XV2AA&t=1793849345",
    category: "Multi-game platform",
    shortDescription:
      "Cash Rummy is a ten-game platform — Rummy, Ludo, Poker, Crash, Andar Bahar, Wingo Lottery, 7 Up Down, Dragon & Tiger, Jhandi Munda, and Roulette — launched 5 November 2026.",
    fullDescription:
      "Cash Rummy launched on 5 November 2026 at 8:00 AM IST as a ten-game platform bundling Rummy, Ludo, Poker, Crash, Andar Bahar, Wingo Lottery, 7 Up Down, Dragon & Tiger, Jhandi Munda, and Roulette. The app's own listing states a ₹50–500 welcome bonus and a ₹100 minimum withdrawal, neither independently verified by this directory. Several of the bundled titles are chance-based rather than skill-based, which matters because rummy's long-standing 'game of skill' classification in Indian courts doesn't extend to the chance-based games bundled alongside it.",
    informationalStatus:
      "Cash Rummy launched 5 November 2026. This is a newly added listing — features, terms, and safety details are based on the operator's own materials and have not yet been independently confirmed.",
    rewardInformation:
      "Cash Rummy's own listing states a ₹50–500 welcome bonus (a range, not a fixed figure) and a ₹100 minimum withdrawal. Neither figure has been independently verified by this directory.",
    // Reviewed: the app's own stated lineup has no Teen Patti mode.
    teenPattiRelevance: "none",
    tags: ["newly-launched", "multi-game"],
    featured: true,
    safetyNotes:
      "This app launched today. No package name, permissions, or signing certificate have been independently checked yet — verify before installing.",
    relatedArticleSlugs: ["cash-rummy-where-it-fits"],
    publishedAt: "2026-11-05",
    updatedAt: "2026-11-05",
  }),
  defineGame({
    name: "123Rummy",
    slug: "123-rummy",
    downloadUrl: "https://www.123rummy2.com/?code=HT9PS5WTMED&t=1794797556",
    aliases: ["123 Rummy"],
    category: "Rummy-focused platform",
    shortDescription:
      "123Rummy is a rummy-format card app in the same network as this directory's Teen Patti apps — launched 16 November 2026.",
    fullDescription:
      "123Rummy launched on 16 November 2026 at 8:00 AM IST as a rummy-format card app, not a Teen Patti title. It shares the sideloaded-APK distribution method used across this network, but its core gameplay is rummy's sequence-and-set format, distinct from Teen Patti's three-card hand-ranking structure. Beyond the launch itself and the download link, no welcome bonus amount, promo code, or other feature has been independently confirmed yet.",
    informationalStatus:
      "123Rummy launched 16 November 2026. This is a newly added listing — features, terms, and safety details beyond the download link have not yet been independently confirmed.",
    // Reviewed: the app's own copy documents rummy gameplay, not Teen Patti.
    teenPattiRelevance: "none",
    tags: ["newly-launched", "rummy"],
    featured: true,
    safetyNotes:
      "This app launched today. No package name, permissions, signing certificate, or welcome bonus has been independently checked yet — verify before installing.",
    relatedArticleSlugs: ["123-rummy-game-launch"],
    publishedAt: "2026-11-16",
    updatedAt: "2026-11-16",
  }),
  defineGame({
    name: "Rush Gala",
    slug: "rush-gala",
    downloadUrl: "https://rushgala.club/?code=MBZQC5NXWUP&t=1795408331",
    category: "Multi-game platform",
    shortDescription:
      "Rush Gala is a four-game casino-style app — Slots, Fishing, Fly, and Roulette — launched 23 November 2026. Not a Teen Patti or rummy title.",
    fullDescription:
      "Rush Gala launched on 23 November 2026 at 8:00 AM IST as a four-game casino-style app bundling Slots, Fishing, Fly, and Roulette. The operator's own listing states a welcome bonus randomly assigned between ₹50 and ₹500, a ₹50–100 minimum deposit, and a ₹100 minimum withdrawal, none of which have been independently verified by this directory. Unlike the rummy titles tracked elsewhere in this directory, none of Rush Gala's four games turn on player decision-making — they're outcome-random by design, so the 'game of skill' legal exemption that Indian courts have carved out for rummy simply has no footing here.",
    informationalStatus:
      "Rush Gala launched 23 November 2026. This is a newly added listing — features, terms, and safety details are based on the operator's own listing and have not yet been independently confirmed.",
    rewardInformation:
      "Per the operator's own listing, Rush Gala's welcome bonus is randomly assigned between ₹50 and ₹500 (not a fixed figure), with a ₹50–100 minimum deposit and a ₹100 minimum withdrawal. None of these figures have been independently verified by this directory.",
    // Reviewed: the app's own stated lineup has no Teen Patti mode.
    teenPattiRelevance: "none",
    tags: ["newly-launched", "multi-game"],
    featured: true,
    safetyNotes:
      "This app launched today. No package name, permissions, or signing certificate have been independently checked yet — verify before installing.",
    relatedArticleSlugs: ["rush-gala-game-launch"],
    publishedAt: "2026-11-23",
    updatedAt: "2026-11-23",
  }),
  defineGame({
    name: "Spin Dost",
    slug: "spin-dost",
    downloadUrl: "https://spindostagenthub.me/?code=HVSPA1H57CQ&t=1796093073",
    // Best guess from the branding alone — a gold-and-green casino-marquee
    // wordmark with a poker-chip/spade icon doesn't clearly point to one
    // genre, so "Spin-style platform" is a guess, not a confirmed category.
    category: "Spin-style platform",
    shortDescription:
      "Spin Dost launched 1 December 2026 on the Yono network; whether it's a Teen Patti, rummy, or spin/slots title is genuinely unconfirmed from its branding alone.",
    fullDescription:
      "Spin Dost launched on 1 December 2026 at 8:00 AM IST with a working download link. Its gold-and-green casino-marquee wordmark and poker-chip icon with a spade on its face don't point clearly to one genre over another — a spade is a traditional card-game symbol, but the 'Spin' name and marquee-reel styling point just as plausibly to a slots or wheel format. This directory hasn't installed or tested the app to resolve the contradiction, so no welcome bonus, promo code, minimum deposit, minimum withdrawal, or app size has been independently confirmed either.",
    informationalStatus:
      "Spin Dost launched 1 December 2026. This is a newly added listing — features, terms, and safety details are based on the operator's own branding and have not yet been independently confirmed.",
    // Not reviewed: genuinely unknown whether this app's own copy documents
    // Teen Patti content. Must not default to "none" — see TeenPattiRelevance.
    teenPattiRelevance: "unknown",
    tags: ["newly-launched"],
    featured: true,
    safetyNotes:
      "This app launched today. No package name, permissions, or signing certificate have been independently checked yet — verify before installing.",
    relatedArticleSlugs: ["spin-dost-game-launch"],
    publishedAt: "2026-12-01",
    updatedAt: "2026-12-01",
  }),
  defineGame({
    name: "KKK Rummy",
    slug: "kkk-rummy",
    downloadUrl: "https://www.sagaslots22.com/?code=LD5VVCWCXMS&t=1797826392",
    // Name-based category, same as the other "X Rummy" apps; the icon shows slot reels, so never describe it as rummy-only.
    category: "Rummy-focused platform",
    shortDescription:
      "KKK Rummy went live on 21 December 2026. The icon puts slot reels beside the word Rummy, and no game list has been published yet.",
    fullDescription:
      "This page now carries the KKK Rummy download link. The app became playable on 21 December 2026, 8:00 AM IST. The download page it opens is branded Saga Slots, and the file it offers is named sagaslots; the operator confirmed this is the KKK Rummy link. The name says rummy, but the icon is built around slot reels, so the app may not be card games only. No game list has been published that we can check. The operator or developer, welcome bonus, promo code, minimum deposit and withdrawal, app size, version number and Play Store listing are all unconfirmed too. If you see figures for any of these elsewhere, they have not been confirmed here.",
    informationalStatus:
      "Added on launch day, 21 December 2026. Apart from the launch time and the download link, every detail of KKK Rummy is still unconfirmed.",
    // Not reviewed: no app copy available, so Teen Patti relevance is
    // genuinely unknown. Must not default to "none" (see TeenPattiRelevance).
    teenPattiRelevance: "unknown",
    tags: ["newly-launched"],
    featured: true,
    featuredImage: "/images/games/kkk-rummy-featured.webp",
    heroImage: "/images/games/kkk-rummy-featured.webp",
    heroImageAlt: "Minimal flat-lay of a phone, a neat stack of playing cards and three small reel-shaped tokens on a light grey desk",
    safetyNotes:
      "This directory has not checked the app's package name, requested permissions or signing certificate. Look at those on your own phone before installing.",
    publishedAt: "2026-12-21",
    updatedAt: "2026-12-21",
  }),
];
