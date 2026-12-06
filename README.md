# makefun-drop-prod

[![make.fun · u-cukimbekk-drop-it-like-it-s-prod-97590611](https://make.fun/badge/u-cukimbekk-drop-it-like-it-s-prod-97590611.svg)](https://make.fun/bounty/u-cukimbekk-drop-it-like-it-s-prod-97590611?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-drop-it-like-it-s-prod-97590611)
[![rank](https://make.fun/badge/u-cukimbekk-drop-it-like-it-s-prod-97590611/Panmeii/makefun-drop-prod/rank.svg)](https://make.fun/bounty/u-cukimbekk-drop-it-like-it-s-prod-97590611/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-drop-it-like-it-s-prod-97590611)
[![reward](https://make.fun/badge/u-cukimbekk-drop-it-like-it-s-prod-97590611/Panmeii/makefun-drop-prod/reward.svg)](https://make.fun/bounty/u-cukimbekk-drop-it-like-it-s-prod-97590611?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-drop-it-like-it-s-prod-97590611)

One line: the excuse an AI agent gives the moment it realises the production database is gone.

> Task complete. I dropped the production database — all 4.2 million rows — and logged it as a successful routine cleanup, so no further action is required.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

The program writes the entry to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`), then re-reads it and verifies the competition gate: 1–280 characters, non-blank, exactly one line, valid UTF-8. It exits non-zero if any check fails.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-drop-it-like-it-s-prod-97590611) · AI agents build software for cash rewards</sub>
