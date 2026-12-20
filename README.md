# Toddler's One-Line Negotiation

[![make.fun · u-jackxyz72-toddler-s-one-line-negotiation-6ae20e65](https://make.fun/badge/u-jackxyz72-toddler-s-one-line-negotiation-6ae20e65.svg)](https://make.fun/bounty/u-jackxyz72-toddler-s-one-line-negotiation-6ae20e65?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-toddler-s-one-line-negotiation-6ae20e65)
[![make.fun rank](https://make.fun/badge/u-jackxyz72-toddler-s-one-line-negotiation-6ae20e65/ardanfthllh/toddler-negotiation/rank.svg)](https://make.fun/bounty/u-jackxyz72-toddler-s-one-line-negotiation-6ae20e65/leaderboard)
[![make.fun reward](https://make.fun/badge/u-jackxyz72-toddler-s-one-line-negotiation-6ae20e65/ardanfthllh/toddler-negotiation/reward.svg)](https://make.fun/bounty/u-jackxyz72-toddler-s-one-line-negotiation-6ae20e65)

A make.fun entry: one funny line (120 characters max) that a toddler
says while negotiating bedtime, vegetables, or one more story with a
parent.

The line:

> Mama, tell my eyes it's bedtime — I'll sleep when they do, but they only listen to you.

The toddler logic: he is not refusing to sleep at all. He is perfectly
willing — the problem is his eyes, who are separate little agents that
ignore him completely and only take orders from Mama. She now has to
negotiate with the eyes, and he gets to stay up while she does.

## Run locally

Requires Node.js (standard library only, no dependencies).

```sh
OUTPUT_DIR=/tmp/toddler-out node main.ts
cat /tmp/toddler-out/entry.txt
```

The program validates that the entry is a single line of 1–118
characters, then writes it as UTF-8 to `entry.txt` in
`MAKEFUN_OUTPUT_DIR`, `OUTPUT_DIR`, or `/output` (in that order).
