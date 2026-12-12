# FANOVA

Fans don't just follow stories, they help shape them.

FANOVA lets a creator publish a story with rules for fan contributions, receive derivative work from fans, approve or reject it, and keep a checkable record of who submitted what and what the creator decided. The record lives on Soneium. It's a workflow layer on top of the chain, not a replacement for Soneium's own IP registry, and it doesn't handle licensing or payouts.

## Status

Early stage, one developer.

- `apps/platform` is a multi-user web app (Next.js, PostgreSQL, Drizzle, Better Auth). It has accounts, creator and contributor roles, versioned works with permitted-use rules, a review queue, public creator profiles, Discover with permission filters, wallet linking by signed message, and public proof pages. It runs locally and in CI. **It is not deployed anywhere.**
- `apps/web` is the first prototype: plain JS, state in localStorage, no real accounts. Kept for the on-chain verifier and old tests.
- `contracts/` has a small Solidity contract, `FanovaProvenance`, deployed on Soneium Mainnet (chain 1868).
- Nothing is run in production and there are no real users, no creator pilot and no revenue. There's no token.

What is still open: hosting and a production database, sending real email, a deployed end-to-end run, a pilot with a real creator, an independent security review. See [docs/ROADMAP.md](docs/ROADMAP.md).

## Contract on Soneium Mainnet

- Address: [`0x3A302Cbb8570a76E8e7E1Dc15A763552A3c40880`](https://soneium.blockscout.com/address/0x3A302Cbb8570a76E8e7E1Dc15A763552A3c40880)
- Deployment tx: [`0xb2086bd26326b428f4806e9a93a202631528ec8bffe4ff59ff9f8f102cf9e34c`](https://soneium.blockscout.com/tx/0xb2086bd26326b428f4806e9a93a202631528ec8bffe4ff59ff9f8f102cf9e34c)

Blockscout shows "partial match" for the source. The CI job that compiles the repo (Solidity 0.8.27, Cancun, optimizer 200 runs) and compares it to the deployed runtime code finds the same executable bytecode and a different metadata hash. That's what a partial match means here. There's no third-party audit; the contract is covered by 20 Foundry tests and a Slither run in CI.

On 2026-10-30 I ran one full sequence on Mainnet:

| Step | Method | Block | Tx |
|---|---|---:|---|
| Register story | `registerStoryVersion` | 30105304 | [link](https://soneium.blockscout.com/tx/0xeabf1bbeffee5405c4e8b81586dde14f9bea2154fa798d5d76ce5ab8f2f07f55) |
| Register contribution | `registerContribution` | 30105412 | [link](https://soneium.blockscout.com/tx/0x46d61b5e9cb33bb961ee12623760d59e4f237b0b33389be51fa8bd1b84a1d4df) |
| Creator decision | `decideContribution` | 30105502 | [link](https://soneium.blockscout.com/tx/0xf3b026b983f5e7c07a67ed71ff150d6262364cbc3d83cf2be29a2b80c1a1ab98) |

The content in this test was the placeholder text "Story title", so it shows that the transaction path works, not that anyone used it. My read-only verifier (`apps/web/verify-evidence.js`) recomputes the hashes and checks contract storage, receipts and events, and returned `VERIFIED`. That's my own tool's result, not an outside check. Details and limits: [docs/DEMO_AND_EVIDENCE.md](docs/DEMO_AND_EVIDENCE.md).

## What the chain does and doesn't prove

The contract stores hashes, wallet addresses and the creator's decision. Story text, contribution text, emails and profiles stay off-chain. A record shows that a given wallet sent a given hash and that the creator's wallet made a given decision. It doesn't prove who the person is, who owns the copyright, or that anyone gave a licence.

## Running it

Platform (needs Node 22.12+ and Docker for PostgreSQL):

```
cd apps/platform
cp .env.example .env.local     # set BETTER_AUTH_SECRET (32+ random chars)
docker compose up -d postgres
npm ci
npm run db:migrate
npm run dev
```

For local use set `FANOVA_SIWE_DOMAIN=localhost:3000` and `FANOVA_SIWE_URI=http://localhost:3000` in `.env.local`. [apps/platform/README.md](apps/platform/README.md) has the rest (creating the first admin, email, wallet linking). The Docker production setup is in [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md). I haven't re-run these steps on a clean machine for this rewrite; CI does the equivalent.

First prototype and verifier:

```
cd apps/web
npm ci
npm test
npm start    # http://127.0.0.1:4173
```

Contract tests (needs Foundry):

```
forge test
```

CI (`.github/workflows`) runs the unit tests, a Chromium end-to-end test with several accounts against a throwaway PostgreSQL, restart and backup/restore checks, the contract tests with Slither, and read-only checks against Soneium.

## Docs

- [Architecture](docs/ARCHITECTURE.md)
- [Web product spec](docs/WEB_PRODUCT_SPEC.md)
- [Stack decision](docs/STACK_DECISION.md)
- [On-chain design](docs/ONCHAIN_PROOF_DESIGN.md) and [contract security notes](docs/CONTRACT_SECURITY_REVIEW.md)
- [Deployment](docs/DEPLOYMENT.md)
- [Roadmap](docs/ROADMAP.md)
- [Decision log](docs/DECISIONS.md)
- [Competitors](docs/COMPETITIVE_LANDSCAPE.md)
- [Plan for talking to creators](docs/CREATOR_VALIDATION.md)
- [Demo notes](docs/DEMO_WALKTHROUGH.md), [demo scenario](docs/DEMO_SCENARIO.md), [evidence](docs/DEMO_AND_EVIDENCE.md)
- [Sony incubation application](docs/SONY_APPLICATION_BRIEF.md)

## Soneium

- Mainnet: chain ID 1868, RPC `https://rpc.soneium.org/`, explorer `https://soneium.blockscout.com/`
- Minato testnet: chain ID 1946, optional
- Gas is paid in ETH. FANOVA doesn't need its own token.

## License

MIT, see [LICENSE](LICENSE).
