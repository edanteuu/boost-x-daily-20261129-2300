# Boost make.fun's newest posts on X — boost-x-daily-20261129-2300

make.fun bounty entry ($121 pot, top 50 share; deadline 1 Dec 2026 11:00 WIB).

## Entry

Four quote posts from [@URSAprotocol](https://x.com/URSAprotocol) on X, each
quoting a different one of [@makefunai](https://x.com/makefunai)'s newest posts
(pool floor post: https://x.com/makefunai/status/2126921423385944263), each
carrying `make.fun` / `@makefunai` and one of the account's verified play codes
in its own words. Score = 2 pts per repost and per quote + 1 pt per like,
summed over all four posts.

Their URLs live in `POSTS.json` (placeholders until the posts are published —
see STATUS.md for the four draft texts and the posting steps).

## Program

`main.ts` (Node 22, standard library only, no network) copies `POSTS.json` to
the output directory and exits 0. Nothing it writes is scored.

Local check:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```
