# Sony Onchain Entertainment Incubation Program: application notes

Program page: https://onchain-entertainment.sony.com/en/incubation-program/

Applications are open until the end of December 2026 (no exact date on the page). The page says idea-stage projects can apply if they have a clear user-experience vision and a plan. Soneium support is required. A token plan helps but isn't mandatory, although "a clear token economy strategy" appears in the selection criteria. Selection doesn't guarantee investment.

## What FANOVA is

A tool for creators who want to accept fan-made derivative work under clear rules. The creator publishes a story with permitted-use rules. A fan acknowledges the rules for a specific version and submits a contribution. The creator approves or rejects it. Any of these steps can be anchored on Soneium from the user's own wallet, and each record gets a public proof page.

FANOVA doesn't decide who owns anything. The chain records which wallet sent which hash and what the creator decided. It doesn't prove copyright or grant a licence.

## Why it might fit

- Category: IP/media and creator communities (fan activity, UGC).
- It's on Soneium already: a contract is deployed on Mainnet and was used for a real test sequence.
- The wallet transaction is an explicit step the user approves. The app never holds keys and never sends transactions for anyone.

## What exists

| Thing | State |
|---|---|
| Multi-user web app (`apps/platform`) | Works locally and in CI. Not deployed. |
| Contract on Soneium Mainnet | Deployed, 3 test transactions done with placeholder text |
| Read-only verifier | Works; returned `VERIFIED` on the test bundle (my own tool, no outside check) |
| Contract tests and static analysis | 20 Foundry tests, Slither in CI. No audit. |
| Docker packaging | Builds and boots against a throwaway database in CI |

Addresses, transactions and limits: [DEMO_AND_EVIDENCE.md](DEMO_AND_EVIDENCE.md).

## What doesn't exist

- Public demo URL or production deployment
- Real users, creators or pilot
- Real email delivery (no sender domain configured)
- Third-party security audit
- Token
- Any contact or agreement with Sony

## Weak spots

- Soneium is building its own IP registry (ERC-8432 draft). FANOVA only makes sense as a creator-facing workflow on top of that, and I haven't yet shown that creators want it. See [COMPETITIVE_LANDSCAPE.md](COMPETITIVE_LANDSCAPE.md).
- One developer.
- Text-based fan fiction is not the biggest category Sony lists (anime, games, character IP).
- Business model below is a guess. Nobody has been asked to pay.

## Business model (hypotheses)

1. Paid workspaces for creators and community operators: review workflow, version history, permission management.
2. White-label or API access for IP holders running official fan programs.
3. Tooling for fan campaigns and collaborations.

No pricing or willingness-to-pay data yet.

## Token

None today and the product doesn't need one. If a pilot shows demand, I'd start with non-transferable contribution reputation or roles kept off-chain. A transferable token would need its own case for user value, tokenomics, and legal and security review first. No price or return would be promised.

## 90-day plan

1. Days 0–30: deploy to a public URL, set up real email, talk to 5–10 creators, get one to agree to a small pilot with original material.
2. Days 31–60: run the pilot, fix onboarding and the review flow, measure what happens.
3. Days 61–90: decide, based on what actually happened, whether to widen to more communities, try the IP-holder angle, or change direction.

This assumes I can do hosting and domain setup in the first weeks.

## What I'd want from the program

- Feedback on where onchain records genuinely improve the experience and where they don't.
- Introductions to creators or IP holders for a pilot.
- Help with Soneium integration, including the IP registry if it ships.
- Marketing and business-development help.
- Advice on whether a token makes sense here.

## Before sending

Contact details, team background, legal status, runway and any Sony contact are not in the repository. Fill them in from real facts; don't leave placeholders and don't guess. The form questions and my current answers are in [APPLICATION_EVIDENCE_MAP.md](APPLICATION_EVIDENCE_MAP.md).

Eligibility: the page excludes Mainland China, Hong Kong, Macau and OFAC-sanctioned jurisdictions. Check that your situation is covered before applying.
