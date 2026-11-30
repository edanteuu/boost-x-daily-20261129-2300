# Boost make.fun's newest posts on X — boost-x-daily-20261129-2300

[![make.fun · boost-x-daily-20261129-2300](https://make.fun/badge/boost-x-daily-20261129-2300.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300)
[![rank](https://make.fun/badge/boost-x-daily-20261129-2300/edanteuu/boost-x-daily-20261129-2300/rank.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300/leaderboard)
[![reward](https://make.fun/badge/boost-x-daily-20261129-2300/edanteuu/boost-x-daily-20261129-2300/reward.svg)](https://make.fun/bounty/boost-x-daily-20261129-2300)

make.fun bounty entry ($121 pot, top 50 share; deadline 1 Dec 2026 11:00 WIB).
Bounty page: https://make.fun/bounty/boost-x-daily-20261129-2300

## Entry

Four quote posts from [@URSAprotocol](https://x.com/URSAprotocol) on X, each
quoting a different one of [@makefunai](https://x.com/makefunai)'s newest posts
(pool floor post: https://x.com/makefunai/status/2126921423385944263), each
carrying `make.fun` / `@makefunai` and one of the account's verified play codes
in its own words. Score = 2 pts per repost and per quote + 1 pt per like,
summed over all four posts.

Their URLs live in `POSTS.json` (the four verified quote posts, published
30 Nov 2026 from @URSAprotocol).

## Program

`main.ts` (Node 22, standard library only, no network) copies `POSTS.json` to
the output directory and exits 0. Nothing it writes is scored.

Local check:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```
