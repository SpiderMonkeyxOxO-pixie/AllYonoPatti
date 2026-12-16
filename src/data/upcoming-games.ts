/**
 * Homepage "coming soon" announcements. Separate from the main game
 * collection (src/data/games) so an announcement never requires a full
 * listing to exist yet — this entry happens to also have one (dhan-game),
 * linked via gameSlug, but that's optional.
 */

export type UpcomingGame = {
  slug: string;
  name: string;
  /** Path under /public. */
  logo: string;
  /** Release day, IST, as YYYY-MM-DD. */
  releaseDate: string;
  /** Release window, IST, 24-hour "HH:MM". */
  windowStart: string;
  /** Optional end of the window; omit when only a start time is announced. */
  windowEnd?: string;
  blurb: string;
  /** Set when a matching GameEntry already exists, to link the card to it. */
  gameSlug?: string;
};

// DhanGame launched 2026-07-23, Win Rummy launched 2026-07-29, Gold
// Rummy launched 2026-08-19, Money Rummy launched 2026-09-09, Jaiho
// Play launched 2026-10-15, VIP Rummy launched 2026-10-20, Spin
// Rummy launched 2026-10-30, Cash Rummy launched 2026-11-05, 123Rummy
// launched 2026-11-16, Rush Gala launched 2026-11-23, and Spin Dost
// launched 2026-12-01; all moved into the main game collection
// (src/data/games).
export const upcomingGames: UpcomingGame[] = [
  {
    slug: "kkk-rummy",
    name: "KKK Rummy",
    logo: "/images/games/kkk-rummy.webp",
    releaseDate: "2026-12-21",
    windowStart: "08:00",
    blurb:
      "Only the launch time is known so far. There is no official link, bonus, promo code or confirmed game list yet, so we will add details after it goes live.",
  },
];

const IST_OFFSET_MINUTES = 5 * 60 + 30;

/** The release window's start instant, as a real UTC timestamp. */
export function releaseStartUtc(game: UpcomingGame): Date {
  const [hours, minutes] = game.windowStart.split(":").map(Number);
  const utcMs =
    Date.parse(`${game.releaseDate}T00:00:00Z`) +
    (hours * 60 + minutes - IST_OFFSET_MINUTES) * 60_000;
  return new Date(utcMs);
}

/**
 * Only games whose release window hasn't started yet — evaluated at build
 * time, so the card naturally drops off the homepage on the next rebuild
 * after launch, with no manual cleanup needed.
 */
export function getActiveUpcomingGames(): UpcomingGame[] {
  const now = Date.now();
  return upcomingGames.filter((g) => releaseStartUtc(g).getTime() > now);
}
