import type { Article } from "./types";

/**
 * Educational guides: evergreen explanations of Teen Patti itself.
 */
export const guides: Article[] = [
  {
    slug: "what-is-teen-patti",
    title: "What Is Teen Patti? A Beginner-Friendly Explanation",
    description:
      "Teen Patti is India's three-card betting game, played socially for generations and now available in dozens of apps. Here is how it works and where it came from.",
    category: "Teen Patti Basics",
    featuredImage: "/images/blog/what-is-teen-patti.webp",
    publishedAt: "2026-07-17",
    updatedAt: "2026-07-17",
    relatedSlugs: ["teen-patti-rules", "teen-patti-hand-rankings", "teen-patti-vs-poker"],
    sections: [
      {
        paragraphs: [
          "Teen Patti — literally 'three cards' in Hindi — is a betting card game played with a standard 52-card deck, usually by three to six players. Each player receives three cards face down, and the game revolves around betting on whose hand ranks highest. It has been a fixture of Indian households for generations, especially around Diwali, when playing cards is considered auspicious in many families.",
          "The game is [often called Indian poker](/guides/teen-patti-vs-poker), and the comparison is fair as far as it goes: both are vying games where players bet in rounds and the best hand wins if things reach a showdown. But Teen Patti is older in its lineage — it descends from the British game three-card brag — and its rhythm is quite different from poker's, faster and more direct.",
        ],
      },
      {
        heading: "The shape of a hand",
        paragraphs: [
          "A round of Teen Patti is simple in outline. Everyone puts a small agreed stake — the boot — into the pot. The dealer gives each player three cards face down. Betting then moves around the table: on your turn you either put in chips to stay in the round or fold (pack) and give up your cards.",
          "What makes the game distinctive is the choice to play blind. A blind player bets without looking at their cards, and in exchange pays less to stay in than a player who has looked (a seen player). This creates the game's central tension — a confident blind player can pressure seen players into folding decent hands.",
          "The round ends when only one player remains, who wins the pot without showing anything, or when two remaining players go to a show and compare hands. Highest-ranking hand takes the pot.",
        ],
      },
      {
        heading: "How hands rank",
        paragraphs: [
          "From strongest to weakest: three of a kind (trail or set), straight flush (pure sequence), straight (sequence), flush (colour), pair, and high card. Aces are high, and the rarest hands beat the more common ones — with three cards, a trail comes along very rarely, which is why it sits at the top. Our [hand rankings guide](/guides/teen-patti-hand-rankings) walks through each with examples.",
        ],
      },
      {
        heading: "Where people play it now",
        paragraphs: [
          "Alongside the traditional home game, Teen Patti now exists in a crowded world of mobile apps — some free-to-play with virtual chips, others involving real money. The two experiences look similar on screen but are very different products, legally and financially. Real-money play is regulated differently across Indian states, and the apps offering it vary enormously in transparency and quality.",
          "That variety is the reason this directory exists. If you are [exploring Teen Patti apps](/games), learn the game itself first — it costs nothing at a family table — and read our [platform review guide](/guides/how-to-review-a-teen-patti-platform-safely) before trusting any app with money or personal information.",
        ],
      },
    ],
    faq: [
      {
        question: "How many players do you need for Teen Patti?",
        answer:
          "Three to six players is typical. The game uses a standard 52-card deck, with each player dealt three cards face down.",
      },
      {
        question: "What does playing blind mean in Teen Patti?",
        answer:
          "A blind player bets without looking at their cards and pays less per bet than a player who has looked. It creates the game's central tension — a confident blind player can pressure seen players into folding decent hands.",
      },
      {
        question: "Is Teen Patti the same as poker?",
        answer:
          "They are related — both are vying games where players bet in rounds and the best hand wins at showdown — but Teen Patti descends from the British game three-card brag, uses fixed three-card hands, and plays faster and more directly than poker.",
      },
      {
        question: "Is Teen Patti played for real money?",
        answer:
          "Both versions exist. Some apps are free-to-play with virtual chips; others involve real money, which is regulated differently across Indian states. The two look similar on screen but are very different products, so establish which kind an app is before committing anything.",
      },
    ],
  },
  {
    slug: "teen-patti-rules",
    title: "Teen Patti Rules Explained",
    description:
      "The complete rules of Teen Patti: the boot, dealing, blind and seen play, chaal, sideshow, and show, plus Joker, Muflis, AK47, 999 and Lowest Card Joker variant rules — explained step by step for new players.",
    category: "Rules and Hand Rankings",
    featuredImage: "/images/blog/teen-patti-rules.webp",
    publishedAt: "2026-07-17",
    updatedAt: "2026-12-19",
    relatedSlugs: ["what-is-teen-patti", "teen-patti-hand-rankings", "teen-patti-terms"],
    sections: [
      {
        paragraphs: [
          "Teen Patti is played with a standard 52-card deck, 3–6 players, each dealt 3 cards face down after everyone pays a fixed boot into the pot. Players bet blind or seen (seen costs double), betting continues clockwise until one player remains or two go to a show, and the highest-ranking hand wins. Here's the complete round, step by step. Further down this page you will also find the full rules for the five best-known variants — Joker, Muflis, AK47, 999 (Paplu) and Lowest Card Joker.",
        ],
      },
      {
        heading: "Teen Patti variants on this page",
        paragraphs: [
          "Beyond the classic rules below, Teen Patti has several well-known variants that change how hands are made or ranked. Jump straight to the one you need:",
        ],
        list: [
          "[Joker](#joker) — one rank (or a printed joker) is wild and can substitute for any card.",
          "[Muflis](#muflis) — the ranking flips entirely; the lowest hand wins.",
          "[AK47](#ak47) — A, K, 4 and 7 are always wild, in every suit.",
          "[999 (Paplu)](#999-paplu) — hand rankings are replaced by a digit-based score closest to 999.",
          "[Lowest Card Joker](#lowest-card-joker) — each player's own lowest card is privately wild for them alone.",
        ],
      },
      {
        heading: "Setting up",
        paragraphs: [
          "The game uses one standard 52-card deck, no jokers (in the classic version). Three to six players is typical. Before dealing, every player contributes the boot — a fixed minimum stake agreed in advance — which forms the starting pot. The dealer shuffles and deals three cards face down to each player, one at a time.",
        ],
      },
      {
        heading: "Blind and seen",
        paragraphs: [
          "Each player chooses whether to look at their cards. A player who has not looked plays blind; a player who has looked is seen. The distinction sets betting prices: a blind player's bet is the current stake, while a seen player must put in double the current stake to play (their bet is called [chaal](/guides/teen-patti-terms)).",
          "A blind player may look at their cards at any point, becoming seen from that moment. Blind players may also raise by betting double the current stake, which doubles the pressure on everyone behind them.",
        ],
      },
      {
        heading: "The betting rounds",
        paragraphs: [
          "Betting starts with the player left of the dealer and moves clockwise. On your turn you have two basic options: bet the required amount to stay in, or pack (fold), dropping out of the round and forfeiting anything you have already put in. There is no checking — staying in always costs chips.",
          "Betting continues around the table as many times as needed. The stake can escalate as players raise, and the pot grows quickly. Most rounds end long before a showdown, when everyone but one player has packed.",
        ],
      },
      {
        heading: "Sideshow and show",
        paragraphs: [
          "A seen player may, on their turn, request a sideshow with the previous seen player: a private comparison of hands. If the previous player accepts, the lower hand must pack; if hands are equal, the requester packs. If the request is refused, play simply continues. Sideshows thin the table without inflating the pot.",
          "When only two players remain, either may pay for a show: the hands are revealed and the [higher-ranking hand](/guides/teen-patti-hand-rankings) wins the pot. A blind player pays the current stake for a show; a seen player pays double. If the hands tie exactly, the player who did not pay for the show wins in most rule sets — house rules vary on this point, so agree before playing.",
        ],
      },
      {
        heading: "House and app variations",
        paragraphs: [
          "Home games and apps layer countless variations on this base: limits on how long you can stay blind, maximum pot sizes, joker cards, and variant games like [Muflis](#muflis) (lowest hand wins), [AK47](#ak47) (fixed wild cards), [Joker](#joker), [999/Paplu](#999-paplu) and [Lowest Card Joker](#lowest-card-joker) — covered in full below. None of them change the fundamentals above, but always confirm which rules are in force — in an app, including any listed in our [games directory](/games), that means reading the rules screen for the specific table you join.",
        ],
      },
      {
        heading: "Joker Teen Patti",
        id: "joker",
        paragraphs: [
          "Quick answer: in Joker Teen Patti, one card rank (or a printed joker added to the deck) is declared wild and can substitute for any card to make a better hand. Most tables choose the wild rank at random, either before or after the deal — printed-joker and random-rank versions are both common.",
        ],
      },
      {
        heading: "Two common Joker versions",
        paragraphs: [
          "A wild card becomes whatever gives the strongest hand: it can complete a pair (the joker copies another card), a trail (the joker joins a pair), a sequence or pure sequence (the joker fills a gap), or a colour (the joker takes the suit of the other cards).",
        ],
        list: [
          "Printed joker — one or two jokers are added to the 52-card deck, and a player holding one can use it as any card.",
          "Random joker rank — a card is drawn from the deck (often face up) and every card of that rank becomes wild for the hand. If a 9 is drawn, the nines are wild: all four if the rank is simply declared, or the other three if the drawn card is set aside.",
        ],
      },
      {
        heading: "Joker worked examples",
        paragraphs: [
          "Suppose the declared joker rank is 9, so every nine is wild. Check the table rules on whether a joker can complete a pure sequence or colour, as some versions restrict it.",
        ],
        table: {
          headers: ["Hand", "Joker count", "Best hand it makes"],
          rows: [
            ["9♣ K♦ K♠", "1", "Trail of Ks"],
            ["9♥ 9♦ 4♣", "2", "Trail of 4s"],
            ["9♠ 5♦ 6♦", "1", "Pure sequence, 5♦-6♦-7♦ (the 9 becomes 7♦, the higher of the two runs it could complete)"],
            ["2♣ 8♦ J♠", "0", "Plain high card, J-high"],
          ],
        },
      },
      {
        heading: "Fixed joker or changing joker?",
        list: [
          "Fixed joker (printed joker in the deck): the odds are stable, and few players hold one, so strong hands stay rare. With one printed joker added, a trail comes about once in 180 hands instead of once in 425, and plain high-card hands fall from 74.39% to 70.18%.",
          "Changing joker (random rank each hand): if the rank is declared and all four cards of it are wild, plain high-card hands fall to 57.22%; if the joker card is drawn face up and set aside, three wilds remain and the figure is 60.73%. A card you would normally ignore, such as a 3, may be the most important card on the table that round. The [variant odds tables](/guides/common-teen-patti-variations) give the full figures for each method.",
        ],
      },
      {
        heading: "Joker vs AK47 at a glance",
        paragraphs: [
          "The hand ranking order stays the same in every wild-card variant. What changes is how often each hand appears, and with enough wilds the order stops matching rarity: in AK47 a colour is rarer than a sequence but still ranks below it, and a trail is far more common than a pure sequence but still ranks above it. For the fixed-wild version, see [AK47](#ak47) below; for the version where the wild card is private to each player instead of shared by the table, see [Lowest Card Joker](#lowest-card-joker).",
        ],
        table: {
          headers: ["", "Joker", "AK47"],
          rows: [
            ["Wild cards", "One rank or printed joker", "A, K, 4, 7 (fixed)"],
            ["Number of wilds", "Usually 1–4", "16"],
            ["Changes each hand?", "Often", "No"],
          ],
        },
      },
      {
        heading: "Things to confirm before playing Joker Teen Patti",
        list: [
          "Is the joker a printed card or a random rank, and when is the wild rank revealed?",
          "Can a joker complete every hand type, or only trails and sequences?",
          "How are ties between natural and joker-assisted hands settled — some tables rank a natural hand above one built with wilds.",
        ],
      },
      {
        heading: "Muflis Teen Patti",
        id: "muflis",
        paragraphs: [
          "Quick answer: Muflis is a Teen Patti variation in which the ranking is reversed and the lowest hand wins. Trails and pure sequences become the worst hands, while the lowest unpaired, non-sequence hand is best. Dealing and betting work exactly as in the normal game — only how hands are compared at the show changes.",
          "\"Muflis\" is an Urdu and Hindi word meaning \"bankrupt\" or \"poor\", a fitting name for a game where having nothing is the goal. It is also sometimes called \"lowball\" Teen Patti.",
        ],
      },
      {
        heading: "The reversed Muflis ranking, with examples",
        paragraphs: ["From best (1) to worst (6):"],
        table: {
          headers: ["Rank", "Hand type", "Example"],
          rows: [
            ["1", "High card (lowest wins)", "2♣ 3♦ 5♥"],
            ["2", "Pair", "4♣ 4♦ 9♠"],
            ["3", "Colour", "3♥ 7♥ J♥"],
            ["4", "Sequence", "6♣ 7♦ 8♠"],
            ["5", "Pure sequence", "6♥ 7♥ 8♥"],
            ["6", "Trail", "8♣ 8♦ 8♠"],
          ],
        },
      },
      {
        paragraphs: [
          "Within each type, lower is still better — a pair of fours beats a pair of nines, and a high-card hand topping out at 5 beats one topping out at 9. The strongest possible hand is the lowest high-card hand with mixed suits, commonly 2-3-5. Some tables treat the ace as low, which makes hands like A-2-4 the best, so check the table's rule on the ace and on whether A-2-3 counts as a sequence.",
        ],
      },
      {
        heading: "Muflis worked example",
        paragraphs: [
          "Player A holds 2♣ 3♦ 5♥ and Player B holds 9♠ 9♦ K♣. Player A has a high-card hand with a low top card (5); Player B has a pair. In Muflis, A wins, because a low high-card hand beats a pair.",
        ],
      },
      {
        heading: "Muflis strategy shifts",
        paragraphs: ["Muflis does not make the game easier or harder, but it flips your instincts."],
        list: [
          "Hands you would fold normally can be among the best — a 2-3-5 of mixed suits is a classic example.",
          "Strong standard hands become liabilities. If you are dealt a trail, you are holding the worst possible hand.",
          "Bluffing changes shape: because the best hands are unremarkable, a confident bet can mean something different from the same bet in the standard game.",
        ],
      },
      {
        heading: "Normal vs Muflis at a glance",
        table: {
          headers: ["", "Normal Teen Patti", "Muflis"],
          rows: [
            ["Winning hand", "Highest", "Lowest"],
            ["Best hand", "Trail", "Lowest high card"],
            ["Worst hand", "High card", "Trail"],
            ["Betting", "Standard", "Standard"],
          ],
        },
      },
      {
        heading: "Checks before playing Muflis",
        list: [
          "Is the ace high or low? This changes which hands are best.",
          "Does A-2-3 count as a sequence? If it does, it is a bad hand, not a good one.",
          "How are ties resolved — by comparing the highest card first, or by suit order? Rules vary by table.",
          "Is sideshow allowed? The lower hand wins, so make sure you know the direction of the comparison.",
        ],
      },
      {
        heading: "AK47 Teen Patti",
        id: "ak47",
        paragraphs: [
          "Quick answer: in AK47 Teen Patti, the cards A, K, 4 and 7 are wild cards in every suit — read the four wild ranks together and you get \"AK47\". A wild card can stand in for any card to complete a trail, sequence or other hand, which makes strong hands much more common than in the standard game. Each rank appears in four suits, so there are 16 wild cards in a 52-card deck — almost one card in three.",
        ],
      },
      {
        heading: "How AK47 wild cards work",
        paragraphs: ["A wild card takes whatever value gives its holder the best possible hand. For example:"],
        list: [
          "A-K-5: two wilds and a 5. The wilds become fives, giving a trail of 5-5-5.",
          "7-9-9: one wild and a pair of nines. The wild becomes a nine, giving a trail of 9-9-9.",
          "4-8-9: one wild (the 4) with an 8 and a 9. The wild becomes a 10, giving the sequence 8-9-10, or a pure sequence if the 8 and 9 share a suit. A 7 would also complete a run, but 8-9-10 is the higher one, and either run beats the pair of nines the wild could otherwise make.",
          "4-7-6: two wilds (the 4 and 7) and a 6. Both wilds become sixes, giving a trail of 6-6-6.",
        ],
      },
      {
        heading: "What changes in AK47 play",
        paragraphs: ["Because 16 of 52 cards are wild, strong hands show up far more often."],
        table: {
          headers: ["Effect", "Result"],
          rows: [
            ["Trails", "Much more common: 26.15% of hands, against 0.24% in the classic game"],
            ["Pure sequences", "More common: 3.24% of hands, against 0.22%"],
            ["Weak hands", "Rarer: plain high-card hands fall from 74.39% to 21.99%"],
            ["Strategy", "Hands that feel strong in standard play become ordinary"],
          ],
        },
      },
      {
        heading: "Reading an AK47 showdown",
        paragraphs: [
          "Because the wild ranks are fixed, you can read any hand by counting wilds first. The last row below shows what a \"natural\" hand looks like: with no wild cards and no pairing, it is now unusually weak, because most opponents will hold at least one wild.",
        ],
        table: {
          headers: ["Hand", "Wilds", "Best hand it makes"],
          rows: [
            ["A♣ K♦ 9♠", "2 (A, K)", "Trail of 9s"],
            ["7♥ 7♦ 2♣", "2 (both 7s)", "Trail of 2s"],
            ["4♠ 8♦ 9♦", "1 (the 4)", "Pure sequence (8♦-9♦-10♦)"],
            ["5♣ 6♣ 10♥", "0", "Plain high card, 10-high"],
          ],
        },
      },
      {
        heading: "AK47 odds and tie-breaks",
        paragraphs: [
          "36 of the 52 cards are not wild, so the chance of a three-card hand with no wild is about 32% — roughly two players in three hold at least one wild in a typical hand. That is why trails dominate showdowns, and why ties and near-ties between strong hands are common. When two players hold the same type of hand, such as two trails, many tables rank the natural hand (made with no wild card) above one built with wilds; others compare by rank only. This is table-specific, so look for it in the table description.",
        ],
      },
      {
        heading: "Common beginner mistakes in AK47",
        list: [
          "Forgetting the wilds are in every suit — there are four wild aces, four wild kings, four wild fours and four wild sevens.",
          "Treating a wild as a fixed card. A wild is whatever helps most at the show.",
          "Not checking the tie-break rule.",
          "Playing it like standard Teen Patti — a hand you would raise on in the standard game may be ordinary here.",
        ],
      },
      {
        paragraphs: [
          "The name is widely used, but local versions differ: some tables add a rule that wilds cannot be used for a pure sequence, others rank natural trails above wild trails, and some add extra wilds. Treat the rules above as the common core and the table's own rules as the final word.",
        ],
      },
      {
        heading: "999 (Paplu) Teen Patti",
        id: "999-paplu",
        paragraphs: [
          "Quick answer: 999 — widely known as Paplu — drops Teen Patti's usual hand rankings entirely. Each card becomes a digit (ace as 1, two through nine at face value, and every ten or picture card as 0), and each player arranges their three digits into the best three-digit number they can. Whoever's number lands closest to 999 wins the show. It keeps the deal, the boot and the betting rounds, but replaces hand strength with simple arithmetic — a trail of aces, prized everywhere else, becomes close to worthless here.",
        ],
      },
      {
        heading: "How 999 scoring works",
        list: [
          "Ace counts as 1.",
          "Two through nine count at face value.",
          "Ten, Jack, Queen and King all count as 0.",
          "The three digits are arranged to form the largest possible three-digit number, since any other order only moves the total further from 999.",
        ],
        paragraphs: [
          "Because no digit can exceed 9, the highest obtainable total is 999 itself — a hand of three nines. Every other combination settles for a lower total, so \"closest to 999\" in practice means \"highest arranged total.\"",
        ],
      },
      {
        heading: "999 worked examples",
        table: {
          headers: ["Hand", "Digits", "Arranged total", "How it does"],
          rows: [
            ["9♣ 9♦ 9♠", "9, 9, 9", "999", "The perfect hand — exactly 999"],
            ["9♥ 8♦ K♠", "9, 8, 0", "980", "Very strong — only 19 short of 999"],
            ["A♣ 5♦ 6♠", "1, 5, 6", "651", "Middling — well short of 999"],
            ["Q♣ J♦ 10♠", "0, 0, 0", "000", "The weakest possible hand"],
          ],
        },
      },
      {
        paragraphs: [
          "A trail that would dominate a normal table, such as three kings, scores a flat 0 in 999, since kings count as zero — the two games reward opposite things. Normal Teen Patti hand types (pair, colour, sequence, pure sequence, trail) do not exist in 999; there is only a running total.",
        ],
      },
      {
        heading: "999 vs classic Teen Patti",
        table: {
          headers: ["", "999 (Paplu)", "Classic Teen Patti"],
          rows: [
            ["Goal", "Get as close to 999 as possible", "Make the highest-ranked hand"],
            ["Best possible hand", "999 (three nines)", "Trail of aces"],
            ["Worst possible hand", "000", "Low unmatched cards in mixed suits, e.g. 5-3-2"],
            ["Card values", "Ace = 1, 2–9 face value, 10/picture = 0", "Ace high"],
            ["Betting structure", "Unchanged", "Boot, blind, chaal, show"],
          ],
        },
      },
      {
        heading: "Variants within 999",
        list: [
          "Exact-999 hands: some tables treat an exact 999 as an automatic win or pay a bonus, though not universal — confirm before playing.",
          "Scoring of tens and picture cards: most score them as 0, but check table rules.",
          "Tie handling: commonly a secondary rule (suit order or pot split), but varies.",
          "Number of cards: usually a 3-card deal, though some apply it to a Best of Four-style 4-card deal; see [Best of Four Teen Patti rules](/guides/best-of-four-teen-patti-rules).",
        ],
      },
      {
        heading: "Things to confirm before playing 999",
        list: [
          "Do tens and picture cards count as 0?",
          "Is an exact 999 an automatic win?",
          "How are tied totals broken?",
          "Is the deal three cards or four?",
        ],
      },
      {
        heading: "Lowest Card Joker Teen Patti",
        id: "lowest-card-joker",
        paragraphs: [
          "Quick answer: in Lowest Card Joker, there is no shared wild card and no card drawn from the deck. Instead, each player looks at their own three cards, and whichever one is ranked lowest automatically becomes that player's personal wild card for the hand — along with any other card of the same rank they hold. It is private: your joker rank has nothing to do with anyone else's, and no one at the table can see what it is until a show. A random-rank or printed joker is shared knowledge once revealed — here, each hand runs its own private joker round, decided entirely by the luck of that individual's deal.",
        ],
      },
      {
        heading: "Lowest Card Joker worked example",
        paragraphs: [
          "Take a hand of 7♠ 7♦ 3♣. Ranked by value, the 3♣ is the lowest card dealt, so it becomes this player's joker. Without the joker rule, this hand is just a pair of sevens with a 3 kicker — decent but ordinary. Once the 3♣ is treated as wild, it can stand in for another 7, and the pair becomes a trail of sevens, jumping several rungs up the ranking for free.",
          "Compare that with a hand of A♦ 9♠ 4♥. Here the 4♥ is lowest and becomes wild. There is no pair to extend and no run to complete, but the wild can still copy the ace, so the hand becomes a pair of aces. Under this rule no hand is ever left as a plain high card; the weakest possible result is a pair. The same rule gives a trail in one hand and a pair in the other, purely because of what else was dealt.",
        ],
      },
      {
        heading: "Lowest Card Joker vs other joker variants",
        table: {
          headers: ["", "Lowest Card Joker", "Shared single joker", "Fixed joker card (e.g. AK47)"],
          rows: [
            [
              "How the joker is determined",
              "Each player's own lowest-ranked card in their dealt hand",
              "One rank drawn or declared for the whole table that round",
              "A fixed set of ranks (A, K, 4, 7) is always wild, every hand",
            ],
            [
              "Private or shared",
              "Private — only you know your wild rank",
              "Shared — the whole table is wild in the same rank",
              "Shared and constant — known before the cards are even dealt",
            ],
            [
              "Effect on hand strength",
              "Variable and personal: a hand can jump several ranks when the lowest card copies a pair (7-7-3 becomes a trail of sevens), and even a hand with no pair becomes at least a pair, so a plain high card never happens",
              "Uniform across the table: everyone's odds of holding a wild rise or fall together, since it is the same rank for all",
              "Very large and constant: with 16 cards always wild, strong hands become routine at every table",
            ],
          ],
        },
      },
      {
        paragraphs: [
          "The practical difference is information. With a shared joker, every player can work out roughly how often a wild should appear once the rank is known. With Lowest Card Joker, you only ever know your own wild rank, and nobody else's low card is ever dead: it makes at least a pair, and it may be turning a pair into a trail.",
        ],
      },
      {
        heading: "Things to confirm before playing Lowest Card Joker",
        list: [
          "Does the app or table apply it automatically on every hand, or does it need to be selected as a table rule before cards are dealt?",
          "If a player's lowest card appears more than once in their hand, is the tie resolved by suit rank, or by some other house rule?",
          "Is this variant actually available in the specific app or table being used — not every app offers it, and the name may differ slightly by platform.",
          "Does a wild card here count toward every hand type, or are there restrictions, as with some shared-joker tables?",
        ],
      },
    ],
    faq: [
      {
        question: "What is the boot in Teen Patti?",
        answer:
          "The boot is a fixed minimum stake every player contributes before the deal. It forms the starting pot and sets the scale for all betting that follows.",
      },
      {
        question: "How much does a seen player have to bet?",
        answer:
          "A seen player puts in double the current stake to stay in — a bet called chaal. A blind player pays just the current stake.",
      },
      {
        question: "Can a blind player look at their cards mid-round?",
        answer:
          "Yes, at any point. From that moment they play as a seen player and pay seen prices. There is no way back to blind.",
      },
      {
        question: "What happens if both hands tie at a show?",
        answer:
          "In most rule sets the player who did not pay for the show wins a tie, but house rules vary on this point — agree before playing, or check the rules screen of the app table you join.",
      },
      {
        question: "Is there a check option like in poker?",
        answer:
          "No. Staying in always costs chips: on your turn you either bet the required amount or pack (fold), forfeiting anything you have already put in.",
      },
      {
        question: "What is the best hand in Muflis?",
        answer:
          "The lowest mixed-suit high-card hand, commonly 2-3-5. Rules vary slightly by table. See the full Muflis rules above.",
      },
      {
        question: "Which cards are wild in AK47?",
        answer:
          "A, K, 4 and 7 of all suits — sixteen of the 52 cards. See the full AK47 rules above.",
      },
      {
        question: "Can a Joker be any card?",
        answer:
          "Yes, within the table's rules. It takes the value that gives the best hand. See the full Joker rules above.",
      },
      {
        question: "What does 999 mean in Teen Patti?",
        answer:
          "It's the target number in the 999 (Paplu) variant. Each card becomes a digit — ace as 1, two through nine at face value, and tens or picture cards as 0 — and the closest arranged total to 999 wins. See the full 999 rules above.",
      },
      {
        question: "What is Lowest Card Joker in Teen Patti?",
        answer:
          "A variant where each player's own lowest-ranked card, from the three they are dealt, automatically becomes their personal wild card for that hand — private to them, not shared with the table. See the full rules above.",
      },
    ],
  },
  {
    slug: "teen-patti-hand-rankings",
    title: "Teen Patti Hand Rankings from Highest to Lowest",
    description:
      "All six Teen Patti hand ranks explained with examples: trail, pure sequence, sequence, colour, pair, and high card — and how ties break.",
    category: "Rules and Hand Rankings",
    featuredImage: "/images/blog/teen-patti-hand-rankings.webp",
    publishedAt: "2026-07-17",
    updatedAt: "2026-12-23",
    relatedSlugs: ["teen-patti-rules", "teen-patti-terms", "what-is-teen-patti"],
    sections: [
      {
        paragraphs: [
          "Teen Patti ranks six hand types, highest to lowest: Trail, Pure Sequence, Sequence, Colour, Pair, High Card. A Trail beats everything; a High Card only wins if nothing better is shown at the table. Here's the full order with real odds, then each rank explained with examples and how ties break. How the betting gets you to a show in the first place is covered in our [rules guide](/guides/teen-patti-rules).",
        ],
      },
      {
        heading: "Quick reference: odds of each hand",
        table: {
          headers: ["Rank", "Example", "Odds (out of 22,100 possible 3-card hands)"],
          rows: [
            ["1. Trail", "A♠ A♥ A♦", "52 hands — about 1 in 425"],
            ["2. Pure Sequence", "4♠ 5♠ 6♠", "48 hands — about 1 in 460"],
            ["3. Sequence", "4♠ 5♥ 6♦", "720 hands — about 1 in 31"],
            ["4. Colour", "2♠ 7♠ K♠", "1,096 hands — about 1 in 20"],
            ["5. Pair", "9♠ 9♥ 4♦", "3,744 hands — about 1 in 6"],
            ["6. High Card", "K♠ 8♥ 3♦", "16,440 hands — about 3 in 4"],
          ],
        },
      },
      {
        heading: "1. Trail (three of a kind)",
        paragraphs: [
          "Three cards of the same rank — three kings, three sevens, three aces. The best possible hand is A-A-A, and trails rank by their card value: three aces beat three kings, down to three twos. A trail is rare enough that many players go whole sessions without one.",
        ],
      },
      {
        heading: "2. Pure sequence (straight flush)",
        paragraphs: [
          "Three consecutive cards in the same suit, such as 9-10-J of hearts. The highest pure sequence is A-K-Q suited; most rule sets also allow A-2-3 as a valid low sequence, ranking just below A-K-Q. Two pure sequences compare by their highest card. Our [sequence guide](/guides/teen-patti-sequence-guide) covers the ace's two positions in detail.",
        ],
      },
      {
        heading: "3. Sequence (straight)",
        paragraphs: [
          "Three consecutive cards in mixed suits — 4-5-6 with two clubs and a diamond, say. Ranking works exactly as with pure sequences, only the matching suits are missing. A sequence beats a colour because ordered runs are rarer than same-suit collections in three cards.",
        ],
      },
      {
        heading: "4. Colour (flush)",
        paragraphs: [
          "Three cards of the same suit that do not form a sequence, like 2-7-K of spades. Colours compare by highest card first, then second, then third — so K-8-3 of hearts beats Q-J-9 of clubs.",
        ],
      },
      {
        heading: "5. Pair",
        paragraphs: [
          "Two cards of the same rank plus one other card. Pairs compare by the pair's rank first — a pair of aces beats a pair of kings — with the third card (the kicker) breaking ties between equal pairs.",
        ],
      },
      {
        heading: "6. High card",
        paragraphs: [
          "None of the above. The hand ranks by its highest card, then the next, then the last. A-K-J of mixed suits is the best possible high-card hand; 5-3-2 is the worst hand in the game.",
        ],
      },
      {
        heading: "Worth memorising",
        paragraphs: [
          "The order trips up poker players in one place: in Teen Patti, a straight (sequence) beats a flush (colour), the reverse of [poker's order](/guides/teen-patti-vs-poker). The maths of three-card hands makes runs rarer than suits, and the rankings follow the maths. And if you are comparing the apps that host these tables, our [games directory](/games) is the place to browse.",
        ],
      },
    ],
    faq: [
      {
        question: "What is the best hand in Teen Patti?",
        answer:
          "A trail (three of a kind) of aces — A-A-A. Trails rank by card value, so three aces beat three kings, down to three twos at the bottom of the class.",
      },
      {
        question: "Does a sequence beat a colour in Teen Patti?",
        answer:
          "Yes. A sequence (straight) beats a colour (flush) — the reverse of poker's order. In three-card hands, runs are rarer than same-suit hands (720 plain sequences against 1,096 plain colours out of 22,100), so the sequence ranks higher.",
      },
      {
        question: "What is the worst hand in Teen Patti?",
        answer:
          "5-3-2 in mixed suits — the lowest possible high-card hand. The best high-card hand is A-K-J in mixed suits.",
      },
      {
        question: "How do ties break between two pairs?",
        answer:
          "The pair's rank compares first — a pair of aces beats a pair of kings — and the third card (the kicker) breaks ties between equal pairs.",
      },
      {
        question: "Is A-2-3 a valid sequence?",
        answer:
          "In most rule sets, yes — it ranks just below A-K-Q. Some tables treat it differently, so confirm the rule where you play before real chips move.",
      },
    ],
  },
  {
    slug: "teen-patti-terms",
    title: "Teen Patti Terms: Blind, Chaal, Pack, Show and Sideshow",
    description:
      "A plain-language glossary of Teen Patti's betting vocabulary — boot, blind, seen, chaal, pack, show, sideshow, and the phrases apps use for them.",
    category: "Teen Patti Basics",
    featuredImage: "/images/blog/teen-patti-terms.webp",
    publishedAt: "2026-07-17",
    updatedAt: "2026-07-17",
    relatedSlugs: ["teen-patti-rules", "teen-patti-hand-rankings"],
    sections: [
      {
        paragraphs: [
          "Teen Patti's vocabulary is short but load-bearing: five or six terms carry the whole [betting structure](/guides/teen-patti-rules). Apps sometimes relabel them in English, which adds confusion rather than removing it. Here is the working glossary — and for the same terms with Hindi script alongside, see our [Teen Patti in Hindi guide](/guides/teen-patti-in-hindi).",
        ],
      },
      {
        heading: "Boot",
        paragraphs: [
          "The compulsory starting stake every player pays before cards are dealt. It seeds the pot and sets the scale of the round — everything that follows is priced relative to the current stake, which begins at the boot amount. Apps may call it the ante or entry.",
        ],
      },
      {
        heading: "Blind and seen",
        paragraphs: [
          "A blind player bets without having looked at their cards and pays the current stake to stay in. A seen player has looked and pays double. Playing blind is cheaper and applies psychological pressure, but you are betting on nothing. You can convert from blind to seen at any time simply by looking; there is no way back.",
        ],
      },
      {
        heading: "Chaal",
        paragraphs: [
          "The regular bet a seen player makes to continue — literally 'move'. The chaal is twice the current stake if the previous bettor was blind, or matches the seen stake otherwise. When apps show a 'Chaal' button, it means 'pay the required amount and stay in the round'.",
        ],
      },
      {
        heading: "Pack",
        paragraphs: [
          "To fold: drop your cards, give up the round, and forfeit whatever you have already put in the pot. Packing early and often is the least glamorous and most effective habit in the game — most dealt hands are not worth backing against rising stakes.",
        ],
      },
      {
        heading: "Show",
        paragraphs: [
          "The showdown, available only when two players remain. The requester pays for the privilege (one stake if blind, two if seen), both hands are revealed, and the [higher hand](/guides/teen-patti-hand-rankings) takes the pot. House rules decide ties, most commonly in favour of the player who did not ask for the show.",
        ],
      },
      {
        heading: "Sideshow",
        paragraphs: [
          "A private hand comparison a seen player can request with the seen player who bet just before them. If accepted, the loser packs immediately and the game continues without revealing anything to the table. The other player may refuse, at no cost. Apps sometimes call this a 'compromise' or 'back show' — labels vary across the apps in our [games directory](/games), but the mechanic is the same.",
        ],
      },
    ],
    faq: [
      {
        question: "What does chaal mean in Teen Patti?",
        answer:
          "Chaal — literally 'move' — is the regular bet a seen player makes to continue. When an app shows a Chaal button, it means pay the required amount and stay in the round.",
      },
      {
        question: "What is the difference between a show and a sideshow?",
        answer:
          "A show is the final comparison when only two players remain: the requester pays for it and both hands are revealed. A sideshow is a private comparison a seen player can request with the previous seen player mid-round — the lower hand packs, and nothing is revealed to the table.",
      },
      {
        question: "Can a sideshow request be refused?",
        answer:
          "Yes, at no cost to the player refusing. If the request is refused, play simply continues.",
      },
      {
        question: "What do apps call packing?",
        answer:
          "Pack means fold — dropping your cards and forfeiting whatever you have already put in the pot. Apps may label the button Pack or Fold, and some relabel sideshow as 'compromise' or 'back show'.",
      },
    ],
  },
  {
    slug: "teen-patti-vs-poker",
    title: "Teen Patti vs Poker: Are They the Same Game?",
    seoTitle: "Teen Patti vs Poker: Differences and Hand Odds",
    description:
      "Teen Patti and poker are related, but not the same game. Cards, hand rankings, blind play and pace compared, with exact hand counts for three and five cards.",
    category: "Game Comparisons",
    featuredImage: "/images/blog/teen-patti-vs-poker.webp",
    publishedAt: "2026-07-17",
    updatedAt: "2026-12-23",
    relatedSlugs: ["teen-patti-hand-rankings", "trail-vs-pure-sequence-teen-patti", "teen-patti-rules"],
    sections: [
      {
        paragraphs: [
          "Quick answer: no. Teen Patti and poker are related card games, but they are not the same game. Teen Patti gives each player three cards that never change, ranks a sequence (straight) above a colour (flush), and lets you bet without looking at your cards. Poker builds a five-card hand, ranks a flush above a straight, and has nothing like blind play. Calling Teen Patti 'Indian poker' is a handy shorthand, nothing more.",
          "Below is the side-by-side comparison, then the hand counts that explain why the two games rank hands differently.",
        ],
      },
      {
        heading: "Teen Patti and poker side by side",
        paragraphs: [
          "The poker column uses Texas hold'em, the most widely played form, unless it says otherwise.",
        ],
        table: {
          headers: ["", "Teen Patti", "Poker (Texas hold'em)"],
          rows: [
            ["Cards", "3 per player, all private", "2 private per player plus 5 shared; best 5 of the 7 count"],
            ["Does your hand change?", "No, it is fixed from the deal", "Yes, as the shared cards are turned over"],
            ["Hand types", "6", "9 (a royal flush is the top straight flush)"],
            ["Best hand", "Trail (three of a kind), A-A-A highest", "Straight flush, with the royal flush at the top"],
            ["Straight vs flush", "Sequence beats colour", "Flush beats straight"],
            ["Betting without looking", "Yes: a blind player pays half what a seen player pays", "No. Poker's 'blinds' are forced bets, and those players still see their cards"],
            ["Comparing hands before the end", "Sideshow: a private comparison with the previous seen player", "None; hands are compared only at the showdown"],
            ["Betting rounds", "One running sequence until a show or everyone else packs", "Four (before the flop, flop, turn and river)"],
          ],
        },
      },
      {
        heading: "Hand rankings and how often each hand comes up",
        paragraphs: [
          "Both games rank hands mostly by how rare they are. The counts below cover every possible hand from a standard 52-card deck: all 22,100 three-card hands and all 2,598,960 five-card hands.",
        ],
        table: {
          headers: ["Teen Patti hand (highest first)", "Hands out of 22,100", "Share"],
          rows: [
            ["Trail (three of a kind)", "52", "0.24%"],
            ["Pure sequence (straight flush)", "48", "0.22%"],
            ["Sequence (straight)", "720", "3.26%"],
            ["Colour (flush)", "1,096", "4.96%"],
            ["Pair", "3,744", "16.94%"],
            ["High card", "16,440", "74.39%"],
          ],
        },
      },
      {
        paragraphs: [
          "And the five-card poker order, with the same kind of count:",
        ],
        table: {
          headers: ["Poker hand (highest first)", "Hands out of 2,598,960", "Share"],
          rows: [
            ["Straight flush (includes the 4 royal flushes)", "40", "0.0015%"],
            ["Four of a kind", "624", "0.024%"],
            ["Full house", "3,744", "0.144%"],
            ["Flush", "5,108", "0.197%"],
            ["Straight", "10,200", "0.392%"],
            ["Three of a kind", "54,912", "2.11%"],
            ["Two pair", "123,552", "4.75%"],
            ["One pair", "1,098,240", "42.26%"],
            ["High card", "1,302,540", "50.12%"],
          ],
        },
      },
      {
        heading: "Why a straight beats a flush in one game and not the other",
        paragraphs: [
          "The number of cards decides it. With three cards there are 720 plain sequences and 1,096 plain colours, so the sequence is the rarer hand and ranks higher. With five cards it flips: 10,200 straights against 5,108 flushes, so the flush is rarer and ranks higher. Neither game is being contrary; each ranks the rarer hand first. Our [sequence guide](/guides/teen-patti-sequence-guide) walks through the three-card arithmetic.",
          "Three of a kind shows the gap most clearly. In Teen Patti it is the best hand there is, at 52 hands in 22,100 (about 1 in 425). In five-card poker it comes up 54,912 times in 2,598,960 (about 1 in 47) and ranks sixth of nine, below straights and flushes.",
          "There is one place where a ranking does not follow rarity, and it is in Teen Patti: a trail (52 hands) ranks above a pure sequence (48 hands), even though the pure sequence is slightly rarer. That is tradition, explained in [trail vs pure sequence](/guides/trail-vs-pure-sequence-teen-patti). Poker has hand types Teen Patti cannot have at all: two pair, a full house and four of a kind each need more than three cards.",
          "How we counted: a short program checked every hand. Aces play high or low in a run, so A-2-3 and A-K-Q are both Teen Patti sequences, and A-2-3-4-5 and 10-J-Q-K-A are both poker straights. The Teen Patti figures match the ones in our [hand rankings guide](/guides/teen-patti-hand-rankings).",
        ],
      },
      {
        heading: "Blind play",
        paragraphs: [
          "Teen Patti's defining mechanic has no poker equivalent: choosing not to look at your own cards in exchange for cheaper betting. A blind player pays the current stake; once you look, you are a seen player and pay double. Poker's 'blinds' are just forced bets, and the players who post them still see their cards. Two players staying blind and raising each other is something poker cannot produce. The full blind and seen rules are in our [blind vs seen guide](/guides/blind-vs-seen-teen-patti).",
        ],
      },
      {
        heading: "Information and decisions",
        paragraphs: [
          "Poker gives players public information to work with: the shared cards, bet sizes across four rounds, and position at the table. Teen Patti gives far less: no shared cards, one betting sequence, and the sideshow as the only way to learn something about another hand before the show. The deal decides most Teen Patti hands; about three hands in four (16,440 of 22,100) are just a high card.",
          "For online play with money, none of this changes the legal position. Since 1 May 2026, the Promotion and Regulation of Online Gaming Act, 2025 has banned online money games across India, whether they are based on skill or chance, and advertising them is also an offence. That covers online poker and online Teen Patti played for money alike. A home game with tokens and no cash value is a different matter. Our [legal explainer](/guides/teen-patti-legal-india-2025) has the details.",
        ],
      },
      {
        heading: "If you already know poker",
        paragraphs: [
          "Five things to unlearn before your first Teen Patti hand:",
        ],
        list: [
          "A sequence beats a colour. Poker players expect the opposite.",
          "Three of a kind is the best hand, not a middling one.",
          "A-2-3 is usually the second-highest run, just below A-K-Q. In poker, A-2-3-4-5 is the lowest straight. Some Teen Patti tables rank A-2-3 lowest, so check the table's rule.",
          "There is no two pair, full house or four of a kind.",
          "Looking at your cards has a price: once you are seen, every bet costs double the blind stake.",
        ],
      },
      {
        heading: "Pace and culture",
        paragraphs: [
          "A Teen Patti round is short: one deal, one betting sequence, then a show or everyone else packing. A hold'em hand runs through four betting rounds. The games also sit in different places: poker in card rooms and tournaments, Teen Patti at family tables, especially around Diwali. If you want to learn Teen Patti with nothing at stake, a deck and some tokens are enough; see [playing Teen Patti at home](/guides/play-teen-patti-at-home-with-cards).",
        ],
      },
    ],
    faq: [
      {
        question: "Is Teen Patti the same as poker?",
        answer:
          "No. They are related card games, but Teen Patti deals three fixed cards with no draws or shared cards, ranks a sequence above a colour, lets players bet blind, and has a single betting sequence. Poker builds a five-card hand and ranks a flush above a straight.",
      },
      {
        question: "Why does a straight beat a flush in Teen Patti but not in poker?",
        answer:
          "Because of the number of cards. Of the 22,100 three-card hands, 720 are plain sequences and 1,096 are plain colours, so the sequence is rarer. Of the 2,598,960 five-card hands, 10,200 are straights and 5,108 are flushes, so the flush is rarer. Each game ranks the rarer hand higher.",
      },
      {
        question: "Is three of a kind a good hand in poker?",
        answer:
          "It is a middling one. In five-card poker it ranks sixth of nine and comes up about once in 47 hands. In Teen Patti a trail is the best hand and comes up about once in 425 hands.",
      },
      {
        question: "Does poker have blind play like Teen Patti?",
        answer:
          "No. Poker's 'blinds' are forced bets, and those players still see their cards. Choosing not to look at your own cards in exchange for cheaper betting is unique to Teen Patti between the two games.",
      },
      {
        question: "Which game involves more decisions?",
        answer:
          "Poker gives players more to reason about: shared cards, four betting rounds and table position. In Teen Patti the deal decides most hands, and decisions come down to staying blind or seen, the sideshow, and when to pack.",
      },
      {
        question: "Is online poker or Teen Patti for money legal in India?",
        answer:
          "No. Since 1 May 2026, the Promotion and Regulation of Online Gaming Act, 2025 has banned online money games across India, whether based on skill or chance. A home game with tokens and no cash value is a different matter. This is not legal advice.",
      },
    ],
  },
  {
    slug: "how-to-review-a-teen-patti-platform-safely",
    title: "How to Review a Teen Patti Platform Safely",
    description:
      "A practical checklist for evaluating any Teen Patti app before installing: operator identity, terms, permissions, payment handling, and red flags.",
    category: "Platform Guides",
    featuredImage: "/images/blog/how-to-review-a-teen-patti-platform-safely.webp",
    publishedAt: "2026-07-17",
    updatedAt: "2026-12-23",
    relatedSlugs: ["what-is-teen-patti", "teen-patti-rules"],
    sections: [
      {
        paragraphs: [
          "[Dozens of Teen Patti apps](/games) compete for Indian players, many with near-identical names, borrowed artwork, and bold promises. Some are ordinary businesses; some are not. Since app stores and search results will not sort this out for you, here is a review process you can run yourself in fifteen minutes, before an app ever touches your phone.",
        ],
      },
      {
        heading: "Step 1: Identify the operator",
        paragraphs: [
          "Find out who actually runs the app. Look for a company name, registered address, and working contact details — on the app's website, in its store listing, and in its terms. If you cannot establish who operates an app, stop there. An operator you cannot identify is an operator you cannot hold to anything: no complaint route, no accountability for your deposit, no one to answer when withdrawals stall.",
        ],
      },
      {
        heading: "Step 2: Read the money terms",
        paragraphs: [
          "Before creating an account, read the deposit, withdrawal, and bonus terms in full. Specifically check: minimum withdrawal amounts, processing timelines, fees, KYC requirements, and any [playthrough conditions attached to bonuses](/blog/how-promo-codes-usually-work). Vague or missing terms are themselves an answer. If the terms exist only as screenshots on third-party sites, treat them as unverified.",
        ],
      },
      {
        heading: "Step 3: Check the legal position",
        paragraphs: [
          "Online money games have been [banned across India since 1 May 2026](/guides/teen-patti-legal-india-2025) under the Promotion and Regulation of Online Gaming Act, 2025, whether they are based on skill or chance. So the legal question is a simple one: does the app take money or other stakes and pay out winnings? If it does, the ban covers it, whatever the app says about where it operates from. An operator still taking payments from players in India is telling you how seriously it takes the law.",
        ],
      },
      {
        heading: "Step 4: Inspect before you install",
        paragraphs: [
          "Check the [requested permissions](/blog/understanding-app-permissions) in the listing. A card game needs network access and little else; requests for contacts, SMS, call logs, or file storage deserve either a documented explanation or a decision not to install. Note the download source too — this directory's position is simple: no sideloaded APKs from forwarded links or mirror sites, ever. Tampered APKs are the single most common way [fake gaming apps](/blog/how-to-identify-fake-teen-patti-apps) reach phones in India.",
        ],
      },
      {
        heading: "Step 5: Test with nothing at stake",
        paragraphs: [
          "If the app passes the first four steps and you still want a closer look, use only free tables or practice modes, if it has them. Do not pay anything to test a platform: online money games have been banned across India since 1 May 2026.",
        ],
      },
      {
        heading: "Red flags that end the review",
        list: [
          "No identifiable operator or contact route",
          "Pressure tactics: countdown timers, 'last chance' bonuses, urgency scripts",
          "Bonus offers requiring payment or OTP sharing to 'unlock'",
          "Withdrawal terms that are missing, vague, or buried",
          "Distribution only via APK links shared in messages or social media",
          "Reviews that read as templated or appear in identical wording across sites",
        ],
      },
    ],
    faq: [
      {
        question: "What is the first thing to check before installing a Teen Patti app?",
        answer:
          "The operator. Find a company name, registered address, and working contact details on the app's website, store listing, and terms. If you cannot establish who runs an app, stop there — an operator you cannot identify is one you cannot hold to anything.",
      },
      {
        question: "Which permissions should a card game never request?",
        answer:
          "A card game needs network access and little else. Requests for contacts, SMS, call logs, or file storage deserve either a documented explanation or a decision not to install.",
      },
      {
        question: "Is it safe to install a Teen Patti APK from a shared link?",
        answer:
          "No. This directory's position is simple: no sideloaded APKs from forwarded links or mirror sites, ever. Tampered APKs are the single most common way fake gaming apps reach phones in India.",
      },
      {
        question: "Can I test a platform with a small deposit?",
        answer:
          "No. Use only free tables or practice modes, if the app has them. Online money games have been banned across India since 1 May 2026, and an operator still taking payments from players in India is ignoring the law.",
      },
      {
        question: "Which red flags should end a review immediately?",
        answer:
          "Any one of these: no identifiable operator or contact route, pressure tactics like countdown timers, bonuses requiring payment or OTP sharing to unlock, missing or vague withdrawal terms, or distribution only through APK links shared in messages.",
      },
    ],
  },
  {
    slug: "teen-patti-sequence-guide",
    title: "Teen Patti Sequence Guide: How Runs and Pure Runs Really Work",
    description:
      "What counts as a run in Teen Patti, how A-K-Q and A-2-3 rank, why a sequence beats a colour, and how two runs compare at a show — with the maths.",
    category: "Rules and Hand Rankings",
    featuredImage: "/images/blog/teen-patti-sequence-guide.webp",
    publishedAt: "2026-07-17",
    updatedAt: "2026-07-17",
    relatedSlugs: [
      "teen-patti-hand-rankings",
      "teen-patti-vs-poker",
      "common-teen-patti-variations",
    ],
    sections: [
      {
        paragraphs: [
          "Two of Teen Patti's six hand ranks are runs: the pure sequence (three consecutive cards in one suit) and the sequence (three consecutive cards in mixed suits). They are also where most table disputes start — what the ace can do, whether K-A-2 counts, why a run beats a flush at all. Our [hand rankings guide](/guides/teen-patti-hand-rankings) places these hands in the full order; this guide settles the details.",
        ],
      },
      {
        heading: "What counts as a sequence",
        paragraphs: [
          "A sequence is three cards of consecutive rank — 5-6-7, 9-10-J, J-Q-K — in any mix of suits. Suits are irrelevant to whether the run exists; they decide only whether it is pure. Counting the ace's two positions, there are exactly twelve possible runs, from A-2-3 at one end to A-K-Q at the other.",
          "The ranks do not wrap around: K-A-2 is not a run, just an ace-high hand. The ace can sit at the top of a run or at the bottom, never in the middle.",
        ],
      },
      {
        heading: "Pure sequence versus sequence",
        paragraphs: [
          "When all three cards of a run share a suit — 9-10-J of hearts — the hand is a pure sequence, poker's straight flush, and it ranks second only to a trail. The same run in mixed suits is a plain sequence, sitting below trail and pure sequence but above colour.",
          "The gap between the two matters at a show: any pure sequence beats any plain sequence. Pure 2-3-4 of clubs beats mixed A-K-Q. Rank class is compared first; only when both hands sit in the same class do the cards themselves get compared.",
        ],
      },
      {
        heading: "The ace's two jobs: A-K-Q and A-2-3",
        paragraphs: [
          "In the most widely used convention, A-K-Q is the highest run and A-2-3 the second highest, with K-Q-J third and the rest descending to 4-3-2 at the bottom. That A-2-3 outranks K-Q-J surprises players coming from poker, where the ace-low straight is the weakest — but the convention is standard across most Teen Patti tables and apps.",
          "It is not universal, though. Some rule sets rank A-2-3 as the lowest run instead. This is exactly the kind of detail worth confirming on an app's rules screen before real chips move, because it changes who wins a run-against-run show. That check applies equally to every app in our [games directory](/games).",
        ],
      },
      {
        heading: "Why a sequence beats a colour",
        paragraphs: [
          "Poker players expect a flush to beat a straight; Teen Patti reverses this, and the reversal is pure arithmetic. There are 22,100 possible three-card hands. Runs account for 768 of them (twelve runs, each in 4 × 4 × 4 suit combinations), of which 48 are pure. Same-suit hands are more plentiful: 1,144 in total, of which the same 48 are pure sequences, leaving 1,096 plain colours.",
          "So a plain sequence turns up in roughly 3.3% of deals and a plain colour in about 5% — sequences are the rarer hand, and Teen Patti's rankings simply follow rarity. [Five-card poker](/guides/teen-patti-vs-poker) runs the same logic to the opposite conclusion: with five cards, straights outnumber flushes, so the flush ranks higher. Neither game is being eccentric; both are counting.",
        ],
      },
      {
        heading: "Comparing two runs at a show",
        paragraphs: [
          "When two sequences (or two pure sequences) meet, compare the runs by their top card: 10-J-Q beats 5-6-7, and J-Q-K beats 10-J-Q. The two ace runs sit above all of that in the standard convention — A-K-Q first, A-2-3 second.",
          "Suits never break ties. If two players hold the same run in different suit mixes, the hands are equal, and the show's tie rule decides the pot — in most rule sets the player who paid for the show loses a tie, as our [rules guide](/guides/teen-patti-rules) covers. A pure sequence against a plain one of the same run is not a tie at all; the pure hand wins by class.",
        ],
      },
      {
        heading: "How often you will actually see one",
        paragraphs: [
          "Any sequence, pure or plain, arrives about once every 29 deals; the pure sequence alone shows up about once in 460 — genuinely rare, though not trail-rare. What makes runs valuable in play is the other side of the arithmetic: a plain sequence beats roughly 96% of all dealt hands, since high cards, pairs, and colours together make up almost everything the deck produces.",
          "The practical read: a seen player holding any run is ahead of nearly every hand at the table and can bet with conviction — while remembering that the two hands that beat a plain sequence, pure sequence and trail, are exactly what an opponent's unshakeable confidence might be announcing.",
        ],
      },
    ],
    faq: [
      {
        question: "Is K-A-2 a valid run in Teen Patti?",
        answer:
          "No. Runs do not wrap around — the ace can sit at the top of a run (A-K-Q) or at the bottom (A-2-3), never in the middle. K-A-2 is just an ace-high hand.",
      },
      {
        question: "Which is higher, A-2-3 or K-Q-J?",
        answer:
          "In the most widely used convention, A-2-3 is the second-highest run, above K-Q-J. Some rule sets rank A-2-3 as the lowest run instead, so confirm on the rules screen before real chips move.",
      },
      {
        question: "Does a pure sequence always beat a plain sequence?",
        answer:
          "Yes. Rank class compares first, so pure 2-3-4 of clubs beats mixed A-K-Q. The cards themselves are compared only when both hands sit in the same class.",
      },
      {
        question: "How rare is a pure sequence?",
        answer:
          "About once in 460 deals. Any sequence, pure or plain, arrives about once every 29 deals — and a plain sequence still beats roughly 96% of all dealt hands.",
      },
      {
        question: "Do suits break ties between equal runs?",
        answer:
          "No. Two players holding the same run in different suit mixes have equal hands, and the show's tie rule decides the pot — in most rule sets against the player who paid for the show.",
      },
    ],
  },
  {
    slug: "common-teen-patti-variations",
    title: "Teen Patti Variations and How Each One Changes the Odds",
    seoTitle: "Teen Patti Variations and Their Hand Odds",
    description:
      "Muflis, AK47, joker rounds, Lowest Card Joker, Best of Four and 999: what each variant changes, with exact hand odds counted for every one.",
    category: "Teen Patti Basics",
    featuredImage: "/images/blog/teen-patti-variations-hand-odds.webp",
    publishedAt: "2026-07-17",
    updatedAt: "2026-12-19",
    relatedSlugs: [
      "teen-patti-rules",
      "teen-patti-hand-probabilities",
      "teen-patti-hand-rankings",
      "best-of-four-teen-patti-rules",
    ],
    sections: [
      {
        paragraphs: [
          "The base game of Teen Patti is stable: boot, blind, chaal, show. Home tables and apps add variants that change how hands are made or ranked. This guide covers the variants you are most likely to meet and shows, with numbers, what each one does to the hands players are dealt. The full rules of each variant, with worked examples, are in the [Teen Patti rules guide](/guides/teen-patti-rules). This page is about hand strength.",
          "How the numbers were worked out: every possible hand was counted exactly, not simulated. A 52-card deck gives 22,100 different three-card hands, and each one was checked under each variant's rules.",
          "One note on scope: this is a general guide to variants that exist across the Teen Patti world. Which variants any specific app offers changes with updates and differs table by table, and we have not verified variant availability for [the games listed in this directory](/games). Treat the rules screen of the actual table you join as the only authority.",
        ],
      },
      {
        heading: "The assumptions behind every table",
        list: [
          "The ace is high. A-K-Q and A-2-3 both count as sequences, so there are 12 possible runs, as in our [hand rankings guide](/guides/teen-patti-hand-rankings).",
          "A wild card becomes whichever card gives the best hand type. Here it may complete a colour or a pure sequence; some tables do not allow that.",
          "Two or more wild cards in one hand always make a trail.",
          "The tables count hand types only. Tie rules, such as ranking a natural trail above one made with wilds, decide who wins between equal hand types but do not change how often each type is dealt.",
          "Muflis and 999 have no wild cards. Muflis uses the classic counts; 999 has its own score table further down.",
          "A table with different rules will have different figures.",
        ],
      },
      {
        heading: "All variants at a glance",
        paragraphs: [
          "Share of all hands by best hand type. Each variant has its own table further down, with the counts and how often each hand turns up.",
        ],
        table: {
          headers: ["Variant", "Trail", "Pure sequence", "Sequence", "Colour", "Pair", "High card"],
          rows: [
            ["Classic", "0.24%", "0.22%", "3.26%", "4.96%", "16.94%", "74.39%"],
            ["AK47", "26.15%", "3.24%", "10.37%", "8.71%", "29.54%", "21.99%"],
            ["Joker rank declared (4 wilds)", "2.84%", "1.70%", "7.10%", "7.06%", "24.08%", "57.22%"],
            ["Joker card drawn face up (3 wilds)", "1.96%", "1.40%", "6.32%", "6.63%", "22.97%", "60.73%"],
            ["One printed joker", "0.55%", "0.63%", "4.35%", "5.58%", "18.70%", "70.18%"],
            ["Two printed jokers", "1.05%", "1.00%", "5.32%", "6.13%", "20.22%", "66.28%"],
            ["Lowest Card Joker", "17.18%", "8.83%", "26.50%", "11.87%", "35.62%", "0%"],
            ["Best of Four", "0.93%", "0.85%", "10.73%", "15.28%", "26.54%", "45.66%"],
          ],
        },
      },
      {
        heading: "Classic Teen Patti: the baseline",
        paragraphs: [
          "Every variant is measured against the standard game. Three hands in four are a plain high card, and a trail turns up about once in 425 hands. The [hand probabilities guide](/guides/teen-patti-hand-probabilities) explains these classic figures in more detail.",
        ],
        table: {
          headers: ["Hand type", "Hands (of 22,100)", "Share", "How often"],
          rows: [
            ["Trail", "52", "0.24%", "1 in 425"],
            ["Pure sequence", "48", "0.22%", "1 in 460"],
            ["Sequence", "720", "3.26%", "1 in 30.7"],
            ["Colour", "1,096", "4.96%", "1 in 20.2"],
            ["Pair", "3,744", "16.94%", "1 in 5.9"],
            ["High card", "16,440", "74.39%", "1 in 1.3"],
          ],
        },
      },
      {
        heading: "Muflis: lowest hand wins",
        paragraphs: [
          "Muflis reverses the [ranking table](/guides/teen-patti-hand-rankings): the lowest hand wins, so the classic worst hand, 5-3-2 in mixed suits, becomes the best, and a trail of aces becomes the worst. The deal and the betting do not change.",
          "Because the cards are dealt the same way, the classic table above still applies; only the order is turned upside down. The best Muflis hand type, high card, is also the most common, at 74.39% of hands. The worst, a trail, comes about once in 425 hands. Inside the high-card group the lowest cards win, which is why the table's rule on the ace matters. See the full [Muflis rules](/guides/teen-patti-rules#muflis).",
        ],
      },
      {
        heading: "AK47: sixteen fixed wild cards",
        paragraphs: [
          "In AK47, every ace, king, four and seven is wild: 16 of the 52 cards. Only 7,140 of the 22,100 hands (32.31%) contain no wild at all.",
        ],
        table: {
          headers: ["Hand type", "Hands (of 22,100)", "Share", "How often"],
          rows: [
            ["Trail", "5,780", "26.15%", "1 in 3.8"],
            ["Pure sequence", "716", "3.24%", "1 in 30.9"],
            ["Sequence", "2,292", "10.37%", "1 in 9.6"],
            ["Colour", "1,924", "8.71%", "1 in 11.5"],
            ["Pair", "6,528", "29.54%", "1 in 3.4"],
            ["High card", "4,860", "21.99%", "1 in 4.5"],
          ],
        },
      },
      {
        paragraphs: [
          "Two things stand out. A trail (26.15%) is now dealt more often than a plain high card (21.99%), and only a pair is more common. And the ranking no longer follows rarity. A colour (8.71%) is rarer than a sequence (10.37%) but still ranks below it, and a pure sequence (3.24%) is far rarer than a trail but still ranks below it.",
          "So a trail built from wild cards is an ordinary hand at an AK47 table, and a pair, which beats only lower pairs and plain high cards, is a modest one. The full [AK47 rules](/guides/teen-patti-rules#ak47) show how to read a hand by counting its wilds first.",
        ],
      },
      {
        heading: "Joker rounds: how the joker is chosen matters",
        paragraphs: [
          "Joker tables pick their wild cards in different ways, and the method changes the odds. The next four tables cover the common methods. For how the game is played, see [Joker Teen Patti](/guides/teen-patti-rules#joker).",
          "Joker rank declared: a rank is named and all four cards of that rank are wild. The figures are averaged over all 13 possible wild ranks, 287,300 rank-and-hand combinations in all.",
        ],
        table: {
          headers: ["Hand type", "Combinations (of 287,300)", "Share", "How often"],
          rows: [
            ["Trail", "8,164", "2.84%", "1 in 35.2"],
            ["Pure sequence", "4,880", "1.70%", "1 in 58.9"],
            ["Sequence", "20,400", "7.10%", "1 in 14.1"],
            ["Colour", "20,288", "7.06%", "1 in 14.2"],
            ["Pair", "69,168", "24.08%", "1 in 4.2"],
            ["High card", "164,400", "57.22%", "1 in 1.7"],
          ],
        },
      },
      {
        heading: "Joker card drawn face up: three wilds left",
        paragraphs: [
          "A card is turned face up and set aside, and the other three cards of its rank are wild. With three wilds in the remaining 51 cards, strong hands are a little rarer than when a rank is declared. The figures cover every possible face-up card and every hand from the cards left, 1,082,900 combinations in all.",
        ],
        table: {
          headers: ["Hand type", "Combinations (of 1,082,900)", "Share", "How often"],
          rows: [
            ["Trail", "21,268", "1.96%", "1 in 50.9"],
            ["Pure sequence", "15,120", "1.40%", "1 in 71.6"],
            ["Sequence", "68,400", "6.32%", "1 in 15.8"],
            ["Colour", "71,824", "6.63%", "1 in 15.1"],
            ["Pair", "248,688", "22.97%", "1 in 4.4"],
            ["High card", "657,600", "60.73%", "1 in 1.6"],
          ],
        },
      },
      {
        heading: "One printed joker added",
        paragraphs: [
          "One printed joker is added to the deck, making 53 cards and 23,426 possible hands. Only the joker is wild.",
        ],
        table: {
          headers: ["Hand type", "Hands (of 23,426)", "Share", "How often"],
          rows: [
            ["Trail", "130", "0.55%", "1 in 180"],
            ["Pure sequence", "148", "0.63%", "1 in 158"],
            ["Sequence", "1,020", "4.35%", "1 in 23.0"],
            ["Colour", "1,308", "5.58%", "1 in 17.9"],
            ["Pair", "4,380", "18.70%", "1 in 5.3"],
            ["High card", "16,440", "70.18%", "1 in 1.4"],
          ],
        },
      },
      {
        heading: "Two printed jokers added",
        paragraphs: [
          "With two printed jokers the deck has 54 cards and 24,804 possible hands.",
        ],
        table: {
          headers: ["Hand type", "Hands (of 24,804)", "Share", "How often"],
          rows: [
            ["Trail", "260", "1.05%", "1 in 95.4"],
            ["Pure sequence", "248", "1.00%", "1 in 100"],
            ["Sequence", "1,320", "5.32%", "1 in 18.8"],
            ["Colour", "1,520", "6.13%", "1 in 16.3"],
            ["Pair", "5,016", "20.22%", "1 in 4.9"],
            ["High card", "16,440", "66.28%", "1 in 1.5"],
          ],
        },
      },
      {
        paragraphs: [
          "Put side by side, the method makes a clear difference. A trail comes about once in 35.2 hands when a rank is declared, once in 50.9 when the joker card is drawn face up, and once in 180 with one printed joker, against once in 425 in the classic game. Plain high-card hands fall from 74.39% in the classic game to 57.22%, 60.73% and 70.18% under those three methods. The same name, Joker, can cover all of them, so check which one the table uses.",
        ],
      },
      {
        heading: "Lowest Card Joker: no hand is left weak",
        paragraphs: [
          "Here each player's own lowest card is wild, for that player only, together with any other card of the same rank in their hand. Everyone holds at least one wild, but nobody knows anyone else's wild rank.",
        ],
        table: {
          headers: ["Hand type", "Hands (of 22,100)", "Share", "How often"],
          rows: [
            ["Trail", "3,796", "17.18%", "1 in 5.8"],
            ["Pure sequence", "1,952", "8.83%", "1 in 11.3"],
            ["Sequence", "5,856", "26.50%", "1 in 3.8"],
            ["Colour", "2,624", "11.87%", "1 in 8.4"],
            ["Pair", "7,872", "35.62%", "1 in 2.8"],
            ["High card", "0", "0%", "Never"],
          ],
        },
      },
      {
        paragraphs: [
          "A plain high card cannot happen. The wild can always copy one of the other two cards, so the weakest possible result is a pair. Of the 22,100 hands, 20,768 end up as a better hand type than they would be in the classic game. Sequences (26.50%) are more common here than in AK47 (10.37%), even though AK47 has 16 wild cards shared by the whole table.",
          "These figures treat the ace as high, so in A-9-4 the lowest card is the 4. A table that counts the ace as low would give different figures. The [Lowest Card Joker rules](/guides/teen-patti-rules#lowest-card-joker) include a worked example.",
        ],
      },
      {
        heading: "Best of Four: four cards, best three count",
        paragraphs: [
          "Each player receives four cards and uses the best three-card hand they can make from them. Rankings and betting are unchanged. The figures cover all 270,725 possible four-card hands.",
        ],
        table: {
          headers: ["Hand type", "Hands (of 270,725)", "Share", "How often"],
          rows: [
            ["Trail", "2,509", "0.93%", "1 in 108"],
            ["Pure sequence", "2,308", "0.85%", "1 in 117"],
            ["Sequence", "29,052", "10.73%", "1 in 9.3"],
            ["Colour", "41,376", "15.28%", "1 in 6.5"],
            ["Pair", "71,856", "26.54%", "1 in 3.8"],
            ["High card", "123,624", "45.66%", "1 in 2.2"],
          ],
        },
      },
      {
        paragraphs: [
          "High-card hands drop from 74.39% to 45.66%, colours rise from 4.96% to 15.28%, and about one hand in four is a pair (26.54%). See the [full Best of Four rules guide](/guides/best-of-four-teen-patti-rules) for worked examples.",
        ],
      },
      {
        heading: "999: a score instead of a ranking",
        paragraphs: [
          "999 drops hand rankings altogether. In the usual form, each card becomes a digit (ace as one, two through nine at face value, tens and picture cards as zero), and players arrange their three digits into the highest number they can. Closest to 999 wins the show.",
          "Nines are the cards that matter. Tens and picture cards count as zero, so a trail of kings, the second-best hand in the classic game, scores 000. The table counts all 22,100 three-card hands by the score they reach.",
        ],
        table: {
          headers: ["Score reached", "Hands (of 22,100)", "Share"],
          rows: [
            ["Exactly 999", "4", "4 hands in 22,100"],
            ["990 or more", "292", "1.32%"],
            ["980 or more", "1,020", "4.62%"],
            ["900 or more", "4,804", "21.74%"],
            ["800 or more", "8,856", "40.07%"],
            ["500 or more", "17,140", "77.56%"],
            ["100 or more", "21,540", "97.47%"],
            ["Exactly 000", "560", "2.53%"],
          ],
        },
      },
      {
        paragraphs: [
          "The median score is 730 and the average is 663.6. Only the four hands made of three nines reach 999 exactly. The [999 rules](/guides/teen-patti-rules#999-paplu) cover tie handling and the table options to confirm.",
        ],
      },
      {
        heading: "Other tables you may meet",
        list: [
          "Community: some cards are dealt face up and shared by all players, a structure borrowed from poker",
          "Stud: a mix of face-up and face-down cards, so part of every hand is public",
          "High-Low split: the pot divides between the highest and lowest hands, rewarding both ends of the rankings",
          "Dealer's-choice hybrids: home-table inventions that combine the mechanics above in local ways. Always ask for the rules first",
        ],
      },
      {
        heading: "Before you sit at a variant table",
        paragraphs: [
          "Experience from the classic game misleads at a wild-card table, because the hand frequencies are so different. In AK47 a trail is dealt more often than a plain high card, and in Lowest Card Joker a plain high card never appears. Learn what an ordinary hand looks like under the variant before judging your own cards.",
          "Confirm the rules where you actually play. Apps implement the 'same' variant differently (which cards are wild, how ties resolve, whether A-2-3 counts), and the rules screen for the specific table is the only description that binds. Our [rules guide](/guides/teen-patti-rules) and [sequence guide](/guides/teen-patti-sequence-guide) cover the base game these variants are built on.",
        ],
      },
    ],
    faq: [
      {
        question: "What is Muflis in Teen Patti?",
        answer:
          "A variant where the lowest hand wins. The ranking table is reversed, so 5-3-2 in mixed suits becomes the best hand and a trail of aces the worst. The deal is the same, so the classic odds still apply, read in reverse.",
      },
      {
        question: "Which cards are wild in AK47?",
        answer:
          "Every ace, king, four and seven: 16 of the 52 cards. With that many wilds, 26.15% of hands are trails, against 0.24% in the classic game.",
      },
      {
        question: "How much does a joker change Teen Patti odds?",
        answer:
          "It depends on how the joker is chosen. A trail comes about once in 35.2 hands when a rank is declared (four wilds), once in 50.9 when the joker card is drawn face up (three wilds), and once in 180 with one printed joker. In the classic game it is about once in 425.",
      },
      {
        question: "Can you get a high-card hand in Lowest Card Joker?",
        answer:
          "No. Your lowest card is wild and can always copy one of your other cards, so the weakest possible hand is a pair.",
      },
      {
        question: "How does the 999 variant work?",
        answer:
          "It drops hand rankings altogether. Each card becomes a digit (ace as one, two through nine at face value, tens and picture cards as zero), and players arrange their three digits to get as close to 999 as possible. Only 4 of the 22,100 possible hands score exactly 999.",
      },
      {
        question: "How were these odds calculated?",
        answer:
          "Every possible hand was counted exactly: all 22,100 three-card hands from a 52-card deck, more when printed jokers are added, and all 270,725 four-card hands for Best of Four. The assumptions, such as ace high and A-2-3 counting as a sequence, are listed on the page.",
      },
      {
        question: "Do all apps offer the same variants?",
        answer:
          "No. Variant selections change with updates and differ table by table, and this directory has not verified variant availability for its listed games. The rules screen of the actual table you join is the only authority.",
      },
    ],
  },
  {
    slug: "teen-patti-in-hindi",
    title: "Teen Patti in Hindi: The Game's Own Language, Explained",
    description:
      "Teen Patti's vocabulary in Hindi and English side by side — अंधा, चाल, पैक, शो — with the hand names and a bilingual walk through a full round.",
    category: "Teen Patti Basics",
    featuredImage: "/images/blog/teen-patti-in-hindi.webp",
    publishedAt: "2026-07-17",
    updatedAt: "2026-07-17",
    relatedSlugs: ["what-is-teen-patti", "teen-patti-rules", "teen-patti-terms"],
    sections: [
      {
        paragraphs: [
          "Teen Patti is a Hindi name — तीन पत्ती, 'three cards' — and at most family tables the game has always been played in Hindi. Yet nearly every written guide, including the rest of this site, explains it in English. This guide bridges the two: the game's core terms in Devanagari and English side by side, and a round narrated the way it actually sounds at the table. For fuller English definitions of each term, our [terms glossary](/guides/teen-patti-terms) goes deeper.",
          "If you arrived here searching for how to play — teen patti kaise khelte hain (तीन पत्ती कैसे खेलते हैं) — the short answer follows, and our full [rules guide](/guides/teen-patti-rules) covers every step in detail.",
        ],
      },
      {
        heading: "The basics, in both languages",
        paragraphs: [
          "हर खिलाड़ी को तीन पत्ते मिलते हैं — every player receives three cards, face down. Before the deal, everyone contributes a fixed starting stake to the pot. Betting then moves clockwise: on your turn you pay to stay in the round, or you fold and are out. The last player standing wins the pot, or the final two compare cards and the higher hand — ऊँचा हाथ — takes it.",
          "The game's signature choice is whether to look at your cards at all. Playing without looking is cheaper per bet and puts pressure on everyone who has looked — the whole character of Teen Patti flows from that one trade.",
        ],
      },
      {
        heading: "Betting terms",
        list: [
          "Boot — बूट: the compulsory stake every player pays before the deal; it seeds the pot",
          "Blind — ब्लाइंड, traditionally अंधा (andhā, 'blind'): betting without looking at your cards, at the cheaper rate",
          "Seen — सीन / देखकर (dekhkar, 'having looked'): you have seen your cards and now pay double the blind rate to stay in",
          "Chaal — चाल (chāl, 'move'): the regular continuing bet of a seen player; apps show it as a button of the same name",
          "Pack — पैक: to fold — drop your cards and forfeit what you have already put in; app interfaces also say फोल्ड",
          "Show — शो: the final comparison when two players remain; the player who requests it pays for it",
          "Sideshow — साइड शो: a private comparison a seen player can request with the previous seen player; the lower hand packs",
        ],
      },
      {
        heading: "The hand names",
        paragraphs: [
          "At Hindi-speaking tables the hand names are mostly English words spoken as loanwords, which is also how apps label them. From strongest to weakest, as our [hand rankings guide](/guides/teen-patti-hand-rankings) explains in full:",
        ],
        list: [
          "Trail (three of a kind) — ट्रेल, also ट्रायो (trio): तीन एक जैसे पत्ते, three cards of the same rank",
          "Pure sequence — प्योर सीक्वेंस: three consecutive cards, एक ही रंग के — all in one suit",
          "Sequence — सीक्वेंस, sometimes रन (run): three consecutive cards in mixed suits",
          "Colour — कलर: three cards of one suit that are not consecutive; रंग (rang) is the Hindi word for suit",
          "Pair — पेयर / जोड़ा (joṛā, 'pair'): two cards of the same rank plus one other",
          "High card — हाई कार्ड: none of the above; the highest card decides",
        ],
      },
      {
        heading: "A note on regional slang",
        paragraphs: [
          "Home tables across India carry their own slang beyond this list, and it varies enough by region that we will not guess at it here. Where a regional term exists that we have not verified, this site uses the standard English word — which is what most apps display in any case.",
        ],
      },
      {
        heading: "A round, as it sounds",
        paragraphs: [
          "Here is a round in table language. Everyone pays the boot (बूट). Cards go around — पत्ते बँट गए. Two players look at their cards; one stays अंधा. The blind player bets the minimum; the seen players must each pay double or say पैक. Someone raises — चाल बढ़ गई, the stake has gone up. A seen player asks the player before them for a साइड शो; it is accepted, and the lower hand packs. Two players left: one pays for the शो, the cards turn over, and ऊँचा हाथ takes the pot.",
          "Every mechanic in that paragraph is covered step by step in our rules guide; the glossary above is just the soundtrack.",
        ],
      },
      {
        heading: "Hindi in apps",
        paragraphs: [
          "Many Teen Patti apps offer Hindi or Hinglish interface options, though buttons and hand names usually stay in English or transliterated Hindi whatever the setting. Knowing both vocabularies means no table can confuse you. One caution consistent with the rest of this directory: we have not independently verified the language support of [the specific apps listed here](/games) — check an app's own settings rather than relying on store descriptions.",
        ],
      },
    ],
    faq: [
      {
        question: "What does Teen Patti mean in Hindi?",
        answer:
          "तीन पत्ती — literally 'three cards'. Every player receives three cards face down, and the highest-ranking hand wins the pot.",
      },
      {
        question: "What does andha mean in Teen Patti?",
        answer:
          "अंधा (andhā, 'blind') is the traditional term for playing blind — betting without looking at your cards, at the cheaper rate. Apps usually label it Blind.",
      },
      {
        question: "Are the hand names different in Hindi?",
        answer:
          "Mostly no. At Hindi-speaking tables the hand names are English words spoken as loanwords — ट्रेल (trail), सीक्वेंस (sequence), कलर (colour) — which is also how apps label them.",
      },
      {
        question: "Do Teen Patti apps have Hindi interfaces?",
        answer:
          "Many offer Hindi or Hinglish options, though buttons and hand names usually stay in English or transliterated Hindi whatever the setting. This directory has not independently verified the language support of the specific apps it lists — check an app's own settings.",
      },
    ],
  },
];
