# Roadmap

Checked boxes mean the thing exists and CI or a Mainnet transaction shows it. Everything marked CI ran against a throwaway database or a fixture, not production.

## 1. Local prototype (`apps/web`) — done

- [x] Plain-JS browser app with the domain rules: story with permitted-use rules, fan submission tied to a source and permission version, creator approve/reject, stale permission versions rejected.
- [x] Unit tests for the domain rules (authorization, stale versions, double review) and a Playwright Chromium end-to-end test in CI.
- [x] Clearly labelled as local; the prototype writes nothing on-chain unless the user connects a wallet.

## 2. On-chain provenance — mostly done

- [x] Decided on a small custom contract instead of EAS only, because EAS can't enforce that the reviewer is the creator or that there's one final decision (ADR-012 in [DECISIONS.md](DECISIONS.md)).
- [x] `FanovaProvenance`: creator-bound story IDs, permission acknowledgement bound to a hash, stale-version checks, duplicate-ID checks. 20 Foundry tests, Slither in CI with zero results. No third-party imports, no external calls, no owner, no upgrade path. See [CONTRACT_SECURITY_REVIEW.md](CONTRACT_SECURITY_REVIEW.md).
- [x] Deployed on Soneium Mainnet: `0x3A302Cbb8570a76E8e7E1Dc15A763552A3c40880`. Blockscout shows a partial source match (metadata hash differs, executable bytecode is the same).
- [x] Wallet controls in the browser for the three writes; the app checks chain ID, waits for receipts, checks for the expected event, and stores each tx hash before waiting.
- [x] One real sequence on Mainnet (story, contribution, decision) and a read-only verifier that recomputes hashes and checks storage, receipts and events. It returned `VERIFIED`. See [DEMO_AND_EVIDENCE.md](DEMO_AND_EVIDENCE.md).
- [x] Bounded event-history scan (1,000-block ranges, the public RPC rejects bigger ones). Ran against Mainnet in CI.
- [ ] Re-run the browser verifier on the original exported bundle with the new event scan and record the result.
- [ ] Look for a deployed Soneium IP Registry / ERC-8432 contract. The official contract list doesn't show one. EAS-compare notes are in [ONCHAIN_PROOF_DESIGN.md](ONCHAIN_PROOF_DESIGN.md).
- [ ] Fresh gas and L1 data fee estimate before any further Mainnet writes.

## 3. Multi-user platform (`apps/platform`) — built, not deployed

Done and covered by CI (multi-account Chromium end-to-end against a throwaway PostgreSQL):

- [x] Accounts with email/password (Better Auth), email verification and password reset, roles assigned only on the server.
- [x] Creator access requests with admin review. First admin is created by hand, see [ADMIN_BOOTSTRAP.md](ADMIN_BOOTSTRAP.md).
- [x] Works with append-only versions, permitted-use rules, SHA-256 hashes; publishing a new version marks pending contributions as stale.
- [x] Contributions tied to a version, permission acknowledgement, review queue, feedback, optional public pages.
- [x] Public creator profiles with privacy settings; Discover search and filters by permitted use.
- [x] Wallet linking and unlinking by signed message (Soneium Mainnet only), authenticated provenance flows.
- [x] Public proof pages at `/proof/[id]`, shown only for published works and approved, public contributions.
- [x] Persistence checks: app restart, database container restart, logical backup and restore.
- [x] Schema migrations in the repo, CI fails on uncommitted schema changes, npm audit blocks high/critical.
- [x] Docker packaging (standalone Next.js runtime plus a separate migration image) and a strict production config check.

Open:

- [ ] Pick hosting, backups and a sender domain; send real verification and reset emails.
- [ ] Deploy and run the whole journey from a clean browser with a second account.
- [ ] Check real anchors written through the deployed app.
- [ ] Independent review of the security-sensitive parts (auth, wallet linking, proof visibility).
- [ ] Production backup schedule, retention, encryption, restore drills.
- [ ] Genre/category filters in Discover (not started, not needed for the pilot).

## 4. Pilot — not started

- [ ] Talk to 5–10 independent creators about how they handle fan work today. Plan in [CREATOR_VALIDATION.md](CREATOR_VALIDATION.md).
- [ ] One creator who agrees in writing to a small pilot with material they own.
- [ ] Run it, write down what happened including failures.
- [ ] Hands-on comparison with at least two existing tools.

The fictional demo story in [DEMO_SCENARIO.md](DEMO_SCENARIO.md) is for demos only. It doesn't count as a pilot.

## 5. Application and demo

- [x] Sony application notes and question mapping: [SONY_APPLICATION_BRIEF.md](SONY_APPLICATION_BRIEF.md), [APPLICATION_EVIDENCE_MAP.md](APPLICATION_EVIDENCE_MAP.md).
- [x] Demo notes: [DEMO_WALKTHROUGH.md](DEMO_WALKTHROUGH.md).
- [ ] Record the demo against a deployed instance, not localhost. Not recorded yet.
- [ ] Replace the placeholder "Story title" content with original material.
- [ ] Re-check all addresses, links and status claims before sending anything.

## Not planned

Tradable token, royalty marketplace, AI generation, DAO, multi-chain. Adding any of these needs an entry in [DECISIONS.md](DECISIONS.md) first.

## Known limits

- The demo accounts and "Demo Creator" / "Demo Fan" labels in the old prototype are fake. A wallet address is the only real attribution on-chain.
- Verification uses one public RPC. It doesn't prove the RPC is complete, and reorgs aren't handled.
- Dependency note: in December 2026 an audit flagged `ws@8.21.0` (via ethers) in the browser-test package; overridden to `ws@8.23.1` in both packages, audit is clean.
