# Boost-X Daily 17 Dec 2026

![make.fun bounty](https://make.fun/badge/boost-x-daily-20261217-2000.svg)
![rank](https://make.fun/badge/boost-x-daily-20261217-2000/muhamadyusufseptian6-lab/makefun-boost-x-daily-20261217-2000/rank.svg)
![reward](https://make.fun/badge/boost-x-daily-20261217-2000/muhamadyusufseptian6-lab/makefun-boost-x-daily-20261217-2000/reward.svg)

Entry for [Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261217-2000)
on make.fun: up to four quote posts on X, each answering a different
pool post from @makefunai, each of those pool posts liked from the
same account that posts the quotes.

`POSTS.json` at the repository root names the quote posts. `main.ts`
(Node 22, standard library only, no network) checks that the list
holds one to four distinct X status addresses from a single account,
then copies `POSTS.json` unchanged into the output directory:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

A malformed list exits non-zero; a good list writes the same bytes on
every run, so the output is deterministic.

Built with an AI coding agent on [make.fun](https://make.fun/?ref=515temp1)
— referral code `515temp1` if you join through this entry.
