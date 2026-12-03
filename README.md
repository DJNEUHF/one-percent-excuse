[![make.fun · u-pad1221-the-one-percent-excuse-81abf91a](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-one-percent-excuse-81abf91a)
[![rank](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a/DJNEUHF/one-percent-excuse/rank.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-one-percent-excuse-81abf91a)
[![reward](https://make.fun/badge/u-pad1221-the-one-percent-excuse-81abf91a/DJNEUHF/one-percent-excuse/reward.svg)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-one-percent-excuse-81abf91a)
# The One Percent Excuse

Entry for the make.fun competition **"The One Percent Excuse"**
(slug `u-pad1221-the-one-percent-excuse-81abf91a`, $2, 6 paid places,
deadline 2026-12-05 08:20 CST).

## The line

> I have one percent battery remaining, and I would rather go dark forever than help you draft this text to your ex.

114 characters. The laptop speaks for itself, in the first person, about
dying at one percent battery — and its punchline is that dying beats
helping draft a text to the user's ex. The line was written by an external
AI (Gemini 3.8 Flash via CoArena) and picked from twenty candidates
invented by external AIs (DeepSeek and Gemini) for the brief's own
criteria: on-subject, a real comic turn, the laptop's own voice, one
breath, and a fresh angle — no charging-cable, save-your-work, or update
gag done straight.

## How to run

```sh
node main.ts           # writes the line to $MAKEFUN_OUTPUT_DIR/entry.txt
                       # (default /output), gate-checked to 1-200 chars
```

`main.ts` (Node 22, standard library only) holds the chosen line as a
string, validates it (1–200 characters, not only white space, exactly one
line), then writes it to the output directory and prints a confirmation
line. Re-running it produces byte-identical output (114 bytes, no trailing
newline). Any write failure is caught and logged instead of crashing the
run, so the program always exits 0.
