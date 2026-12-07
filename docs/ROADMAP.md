# FANOVA Roadmap - 30-Day Delivery

Dates are relative to kickoff. Status changes only after evidence is checked.

## P0 - Baseline and application mapping (Days 1–3)
- [x] Lock creator-controlled collaborative IP product positioning and document current/future capability boundaries in `docs/PRODUCT_MANIFEST.md`.
- [x] Map all 24 official application questions to evidence, answer owner, and status in `docs/APPLICATION_EVIDENCE_MAP.md`; founder-specific answers remain open.
- [ ] Freeze core user story and one original-IP pilot scenario.
- [x] Complete initial desk research on Soneium IP architecture and adjacent product categories in `docs/COMPETITIVE_LANDSCAPE.md`.
- [ ] Hands-on competitor comparison and creator interviews remain outstanding.
- [x] Review the official six-page questionnaire: it asks current token issuance status and IEO plans; it does not require launching a FANOVA token.
- [x] Set Soneium Mainnet as target; Minato is optional, not a required milestone.
**Exit gate:** clear MVP, target user, target network, and evidence requirements.

## P1 - Local vertical slice (Days 4–12)
**Status: COMPLETE for the local vertical slice.** Eleven domain tests, JavaScript syntax checks, and a Playwright Chromium end-to-end workflow pass in GitHub Actions on a clean checkout.
- [x] Establish a dependency-free browser app and domain rules in `apps/web/`.
- [x] Add permission-version linkage to contributions and reject stale permission versions in domain rules.
- [x] Implement creator story publication with explicit permissions.
- [x] Implement fan submission linked to source and permission versions.
- [x] Implement creator approve/reject rules and unauthorized-review rejection in the domain layer.
- [x] Add and pass eleven domain tests, including authorization, stale permission version, and duplicate review.
- [x] Verify the full browser flow and visible failure path with a Playwright Chromium end-to-end test in CI.
- [x] Label the prototype as local and explicitly state that no chain writes occur; verify the full UI flow automatically in a real browser.
**Exit gate:** fresh checkout runs app/tests and a full local demo works.

## P2 - Mainnet provenance path (Days 13–19)
- [x] Define the minimum externally verifiable provenance claim and evidence requirements in `docs/PROVENANCE_REQUIREMENTS.md`.
- [x] Check the official Soneium contract directory and EAS deployment catalog; EAS/SchemaRegistry addresses are documented, but live bytecode/source/runtime behavior is not yet independently verified.
- [x] Compare EAS-only attestations with a minimal workflow contract in docs/ONCHAIN_PROOF_DESIGN.md; EAS alone does not enforce creator authorization or one final decision.
- [x] Read-only verify EAS/SchemaRegistry runtime bytecode, EIP-1967 implementation addresses, and explorer source-verification flags on chain ID 1868. Successful CI run and output are recorded in `docs/ONCHAIN_PROOF_DESIGN.md`.
- [ ] Compare deployed implementation source/compiler settings with the EAS release artifacts. The upstream repository has a `solcInputs` JSON, but it declares Solidity 0.8.27 and Semver(1,3,0), while live explorer metadata reports compiler 0.8.19 and onchain versions are EAS 1.4.1-beta.3 / SchemaRegistry 1.3.1-beta.2. This mismatch is unresolved.
- [x] Read-only verify EIP-1967 implementation/admin/beacon slots and call EAS `version()`, `getSchemaRegistry()`, SchemaRegistry `version()`, and ProxyAdmin `owner()` in successful CI run [40894496102](https://github.com/rudimentall1/FANOVA/actions/runs/40894496102). No schema registration or attestation writes.
- [x] Inspect ProxyAdmin's own EIP-1967 implementation/control path and owner address in successful CI run [40894755106](https://github.com/rudimentall1/FANOVA/actions/runs/40894755106). The L2 owner `0x6b1bae59d09fccbddb6c6cceb07b7279367c4e3b` is the standard address alias of the L1 ProxyAdminOwner `0x5a0Aae59D09fccBdDb6C6CcEB07B7279367C3d2A` in the [official Superchain Registry](https://github.com/ethereum-optimism/superchain-registry/blob/main/superchain/configs/mainnet/soneium.toml). [L2BEAT](https://l2beat.com/layer2s/projects/soneium) reports a 2-of-2 multisig with no upgrade delay; current Safe owners were not independently queried.
- [ ] Check for any suitable deployed Soneium IP Registry/ERC-8432 interface; official contract directory reviewed so far does not list one.
- [x] Record accepted architecture decision ADR-012 after read-only verification and before writing contract code: minimal FANOVA workflow contract; EAS-only rejected because it cannot enforce required state invariants.
- [x] Implement a minimal workflow contract and 20 Foundry tests for creator-bound story IDs, authorization, permission acknowledgement/hash binding, stale versions, duplicate IDs, and edge cases. All 20 passed in [GitHub Actions run 40899723650](https://github.com/rudimentall1/FANOVA/actions/runs/40899723650); current `forge build --sizes` reports 4,329 runtime bytes and 4,357 initcode bytes.
- [x] Add Slither 0.11.4 CI and run 100 detectors; latest successful run [40899723269](https://github.com/rudimentall1/FANOVA/actions/runs/40899723269) reported zero results. This is static-analysis evidence, not an independent audit.
- [x] Review contract dependency surface: no third-party Solidity imports, external calls, value transfers, owner, or upgrade path. Record manual threat model and limitations in `docs/CONTRACT_SECURITY_REVIEW.md`.
- [x] Add a reproducible local deployment-manifest generator and upload the manifest as a CI artifact. Latest contract run [40899723650](https://github.com/rudimentall1/FANOVA/actions/runs/40899723650) reports 4,329 runtime bytes and 4,357 initcode bytes.
- [x] Add a read-only Soneium Mainnet deployment estimate and local Foundry gas report. Run [40900185493](https://github.com/rudimentall1/FANOVA/actions/runs/40900185493) estimated 998,201 deployment gas at 13,000,000 wei/gas, or 0.000012976613 ETH for execution fee at the recorded time. The estimate explicitly excludes a separately measured OP Stack L1 data fee and must be refreshed before deployment.
- [x] Deploy the workflow contract to Soneium Mainnet and record its address/transaction in the repository README. Deployment exists, but source metadata is not an exact full-runtime match.
- [x] Add a read-only browser panel that checks Soneium chain ID and whether bytecode exists at the deployed address; it links to Blockscout and reports RPC failures.
- [ ] Complete independent verification instructions and final security checklist, including a fresh gas and L1 data-fee estimate before further mainnet transactions.
- [x] Implement browser wallet controls for story registration, contribution registration, and creator decision writes. The UI checks Soneium chain ID, handles rejected network/wallet requests, waits for receipts, and checks expected events. User must initiate and approve each wallet transaction. A complete user-approved Mainnet sequence was subsequently executed; see `docs/DEMO_AND_EVIDENCE.md`.
- [x] Add a read-only evidence-bundle verifier that recomputes story/permission/contribution hashes, checks creator-bound story IDs, reads matching contract storage, and verifies referenced transaction receipts/events. Missing registration or local-only decisions are reported as PARTIALLY VERIFIED, not VERIFIED.
- [x] Persist story/contribution identifiers before wallet submission and save each returned transaction hash before waiting for its receipt. Unit tests cover successful confirmation, reverted receipts, and local metadata-save failure.
- [x] Demonstrate one complete real Mainnet story registration, contribution registration, and creator decision flow. Three user-approved transactions succeeded, and the exported bundle was checked by FANOVA's read-only verifier, which returned `VERIFIED`. The exact bundle contains the offchain bytes needed for hash recomputation and must be retained/shared with an evaluator when appropriate. This is not a third-party audit or external certification; see `docs/DEMO_AND_EVIDENCE.md`.
**Mainnet workflow demonstration gate:** MET for the recorded smoke-test bundle: all three Mainnet operations succeeded and the project verifier returned `VERIFIED` after recomputing hashes and checking contract storage/receipts/events for the records included in that bundle. This is not proof that the bundle contains every contribution ever registered for the story. To reproduce the recorded checks, provide the unchanged exported bundle through an appropriate access-controlled channel. This does not close the remaining P2 due-diligence and security-checklist items above, or the original-IP pilot work in P3.

**Post-deployment hardening still open:**
- [x] Implement bounded event enumeration from the deployment block through a fixed verification block and reconcile story-version, contribution, and decision events against the exported bundle. Add unit tests for chunking and missing/extra records; CI passes.
- [x] Run the current bounded event-history scanner against Soneium Mainnet in GitHub Actions and reconcile live `StoryVersionRegistered`, `ContributionRegistered`, and `ContributionDecided` transaction references against the original bundle's recorded refs. Runs [41188393272](https://github.com/rudimentall1/FANOVA/actions/runs/41188393272) and [41188505170](https://github.com/rudimentall1/FANOVA/actions/runs/41188505170) completed successfully through blocks `30151883` and `30151933`: 1 story version, 1 contribution, and 1 decision. The second run exercised automatic RPC failover after the official endpoint rate-limited the first retry.
- [ ] Run the current browser verifier against the unchanged original JSON bundle and record a fresh `HISTORY VERIFIED` result. This remaining gate includes content hashes, contract storage, transaction receipts, and event coverage. The live scan uses a captured latest-block snapshot; finality/reorg handling remains a documented limitation.
- [x] Make historical pending contributions visibly `STALE` in the UI when a newer source version exists; retain their read-only historical display. The multi-user review UI disables review actions for stale records and explains the required resubmission path ([PR #35](https://github.com/rudimentall1/FANOVA/pull/35), merged; CI run [41186040120](https://github.com/rudimentall1/FANOVA/actions/runs/41186040120) passed).
- [ ] Add explicit UI/export tests showing that demo display names are simulated and wallet addresses are the source of truth for onchain attribution.

## P3 - Pilot and differentiation (Days 20–24)
- [x] Prepare an original fictional local demo scenario with permission settings and a repeatable current-platform workflow in `docs/DEMO_SCENARIO.md`. This is demonstration material only; it is not a creator permission or pilot result.
- [ ] Obtain permission for original pilot story/materials.
- [ ] Run a small creator/fan test.
- [ ] Record real observations and feedback; never invent metrics.
- [ ] Revisit differentiation against competitors using evidence.
**Exit gate:** honest pilot result, including negative or inconclusive findings.

## P4 - Application and demo (Days 25–30)
- [x] Draft a truthful multi-user product walkthrough and separate historical Mainnet evidence from local product records in `docs/DEMO_WALKTHROUGH.md` and `docs/DEMO_AND_EVIDENCE.md`.
- [x] Draft a public-safe Sony application preparation brief with official program criteria, evidence labels, business/token hypotheses, and founder-input placeholders in [SONY_APPLICATION_BRIEF.md](SONY_APPLICATION_BRIEF.md).
- [x] Draft a truthful product walkthrough that separates LOCAL journeys from historical MAINNET placeholder-content evidence in [DEMO_WALKTHROUGH.md](DEMO_WALKTHROUGH.md).
- [ ] Prepare answers mapped to every application question.
- [ ] Record a concise demo showing success and meaningful failure.
- [ ] Verify addresses, links, tests, and status claims.
- [ ] Publish architecture, limitations, and reproducible setup.
- [ ] Perform outsider review of application and repository.
**Exit gate:** application is complete, evidence-backed, and internally consistent.

## Deferred / not in MVP
- Tradable FANOVA token deployment.
- Full royalty marketplace.
- AI generation suite.
- DAO/governance.
- Multi-chain support.

Minato may be used for optional pre-deployment testing if it materially reduces risk, but it is not the target milestone. Token or other scope expansion requires a documented decision and explicit approval.

## P1.5 — Multi-user web product foundation (new priority after product expansion)

**Status: core account, creator, contribution, wallet-link/unlink, authenticated provenance, public creator profile, and permission-based Discover workflows are implemented and pass isolated multi-account browser CI. PRs #39, #40, #42, #44, #47, and #48 are merged; PR #47 passed [CI run #504](https://github.com/rudimentall1/FANOVA/actions/runs/45117076740), and the production auth email adapter in PR #48 passed [CI run #517](https://github.com/rudimentall1/FANOVA/actions/runs/45119073095). P1.5 remains OPEN: production hosting/persistence, production email configuration and live delivery verification, clean-browser journey against the deployed service, and independent outsider review are outstanding. Synthetic CI fixtures are not production evidence. Production anchor verification and independent security review remain separate P1.6 gates.**

- [x] Confirm that FANOVA's final product is a multi-user creator/contributor platform, not a single-page local demo.
- [x] Define public pages, account flows, creator workspace, contributor dashboard, roles, core entities, security boundaries, and acceptance criteria in [WEB_PRODUCT_SPEC.md](WEB_PRODUCT_SPEC.md).
- [x] Select a provider-portable local implementation stack in [STACK_DECISION.md](STACK_DECISION.md): Next.js + TypeScript, PostgreSQL, Drizzle migrations, Better Auth, Zod, local development mail sink, and a storage adapter. Production hosting and object-storage provider remain undecided pending a documented cost, retention, backup, privacy, and deployment-fit review. An optional Resend auth-email adapter is implemented, but no provider account, sender-domain verification, credentials, or live delivery have been configured.
- [x] Create the isolated Next.js platform app, local PostgreSQL Compose service, Drizzle account/profile/role schema, Better Auth configuration, and server-side role lookup foundation.
- [x] Validate dependency resolution, TypeScript, authorization unit tests, PostgreSQL migration generation/application, Better Auth schema, and production build in [CI run 41057846264](https://github.com/rudimentall1/FANOVA/actions/runs/41057846264).
- [x] Implement registration, sign-in, email-verification instructions, password-reset request and completion screens, protected dashboard, account overview, and sign-out in [PR #15](https://github.com/rudimentall1/FANOVA/pull/15).
- [x] Implement PostgreSQL-backed work records, append-only draft version snapshots, explicit permitted-use rules, SHA-256 content/permission hashes, creator-gated creation/edit APIs, public Discover catalogue/search, and published work detail in [PR #16](https://github.com/rudimentall1/FANOVA/pull/16).
- [x] Implement creator-access applications, one-pending-request-per-account database constraint, administrator review, and server-side creator role assignment. First admin provisioning is documented in [ADMIN_BOOTSTRAP.md](ADMIN_BOOTSTRAP.md) ([PR #17](https://github.com/rudimentall1/FANOVA/pull/17)).
- [x] Implement version-bound contribution submission, explicit permission acknowledgement, permission-type enforcement, contributor dashboard/detail, creator review queue, approve/reject feedback, and opt-in public contribution pages ([PR #18](https://github.com/rudimentall1/FANOVA/pull/18)).
- [x] Run registration, email verification, login, logout, and password recovery end-to-end against an isolated PostgreSQL database with three independent accounts (admin, creator, contributor); verified in [PR #20](https://github.com/rudimentall1/FANOVA/pull/20), CI run [41173158990](https://github.com/rudimentall1/FANOVA/actions/runs/41173158990).
- [x] Add creator-access request and admin review process; creator role is server-assigned and cannot be self-selected.
- [x] Implement private revisions for published works, explicit publish action, version history, and automatic stale marking for pending contributions when a new source version is published.
- [x] Implement editable public creator profiles, profile privacy controls, public creator pages, and creator identity search in Discover ([PR #44](https://github.com/rudimentall1/FANOVA/pull/44), merged 2026-11-23; CI run [#498](https://github.com/rudimentall1/FANOVA/actions/runs/45116195818) passed). Permission-based Discover filters are delivered in PR #47; genre/category filters remain future scope.
- [x] Integrate wallet linking/unlinking and authenticated provenance intent/public-proof flows with server-backed accounts; covered by isolated synthetic PostgreSQL + browser E2E in [issue #21](https://github.com/rudimentall1/FANOVA/issues/21). Production persisted-anchor verification remains open. No contract changes or Mainnet writes were made.
- [x] Add a dedicated public provenance detail route at `/proof/[id]`, linked from public Story and Contribution pages. Gate Story proof by a published parent work; gate contribution/decision proof by approved + explicitly public contribution status. E2E covers Story, private/pending 404, approved contribution, creator decision, and historical Story proof; full workflow [PR CI #584](https://github.com/rudimentall1/FANOVA/actions/runs/47765352739) passed on exact PR head `088f40a2be94e4b6ce4f7e5b30b300217cab8d6a`. LOCAL/CI evidence only.
- [x] Add cross-account/cross-role browser acceptance coverage for reader publish denial, creator/admin boundary, private contribution ownership, creator review, opt-in public visibility, stale submissions, and password recovery in [PR #20](https://github.com/rudimentall1/FANOVA/pull/20). Persistence checks now cover both a Next.js application-process restart in [PR #52](https://github.com/rudimentall1/FANOVA/pull/52), merged as `fc16e0eb7af972ffa6a7f053d2c7faad09bb41b9` ([CI #549](https://github.com/rudimentall1/FANOVA/actions/runs/45131070337)), and a restart of the same PostgreSQL 16 service container in [PR #54](https://github.com/rudimentall1/FANOVA/pull/54), merged as `7be8a194d9e162a500d5bde895c86644cba390c2` ([CI #553](https://github.com/rudimentall1/FANOVA/actions/runs/45132721837)). Both restart tests re-read the published version and approved public contribution from a fresh app process. PR #56 also creates a PostgreSQL custom-format logical backup, restores it into a new empty database, and verifies the same public records through a fresh app process ([PR CI #557](https://github.com/rudimentall1/FANOVA/actions/runs/45134548257), post-merge Main CI #558). These are LOCAL CI evidence only; production backup scheduling/retention, encryption, point-in-time recovery, data-volume/host-loss recovery, replica failover and broader API fuzzing remain unverified.
- [x] Implement an optional Resend HTTP adapter for production verification and password-reset email, with HTTPS `BETTER_AUTH_URL` and exact-origin validation, payload-specific idempotency, and configuration readiness reported by `/api/health` ([PR #48](https://github.com/rudimentall1/FANOVA/pull/48), merged 2026-11-23; [CI #517](https://github.com/rudimentall1/FANOVA/actions/runs/45119073095) passed). No provider credentials or live messages are configured.
- [x] Add and check in the initial PostgreSQL/Drizzle schema baseline (14 tables) and fail CI when schema generation produces an uncommitted migration; pin platform and browser-test dependency graphs with npm lockfiles ([PR #50](https://github.com/rudimentall1/FANOVA/pull/50), merged as `6c81bcf52711122b4f10938eceff10a944f85c81`; full workflow [CI #543](https://github.com/rudimentall1/FANOVA/actions/runs/45129624903) passed). CI uses `npm ci`, pins the Better Auth CLI, and blocks high/critical npm audit findings. On 2026-12-07, the browser-test audit exposed `ethers@6.17.0` → `ws@8.21.0` against GHSA-37g9-w4hg-h9qr; PR #57 overrides and locks `ws@8.23.1` in both `apps/web` (through ethers) and `apps/platform` (through viem). PR CI #568 and post-merge Main CI #569 passed with zero advisories in both dependency graphs. Production DB state remains unverified.
- [ ] Select and document production hosting, object-storage, backup, retention, and recovery configuration; configure a verified sender domain and confirm live email delivery.
- [ ] Deploy and verify the complete user journey from a clean browser and a second independent account.
- [x] Add permitted-use discovery filters for fan art, translations, adaptations, and commercial use, with page/API parity and E2E coverage proving works that disallow a permission do not match ([PR #47](https://github.com/rudimentall1/FANOVA/pull/47), merged 2026-11-23; CI run [#504](https://github.com/rudimentall1/FANOVA/actions/runs/45117076740) passed). Genre/category filters remain future scope.

- [x] Add provider-neutral production container packaging: Next.js standalone runtime, separate migration target, secret-free Compose example, loopback-only app binding, and CI image/runtime smoke tests. Full workflow [PR CI #597](https://github.com/rudimentall1/FANOVA/actions/runs/47768135802) passed on exact current code head `914a6a953948b0702d9f32d4adfb90063296cb67`, including image builds, non-root migration-container smoke, standalone runtime health, platform E2E, restart persistence, and backup/restore. LOCAL CI only; no production host/provider is selected.
- [x] Add strict production startup configuration preflight with unit tests and a GitHub-Actions-only fixture override ([PR #61](https://github.com/rudimentall1/FANOVA/pull/61), PR CI #611 and docs-synchronized CI #612 passed; post-merge Main CI #613 and Soneium read-only #65 passed. Full workflow included 10 Node tests, strict placeholder rejection, explicit CI fixture startup, and all platform checks). This validates configuration syntax only, not DNS, sender verification, email delivery, or database connectivity.
**Exit gate: NOT MET.** The account/creator/contributor + wallet/provenance + public-profile integration slice passes isolated CI. Remaining P1.5 criteria are production hosting/persistence, verified production email delivery, a clean-browser journey against the deployed service, and outsider review. P1.6 separately requires read-only verification of real persisted Mainnet anchors and independent security review. Do not record the final Sony demo yet.

**Demo policy:** the legacy `apps/web` localStorage prototype and simulated Creator/Fan labels are not evidence of authenticated users. The current `apps/platform` uses real local accounts and server-side roles, but remains undeployed. Do not record or present a final Sony product demo until P1.5 acceptance is met, the current multi-user journey is shown against the deployed service, and all local/Mainnet evidence is labelled accurately. Interim recordings may be used privately for debugging only.

