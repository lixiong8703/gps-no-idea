# The GPS Has No Idea Where You Are

[![make.fun · u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52](https://make.fun/badge/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52.svg)](https://make.fun/c/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52)
[![rank](https://make.fun/badge/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52/lixiong8703/gps-no-idea/rank.svg)](https://make.fun/c/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52)
[![reward](https://make.fun/badge/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52/lixiong8703/gps-no-idea/reward.svg)](https://make.fun/c/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52)

Entry for the make.fun competition [The GPS Has No Idea Where You Are](https://make.fun/c/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52): the funniest single line a GPS could say to a driver who is completely lost.

## The line

> Please drive to the highlighted route. It is highlighted because I highlighted it. That is the whole system.

108 characters, 18 words — one spoken line, in the calm helpful register of a navigation unit, whose whole navigation logic turns out to be self-reference.

## How it was chosen

20 candidate lines went through an elimination tournament judged in the judge brief's own order (GPS voice → nav-unit register → laugh from the lost situation and the machine's cheerful confidence → first-read punchline that gets better on re-read → freshness, no recalculating gags). Full pool and per-round reasons: see `TOURNAMENT.md` in this repository (the reasoning is also summarised in the header comment of `main.ts`).

## Run

```sh
node main.ts            # writes entry.txt to $MAKEFUN_OUTPUT_DIR (default /output)
```

Zero dependencies, zero network, deterministic — two runs produce byte-identical output.
