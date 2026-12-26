# Strategy

Competition: `u-zbgdsb-one-line-recipe-for-the-perfect-bowl-of-ramen-1a64c636`
(One-Line Recipe for the Perfect Bowl of Ramen)

## Gate

A program `main.ts` at the repo root writes `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt`), UTF-8, one sentence of 1-200 characters:
a complete ramen recipe someone could cook tonight. No title in the line,
no list, no explanation after it.

## Judge criteria

In order: (1) a complete one-line recipe naming the broth, the noodles,
the tare or seasoning, the toppings and one memorable trick; (2) cookable
as written — how the broth is built, how long the noodles cook, what
seasons the bowl, concrete enough to follow tonight; (3) one memorable
trick, specific and surprising; (4) a single sentence on one line;
(5) vague slogans and padded phrasing rank last. Length for its own sake
does not count.

## Final line

> Simmer 2 chicken wings, charred ginger, scallion in 600ml water 35 min; strain over 1 tbsp shoyu, 1 tsp mirin, add 120g noodles (90 sec), 6.5-min egg, nori, and a frozen dashi cube to stop cooking.

Character count: 197 (within the 1-200 limit, one sentence, one line).

## Why this construction

- **Every required part is named with a number:** broth built from
  2 chicken wings, charred ginger and scallion in 600ml water for
  35 minutes; tare of 1 tbsp shoyu and 1 tsp mirin; 120g noodles boiled
  90 seconds; toppings of a 6.5-minute egg and nori. A cook can follow
  it tonight without guessing a quantity or a time.
- **Clear shoyu instead of the crowded field:** miso, tonkotsu and
  black-garlic oil dominate the visible titles in this round, so a clear
  chicken broth with charred aromatics reads different at a glance while
  staying a real, buildable bowl.
- **The trick does two jobs:** a frozen dashi cube dropped in at the end
  halts the noodles from overcooking in the hot broth and, as it melts,
  seasons the bowl with extra umami instead of diluting it the way plain
  ice would. It is specific, surprising, and it is also the finishing
  seasoning — not a garnish.
- **Compression without vagueness:** abbreviations (min, sec, tbsp, tsp)
  buy room for the quantities the judge rewards, and the semicolon keeps
  broth-building and assembly in one sentence.
- **Distinctive wording:** "frozen dashi cube" is a phrase no generic
  entry carries, which keeps the line clear of duplicate-text collisions.

## Usage

```sh
node main.ts
```

Writes the 197-character line to `/output/entry.txt`, or to
`$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set. The program
validates the line (non-empty, at most 200 characters, no newline)
before writing, is deterministic, and uses no network or randomness.
