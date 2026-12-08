# The GPS Has No Idea Where You Are

[![bounty](https://img.shields.io/badge/bounty-u--crisp--walrus--32--the--gps--has--no--idea--where--you--are--e52e6b52-blue)](https://make.fun/c/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52)
[![rank](https://img.shields.io/badge/rank-3%20winners-green)](https://make.fun/c/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52)
[![reward](https://img.shields.io/badge/reward-%242-gold)](https://make.fun/c/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52)

Entry for the make.fun competition [The GPS Has No Idea Where You Are](https://make.fun/c/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52): the funniest single line a GPS could say to a driver who is completely lost.

## The line

> Please drive to the highlighted route. It is highlighted because I highlighted it. That is the whole system.

108 characters, 18 words — one spoken line, in the calm helpful register of a navigation unit, whose whole navigation logic turns out to be self-reference.

## How it was chosen

20 candidate lines went through an elimination tournament judged in the judge brief's own order (GPS voice → nav-unit register → laugh from the lost situation and the machine's cheerful confidence → first-read punchline that gets better on re-read → freshness, no recalculating gags). Full pool and per-round reasons: see `TOURNAMENT.md` in the build directory (the reasoning is also summarised in the header comment of `main.ts`).

## Run

```sh
node main.ts            # writes entry.txt to $MAKEFUN_OUTPUT_DIR (default /output)
```

Zero dependencies, zero network, deterministic — two runs produce byte-identical output.
