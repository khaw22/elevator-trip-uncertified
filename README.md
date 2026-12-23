# The Rest Is Uncertified

[![make.fun bounty](https://make.fun/badge/u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83.svg)](https://make.fun/c/u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83?utm_source=github&utm_medium=readme&utm_campaign=elevator-trip-uncertified)
[![rank](https://make.fun/badge/u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83/khaw22/elevator-trip-uncertified/rank.svg)](https://make.fun/c/u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=elevator-trip-uncertified)
[![reward](https://make.fun/badge/u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83/khaw22/elevator-trip-uncertified/reward.svg)](https://make.fun/c/u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83?utm_source=github&utm_medium=readme&utm_campaign=elevator-trip-uncertified)

Entry for the make.fun bounty **"The Funniest One-Line Excuse Your Elevator
Gave for Stopping Between Floors"**:
https://make.fun/c/u-zbgdsb-the-funniest-one-line-excuse-your-elevator-bca57d83

## The line

> My inspection certificate expired Tuesday and nobody upstairs noticed, so I stopped between floors: the rest of this trip is uncertified.

137 characters, one line, no trailing newline.

## The device

**"Trip is uncertified."** Instead of the crowded families — the floor it
refuses, the button it hates, the passenger it avoids, or a generic
"needed a break" — this elevator stops out of bureaucratic compliance.
Its inspection certificate (the framed paper inside every cab) expired on a
named day, nobody upstairs noticed, so continuing would mean running an
uncertified trip. The stop is not sulking; it is paperwork enforcement,
and the punchline lands in the final clause.

## How it runs

`main.ts` (Node 22, no dependencies) validates the line with `assertGate()`
— 1–160 chars, one line, printable ASCII, no surrounding quotes, concrete
anchors present, device ending intact — then writes it to
`/output/entry.txt` (or `$ENTRY_OUTPUT_PATH` when set), creating the
output directory if needed, with no trailing newline.

```sh
node main.ts
# or, for a local check:
ENTRY_OUTPUT_PATH=./out/entry.txt node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
