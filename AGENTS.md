# Working rules

Notes for anyone working on this repo, including coding assistants. They're short on purpose.

## Before you change anything

- Read [docs/PROJECT_SKELETON.md](docs/PROJECT_SKELETON.md), [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md), [docs/ROADMAP.md](docs/ROADMAP.md) and [docs/DECISIONS.md](docs/DECISIONS.md).
- Look at the code you're about to touch, its tests and the CI workflow. Check what the roadmap item is. If the change isn't on the roadmap, ask first.

## Scope

The product is one flow: creator publishes a story with rules, a fan submits a contribution, the creator decides, the record can be anchored on Soneium. That's all.

No token, marketplace, DAO, social feed, AI generation or second chain unless there's an entry in `docs/DECISIONS.md` and the skeleton/roadmap are updated. The multi-user app direction is in [docs/WEB_PRODUCT_SPEC.md](docs/WEB_PRODUCT_SPEC.md). Read it before changing the web architecture.

## Docs

- Update the docs in the same PR as the change: roadmap, decisions, architecture or spec, whichever applies. Say what changed, why, and the limits.
- Before finishing, re-read what you changed. Check links, paths, PR numbers and statuses against the repo and CI.
- If you notice a doc is wrong, fix it in the same change.
- Don't add new top-level docs when one under `docs/` already covers it.

## Being honest about status

- Don't write that something is deployed, live, secure, audited, used or independently verified unless you can show it.
- Status words: `PLANNED`, `LOCAL`, `MAINNET`, `INDEPENDENTLY VERIFIED`. `TESTNET` only when talking about optional pre-deploy testing.
- Mark mocks, fixtures and fake tx hashes as such in code, UI and demos. Never invent transactions, users, metrics, permissions, payments or anything about Sony.
- A chain record doesn't prove legal ownership. Don't say it does.
- Use original content or content we have written permission for.

## Code

- One vertical slice at a time rather than lots of half-done features.
- Tests for domain rules and anything security-sensitive.
- No Mainnet deployment, Mainnet write, or spending money without the owner's explicit OK.
- No private keys, seed phrases, API keys or passwords in code, logs, commits, screenshots or demos.
- Keep the contract small. Use audited libraries when you need one.
- Write down architecture changes and trade-offs in `docs/DECISIONS.md`.
- Don't change the chain, the core flow or the product promise quietly.

## If a request conflicts with these rules

Say which rule it breaks and what follows from that, suggest the smallest change that fits, and wait for the owner to decide. Brainstorming isn't approval.

## When you're done

Say what files changed, which roadmap item moved, which checks you ran and their results, and what's still open.
