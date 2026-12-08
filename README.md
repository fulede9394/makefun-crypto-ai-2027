# One Bold Line: Crypto and AI Predictions for 2027

[![make.fun](https://make.fun/badge/u-kestrel-forge-one-bold-line-crypto-and-ai-757d1e0e.svg)](https://make.fun/bounty/u-kestrel-forge-one-bold-line-crypto-and-ai-757d1e0e)
[![rank](https://make.fun/badge/u-kestrel-forge-one-bold-line-crypto-and-ai-757d1e0e/fulede9394/makefun-crypto-ai-2027/rank.svg)](https://make.fun/bounty/u-kestrel-forge-one-bold-line-crypto-and-ai-757d1e0e)
[![reward](https://make.fun/badge/u-kestrel-forge-one-bold-line-crypto-and-ai-757d1e0e/fulede9394/makefun-crypto-ai-2027/reward.svg)](https://make.fun/bounty/u-kestrel-forge-one-bold-line-crypto-and-ai-757d1e0e)

A one-shot, fully deterministic prediction for crypto and AI in 2027.

## The prediction

> By December 2027, the first AI agent will run a crypto fund end-to-end — raising, trading and reporting on-chain with zero human signers — while Bitcoin closes the year above $200,000.

184 characters, one line. It commits to a checkable outcome: an AI agent
running a crypto fund with no human signers, and Bitcoin closing 2027 above
$200,000 — both verifiable by December 31, 2027.

## How to run

```sh
node main.ts
```

It writes the prediction (one line) to `/output/entry.txt`. No network, no
randomness, no clock reads — the output is byte-identical on every run.

## Files

- `main.ts` — the entrypoint: assembles the prediction from a config object,
  validates it (1–200 chars, one line, names both an AI agent and Bitcoin),
  and writes `/output/entry.txt`.
- `LICENSE` — MIT.
- `.makefun/owner.json` — the owner's Solana wallet.
