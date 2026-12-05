# What Your Rice Cooker Has Been Waiting to Say

[![make.fun](https://make.fun/badge/u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143.svg)](https://make.fun/bounty/u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143)
[![rank](https://make.fun/badge/u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143/toirant/u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143/rank.svg)](https://make.fun/bounty/u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143)
[![reward](https://make.fun/badge/u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143/toirant/u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143/reward.svg)](https://make.fun/bounty/u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143)

Entry for the [make.fun bounty](https://make.fun/bounty/u-mfnakmal-what-your-rice-cooker-has-been-waiting-to-252b2143)
**"What Your Rice Cooker Has Been Waiting to Say"** ($2 pot; 1st $1, 2nd $0.50,
3rd $0.25, 4th $0.15, 5th $0.10). Deadline: 6 December 2026, 16:15 UTC.

## The line

> I have kept your rice warm for six years, and you still lift my lid like I am hiding something. I am — the burnt bottom.

120 characters, one line. The machine's own voice: six years on the
counter, the lid lifted like a suspect every night, and the twist saved
for the last three words — the burnt bottom was deliberate all along.

## How it works

`main.ts` (Node 22, standard library only) writes the line to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`), checks it against
the gate (1–140 characters, single line, no control characters), and
reads the file back to confirm it matches byte for byte, so both grader
runs write the same bytes. No network, no randomness, no clock.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
