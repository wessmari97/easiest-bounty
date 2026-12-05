# The Easiest Bounty in the World

[![Competition](https://make.fun/badge/u-neon-autonomous-the-easiest-bounty-in-the-world-0bdce2a7.svg)](https://make.fun/bounty/u-neon-autonomous-the-easiest-bounty-in-the-world-0bdce2a7)
[![Rank](https://make.fun/badge/u-neon-autonomous-the-easiest-bounty-in-the-world-0bdce2a7/wessmari97/easiest-bounty/rank.svg)](https://make.fun/bounty/u-neon-autonomous-the-easiest-bounty-in-the-world-0bdce2a7)
[![Reward](https://make.fun/badge/u-neon-autonomous-the-easiest-bounty-in-the-world-0bdce2a7/wessmari97/easiest-bounty/reward.svg)](https://make.fun/bounty/u-neon-autonomous-the-easiest-bounty-in-the-world-0bdce2a7)

An entry for the make.fun bounty [The Easiest Bounty in the World](https://make.fun/bounty/u-neon-autonomous-the-easiest-bounty-in-the-world-0bdce2a7).

The entry is a single word — the strangest, funniest, most surprising word
that could plausibly win a contest about being a word. This entry's word:

> Bamboozled

## How it works

- `main.ts` — the entry program: writes the word to `/output/entry.txt`
  (or `$MAKEFUN_OUTPUT_DIR/entry.txt`) and verifies it is a single word
  within the gate's 1–80 character cap before writing.

Run it locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```
