# FANOVA Architecture Decision Record

This file is the append-only record of material project decisions. New decisions must include date, context, decision, alternatives, consequences, and approval status.

## ADR-001 — Product focus and scope lock
- **Date:** 2026-10-29
- **Status:** Accepted
- **Context:** Approximately one month is available to prepare a credible Sony Onchain Entertainment Incubation Program application and MVP.
- **Decision:** Build one end-to-end creator/fan workflow for permitted fan-created derivative stories: publish source and permissions → submit contribution → creator review → provenance/decision proof.
- **Alternatives rejected:** NFT marketplace, general creator platform, DAO, generic AI content generator, broad fan social network.
- **Consequences:** Narrow scope, faster evidence, less feature breadth. Creator participation and rights permissions are key risks.

## ADR-002 — Soneium Minato first
- **Date:** 2026-10-29
- **Status:** Superseded by ADR-005
- **Context:** The initial plan prioritized low-cost public proof while the local workflow was being built.
- **Original decision:** Develop and demonstrate on Soneium Minato testnet first; mainnet was outside the initial baseline.
- **Original consequences:** Testnet behavior could be inspected without risking real value, but did not establish mainnet readiness.


## ADR-003 — No immediate token deployment
- **Date:** 2026-10-29
- **Status:** Accepted for MVP; application token plan remains an open requirement to verify
- **Context:** A token can be deployed on Soneium, but deployability alone is not product utility. The official application questionnaire must be checked to determine what it asks about token concept/plan.
- **Decision:** Do not deploy or market a tradable token during initial MVP work. Write a token concept only if it answers a concrete creator/fan need and the application requirement. Any deployment requires explicit user approval.
- **Alternatives rejected:** Launch a token just to appear more Web3-native.
- **Consequences:** Avoids unnecessary tokenomics, security, legal, and distribution work while preserving the option to propose a justified token model.

## ADR-004 — Evidence before claims
- **Date:** 2026-10-29
- **Status:** Accepted
- **Decision:** Every capability is labelled `PLANNED`, `LOCAL`, `MAINNET`, or `INDEPENDENTLY VERIFIED`. `TESTNET` is used only when describing optional testing, never as the default target. No fake transaction IDs, user metrics, partnerships, or IP rights claims.
- **Consequences:** Demo and application may contain fewer claims, but each claim is defensible.

## Template for new decisions
### ADR-XXX — Title
- **Date:**
- **Status:** Proposed / Accepted / Rejected
- **Context:**
- **Decision:**
- **Alternatives:**
- **Consequences:**
- **Explicit user approval:** Yes / No / Not required

## ADR-005 — Soneium Mainnet target
- **Date:** 2026-10-29
- **Status:** Accepted; supersedes ADR-002
- **Context:** The user clarified that Soneium Mainnet is already live and should be the actual project target, not a later optional upgrade after a mandatory testnet phase.
- **Decision:** Target Soneium Mainnet (chain ID `1868`). Minato (chain ID `1946`) is optional for isolated risk-reducing checks and is not a required milestone. Mainnet deployment happens only after the local workflow, contract tests, security checks, cost estimation, and explicit user approval.
- **Alternatives rejected:** Treat Minato as mandatory; deploy to mainnet before implementation and security gates pass; multi-chain deployment.
- **Consequences:** Product architecture and public configuration are Mainnet-oriented. Local tests remain mandatory; testnet is optional. No real-value transaction is made without explicit approval.
- **Explicit user approval:** Yes, in project conversation on 2026-10-29.

## ADR-006 — Evaluate shared Soneium IP infrastructure before custom provenance contract
- **Date:** 2026-10-29
- **Status:** Accepted for investigation; no production integration claimed
- **Context:** Soneium's published October 2026 direction describes an IP Registry, IP Graph, IP Execution Layer, and its intention to support ERC-8432. The ERC is still draft-stage; the linked reference implementation is unaudited and explicitly not intended for production. A custom FANOVA registry could duplicate ecosystem infrastructure and weaken interoperability.
- **Decision:** Before implementing a custom provenance contract, inspect official docs and deployed contract/interface availability; do not treat the draft reference implementation as production-ready; determine whether FANOVA can reference existing IP/license records and add only the creator-review workflow/proof that is missing. Build a custom minimal contract only if a specific gap is documented.
- **Alternatives:** Build a bespoke registry immediately; assume ERC-8432 is fully deployed without verification; abandon onchain provenance entirely.
- **Consequences:** Potentially stronger ecosystem fit and less duplicated infrastructure. Integration availability and compatibility remain unverified and must be established before code or claims.
- **Explicit user approval:** Not required for research and architecture assessment; no deployment or spending authorized.


## ADR-007 — Compare EAS attestations with a minimal workflow contract
- **Date:** 2026-10-29
- **Status:** Proposed; not accepted
- **Context:** Soneium's official contract directory lists EAS and SchemaRegistry predeploy addresses, and the EAS catalog lists a Soneium deployment labelled version 1.4.1-beta.1. However, EAS attestations alone do not enforce FANOVA's creator authorization, exact version binding, or single-final-decision invariants. Live runtime bytecode/source correspondence has not yet been independently verified.
- **Proposed decision:** Complete read-only runtime/source verification, then choose between EAS-only attestations (weaker claim: an address attested to a decision) and a minimal FANOVA workflow contract (stronger onchain authorization and finality invariants). Do not deploy both by default. Do not write or deploy a contract until this comparison is resolved and the relevant gates pass.
- **Alternatives:** Treat EAS as if it enforced application rules; deploy an EAS schema or contract immediately; build a broad IP registry; add both EAS and a custom contract without a demonstrated need.
- **Consequences:** Avoids overstating shared infrastructure and makes the security/claim trade-off explicit. P2 remains open.
- **Explicit user approval:** Not required for this research/design comparison; required before any Mainnet transaction or spending.


## ADR-008 — Read-only verification of Soneium EAS deployments
- **Date:** 2026-10-29
- **Status:** Accepted as an evidence finding; not a decision to integrate EAS
- **Context:** The documented EAS and SchemaRegistry addresses had not been checked against live Mainnet RPC.
- **Decision:** A read-only GitHub Actions verifier now checks chain ID, runtime bytecode, EIP-1967 implementation slots, and Blockscout source-verification metadata. Run 4 succeeded on chain ID 1868. Both proxy addresses have 2,059-byte runtime code and distinct implementations; Blockscout marks proxy and implementation source as verified.
- **Evidence:** https://github.com/rudimentall1/FANOVA/actions/runs/40889396396 ; detailed addresses and fingerprints in `docs/ONCHAIN_PROOF_DESIGN.md`.
- **Limitations:** Upstream artifact equivalence, proxy admin/upgrade authority, EAS method behavior, schema semantics, and resolver behavior remain unverified. This finding does not approve integration or deployment.
- **Consequences:** The initial address/runtime existence uncertainty is resolved. P2 remains open pending implementation-level review and functional read-only checks.
- **Explicit user approval:** Not required for read-only inspection; no writes or funds used.

## ADR-009 — Live EAS version and upgrade-control mismatch requires further verification
- **Date:** 2026-10-29
- **Status:** Accepted as an evidence finding; architecture choice remains open
- **Context:** The successful read-only run [40894496102](https://github.com/rudimentall1/FANOVA/actions/runs/40894496102) returned EAS version `1.4.1-beta.3`, SchemaRegistry version `1.3.1-beta.2`, and ProxyAdmin owner `0x6b1bae59d09fccbddb6c6cceb07b7279367c4e3b`. EAS and SchemaRegistry EIP-1967 admin slots both point to Soneium's documented ProxyAdmin predeploy at `0x4200000000000000000000000000000000000018`.
- **Finding:** The EAS repository's current Soneium `solcInputs/ab2e55c92b39ec3be86af0608f634927.json` declares Solidity 0.8.27 and source constructors `Semver(1,3,0)`; Blockscout live implementation metadata reports compiler 0.8.19 and the live view methods return different beta versions. This input is not evidence of exact equivalence to the deployed implementation.
- **Decision:** Do not integrate EAS or rely on its current upstream input as a matching build artifact yet. Continue read-only investigation of the ProxyAdmin implementation/owner control and locate a source/build artifact that matches the deployed implementation metadata and onchain versions. Keep EAS vs minimal FANOVA contract decision open.
- **Consequences:** Existing runtime/address checks are useful but insufficient for a final architecture decision. No transactions, schema registration, or attestations have been submitted.
- **Explicit user approval:** Not required for read-only research; required before any Mainnet write or spending.


## ADR-010 — ProxyAdmin ownership path is observable but owner governance is unknown
- **Date:** 2026-10-29
- **Status:** Accepted as an evidence finding; not a decision to integrate EAS
- **Context:** Read-only CI run [40894755106](https://github.com/rudimentall1/FANOVA/actions/runs/40894755106) inspected the EAS/SchemaRegistry EIP-1967 admin slots and the Soneium ProxyAdmin predeploy.
- **Finding:** Both contracts name `0x4200000000000000000000000000000000000018` as admin. That address is an EIP-1967 proxy whose implementation slot resolves to `0x893c2CEEb71D38514daF67728d3Ff1b213FC4B5F`, with runtime bytecode present and Blockscout source marked verified. Its read-only `owner()` result is `0x6b1bae59d09fccbddb6c6cceb07b7279367c4e3b`; that address has no runtime bytecode at the checked block.
- **Decision:** Record the observed upgrade-control path but do not infer the owner identity, key custody, or governance process from the address alone. Upstream source/build equivalence and schema/resolver behavior remain unresolved, so ADR-007 remains open.
- **Consequences:** The admin path is more transparent than an unknown slot, but it is not enough to assert that upgrades are protected by a multisig or timelock.
- **Explicit user approval:** Not required for read-only research; required before any Mainnet write or spending.


## ADR-011 — Map the Soneium L2 ProxyAdmin owner to its L1 governance multisig
- **Date:** 2026-10-29
- **Status:** Accepted as an evidence finding; does not approve EAS integration
- **Context:** Read-only RPC found L2 ProxyAdmin owner `0x6b1bae59d09fccbddb6c6cceb07b7279367c4e3b`, with no code at that L2 address. The absence of code was initially ambiguous.
- **Finding:** The [official Superchain Registry Soneium config](https://github.com/ethereum-optimism/superchain-registry/blob/main/superchain/configs/mainnet/soneium.toml) lists L1 `ProxyAdminOwner = 0x5a0Aae59D09fccBdDb6C6CcEB07B7279367C3d2A` and marks Soneium as governed by Optimism. The L2 owner value matches the standard OP Stack L1-to-L2 address alias of that address. [L2BEAT's Soneium assessment](https://l2beat.com/layer2s/projects/soneium) identifies the L1 owner as a 2-of-2 multisig and says upgrades have no delay.
- **Decision:** Interpret the L2 no-code address as the expected alias, not evidence of an EOA-controlled key. Record upgrade governance as a multisig-controlled path with no delay per L2BEAT; do not claim the current Safe signer set was independently verified in this audit.
- **Consequences:** Upgrade authority is better characterized. A no-delay upgrade path remains a trust consideration; EAS source/build equivalence and schema/resolver behavior are still unresolved, so ADR-007 remains open.
- **Explicit user approval:** Not required for read-only research; required before any Mainnet write or spending.


## ADR-012 — Use a minimal FANOVA workflow contract, not EAS-only attestations
- **Date:** 2026-10-29
- **Status:** Accepted for local implementation and testing; deployment not authorized
- **Context:** P2 read-only verification confirmed EAS and SchemaRegistry exist on Soneium Mainnet, exposes their versions and registry relationship, and mapped the ProxyAdmin path. However, EAS attestations do not enforce FANOVA-specific creator authorization, exact source/permission version binding, stale-version rejection, or a single final decision. The checked-in EAS `solcInputs` does not match the live implementation compiler/version metadata, so it is not a reliable matching build artifact. No production-ready Soneium IP Registry/ERC-8432 deployment interface has been verified in the project.
- **Decision:** Implement a minimal custom FANOVA workflow contract that records versioned story/permission hashes, contributions bound to the exact current source version, explicit permission acknowledgement, and one creator-only final decision. Do not integrate EAS or create a general-purpose IP/license registry in the MVP. Keep all content offchain. A story version change invalidates pending decisions against older versions. The contract proves address-authorized workflow state, not legal IP ownership or enforceable licensing.
- **Alternatives:** EAS-only attestations (cannot enforce required invariants); EAS plus custom resolver (additional integration and state complexity without a demonstrated benefit); broad custom IP registry (duplicates ecosystem infrastructure); deploy before local tests (rejected).
- **Consequences:** A smaller, directly testable state machine can enforce the MVP's core security claims. New contract code creates audit and upgrade/deployment risk; it must pass local adversarial tests, static/dependency review, and cost estimation before a deployment can even be proposed.
- **Explicit user approval:** Not required for local code/tests within the locked P2 milestone. Explicit approval remains required before any Mainnet transaction, deployment, or spending.


## ADR-013 — Bind initial story IDs to the registering creator
- **Date:** 2026-10-29
- **Status:** Accepted for local implementation
- **Context:** A naive first-writer-wins story ID could be front-run by an observer copying the story ID from a pending registration transaction and registering it under another address.
- **Decision:** Derive the stable story ID as `keccak256(abi.encode(creatorAddress, creatorChosenSalt))` and require the first registration to match the caller-derived ID. Require the same creator and salt for later versions. Add an adversarial test proving another address cannot claim a creator-derived ID.
- **Consequences:** Reduces ID-squatting/front-running risk without adding a signature dependency. It still does not prove legal IP ownership; the caller only controls the address-bound record.
- **Evidence:** [Foundry CI run 40895792292](https://github.com/rudimentall1/FANOVA/actions/runs/40895792292): 13 passed, 0 failed.
- **Explicit user approval:** Not required for local implementation/testing; Mainnet deployment still requires explicit approval.


## ADR-014 — Position FANOVA as a creator-controlled product layer
- **Date:** 2026-10-30
- **Status:** Accepted
- **Context:** The Sony Onchain Entertainment application needs a clear product identity. Describing FANOVA as a general IP infrastructure protocol risks positioning it as a duplicate of Soneium's own IP registry, graph, and licensing direction. The current implementation is a narrow story contribution and creator-decision workflow, not a general IP stack.
- **Decision:** Position FANOVA as a creator-controlled collaborative IP product for story-based communities. FANOVA owns the user workflow: source story and permitted-use rules, contribution submission, creator review, attribution, and evidence presentation. Soneium is the provenance ecosystem. FANOVA does not claim to replace Soneium IP infrastructure or to have integrated a production IP registry/licensing primitive. Future licensing and contributor revenue participation remain roadmap directions, not current functionality.
- **Alternatives:** Claim a new general-purpose IP protocol; position as a fanfiction/social platform; market a revenue-sharing engine before payments exist.
- **Consequences:** Narrower and more defensible product scope. The application can explain the commercial direction without claiming licensing, revenue, or production adoption today.
- **Explicit user approval:** Yes, in project conversation on 2026-10-30.

## ADR-015 — Separate simulated demo identities from onchain wallet attribution
- **Date:** 2026-10-30
- **Status:** Accepted
- **Context:** The browser MVP uses a local Creator/Fan role switch and display labels such as Demo Creator and Demo Fan. Those labels are not authenticated accounts. Separately, the onchain workflow obtains a signer address from Rabby and the contract records the transaction caller. Conflating these two identity layers would overstate attribution.
- **Decision:** Keep the local role switch explicitly labelled as a simulation. Treat the contract-recorded creator/contributor/reviewer addresses as the authoritative identities for onchain actions. Do not claim that a display name is cryptographically bound to a wallet or that the browser MVP has production authentication. Any future name-to-wallet binding requires a separately specified signed profile or authentication design.
- **Alternatives:** Treat local role labels as real user accounts; add server-side authentication and profiles to the current MVP; remove the local workflow.
- **Consequences:** Preserves the working demo while making its identity boundary explicit. Production identity management remains out of scope.
- **Explicit user approval:** Yes, in project conversation on 2026-10-30.

## ADR-016 — Scope of the current evidence-bundle verifier
- **Date:** 2026-10-30
- **Status:** Accepted; event-history scanner implemented locally, live Mainnet validation pending
- **Context:** The verifier recomputes hashes for the source story and contributions included in an exported bundle, reads corresponding contract storage, and checks referenced transaction receipts/events. It does not currently enumerate all contract events from deployment through a fixed verification block. Therefore a bundle can omit an onchain contribution and still pass checks for the records it does contain.
- **Decision:** Describe the original 2026-10-30 result as verification of the included records only. The browser now has a bounded event scanner and comparison logic that checks all discovered story-version, contribution, and decision events from deployment through a fixed block. Do not claim that the new full-history path has been exercised against Mainnet until that live validation is recorded. Do not imply third-party verification.
- **Alternatives:** Continue using VERIFIED without qualification; treat the bundle as complete based only on local export metadata; change the deployed contract.
- **Consequences:** The code now has a defined completeness check without changing the deployed contract. CI covers comparison and chunking behavior; one live Mainnet run remains necessary to validate RPC behavior and the actual exported bundle.
- **Explicit user approval:** Yes, in project conversation on 2026-10-30.

## ADR-017 — Expand FANOVA into a multi-user creator and contributor platform
- **Date:** 2026-10-30
- **Status:** Accepted product direction; core account, creator, work, and contribution workflows implemented; full acceptance gate remains open
- **Context:** The current browser app is a local prototype with simulated Creator/Fan labels and localStorage persistence. That is useful for proving the workflow and contract integration, but it is not a credible user-facing publishing product. The product needs public work discovery, creator and contributor accounts, persistent work records, profiles, and separate workspaces.
- **Decision:** Expand the web product to include real account authentication, server-side persistence, public catalogue and work pages, creator profiles and Creator Studio, contributor profiles and dashboards, contribution review, version lifecycle, and public provenance pages. The exact routes, roles, data model, security requirements, journeys, and acceptance criteria are defined in `docs/WEB_PRODUCT_SPEC.md`.
- **Scope boundary:** Keep the core product narrow: creator-controlled participation in story-based IP and verifiable provenance. Do not add a social network, comments, messaging, payments, royalties, token, NFT marketplace, DAO, AI generation suite, or multi-chain support to this MVP.
- **Architecture constraints:** Keep creative content and personal data offchain. Use maintained authentication rather than custom password/session cryptography. Enforce role and ownership checks on the server and database. Link wallets using signed challenges. Preserve the existing deployed Soneium contract; no contract changes, redeployment, or Mainnet writes are authorized by this decision.
- **Alternatives:** Keep the single-page local demo as the final product; build a broad fan social network; replace the existing provenance contract; add payment/token features before validating the core workflow.
- **Implementation update (2026-10-31):** PRs #15–#18 implemented the account, publishing, creator-access, contribution, review, and versioning workflows. PR #20 added a real-browser multi-account acceptance journey and was merged to `main` as `dc392a2`; CI run [41173158990](https://github.com/rudimentall1/FANOVA/actions/runs/41173158990) passed all 18 steps using an ephemeral PostgreSQL database and separate admin, creator, and contributor accounts. The test covers registration/verification, creator approval, permission-constrained publication, contribution submission/review, opt-in public visibility, stale submissions after a new source version, private contribution access, password recovery, sign-in/out, and role isolation. This is CI evidence, not a production deployment or external pilot.
- **Remaining work:** wallet linking and server-backed provenance integration (tracked in issue #21), public profile editing, richer discovery filters, process-restart durability checks, production email/storage/hosting decisions, and full outsider review.
- **Consequences:** More engineering work is required, including backend, database, authentication, deployment, privacy, and authorization testing. The final demo remains blocked until the full multi-user acceptance criteria pass. The existing local prototype and provenance contract remain reusable foundations.
- **Explicit user approval:** Yes, in project conversation on 2026-10-30. The user explicitly requested the full multi-page site with user/creator accounts, login/password, work pages, and catalogues, and approved proceeding with the product/site specification.


## Implementation update — migration and dependency baseline (2026-11-23)

- **Delivered:** an initial checked-in PostgreSQL/Drizzle schema baseline and snapshot for 14 tables; CI generates migrations, detects uncommitted schema drift, and applies the committed migration chain to an ephemeral PostgreSQL database before browser E2E.
- **Delivered:** lockfiles for both the platform and browser-test packages, with Vitest upgraded past the previously detected critical advisories and esbuild pinned to patched `0.28.2` through a bounded override of the Drizzle Kit toolchain.
- **Validation:** PR #50 workflow [CI #533](https://github.com/rudimentall1/FANOVA/actions/runs/45123680593) passed the full unit/typecheck/migration/build/multi-account browser workflow before the override. The final PR head uses `npm ci` from both committed lockfiles, pins the Better Auth CLI and blocks high/critical audit findings; do not mark complete until the latest head and review pass.
- **Boundary:** these checks exercise only disposable CI PostgreSQL. The migration baseline has not been applied to production, and does not verify any production DB or existing production schema.

## Implementation update — application-process restart persistence (2026-11-23)

- **Delivered:** PR #52 restarts the Next.js application process after the existing multi-account browser journey and verifies the published work revision plus approved public contribution are still readable from a fresh process backed by the same disposable PostgreSQL service.
- **Validation:** full workflow [CI #549](https://github.com/rudimentall1/FANOVA/actions/runs/45131070337) passed on the final PR head.
- **Boundary:** this is LOCAL CI evidence only. The database itself remains running; no production DB, backup/restore, failover or real Mainnet data has been tested. P1.5/P1.6 remain open.

## Implementation update — PostgreSQL service-container restart persistence (2026-11-23)

- **Delivered:** PR #54 restarts the existing disposable PostgreSQL 16 service container after the app-process restart acceptance check, verifies Docker health and `pg_isready`, proves the container's `StartedAt` changed, starts a new Next.js process and confirms the Story revision/public contribution remain readable.
- **Validation:** full workflow [CI #553](https://github.com/rudimentall1/FANOVA/actions/runs/45132721837) passed on the exact PR head. Codex review completed with no findings.
- **Boundary:** same ephemeral container is restarted; no backup/restore, volume-loss, replica failover, production database or Mainnet behavior is established. P1.5/P1.6 remain open.


## Implementation update — PostgreSQL logical backup and restore acceptance (2026-11-23)

- **Delivered:** PR #56 adds a CI-only PostgreSQL custom-format logical backup, archive inspection for the work-version/contribution tables and data, restore into a newly created empty database, and public API/page read-back using a fresh Next.js process connected to the restored database.
- **Validation:** PR acceptance [CI #557](https://github.com/rudimentall1/FANOVA/actions/runs/45134548257) passed on exact PR head `ac3198491ccc4ff5c8cde40f58ee803b6785f8e0`; post-merge Main CI [#558](https://github.com/rudimentall1/FANOVA/actions/runs/45135025070) passed on `12f84df96fbde8b569d7815575253ca88d16b0f0`.
- **Boundary:** LOCAL ephemeral-CI evidence only. No production backup/restore, encryption, retention, point-in-time recovery, data-volume/host-loss recovery, failover, RPO/RTO or Mainnet data has been verified. P1.5/P1.6 remain open.


## Security maintenance — browser-test WebSocket dependency (2026-12-07)

- **Finding:** the pinned browser-test dependency graph resolved `ws@8.21.0` transitively through `ethers@6.17.0`; GitHub-reviewed advisory GHSA-37g9-w4hg-h9qr / CVE-2026-140009 marks ws releases before 8.23.0 as affected.
- **Change:** apply npm overrides and matching lockfile resolutions to `ws@8.23.1` in both `apps/web` (transitive through `ethers@6.17.0`) and `apps/platform` (transitive through `viem@2.58.4`), using the registry tarball integrity.
- **Boundary:** the `apps/web` fix affects the browser/ABI test package; the `apps/platform` fix affects the production dependency graph. No application source or contract behavior changes.
- **Validation:** PR #57 acceptance [CI #568](https://github.com/rudimentall1/FANOVA/actions/runs/47763141505) and post-merge Main CI [#569](https://github.com/rudimentall1/FANOVA/actions/runs/47763519055) passed. Both dependency graphs reported zero advisories at every severity after `npm ci`.


## Public provenance proof detail route — 2026-12-07

- **Implementation:** PR #58 adds `/proof/[id]` and direct links from the public Story/Contribution provenance panels. It reuses the existing `isPublicAnchorVerified` predicate and compares authoritative Story, Contribution, and Creator Decision hashes against the stored verification snapshot.
- **Privacy:** Story proof requires a published parent work; historical versions remain visible while the work remains published. Contribution and decision proof requires a published parent work plus `status=approved` and `isPublic=true`. Pending/private/rejected/non-public contribution records return 404.
- **Evidence:** E2E covers public Story proof, pending/private 404, approved contribution proof, creator-decision proof, and historical Story proof after a newer version is published. Test-first RED run [CI #570](https://github.com/rudimentall1/FANOVA/actions/runs/47763693810) confirmed the route was absent before implementation. Full acceptance workflow [PR CI #586](https://github.com/rudimentall1/FANOVA/actions/runs/47765834047) passed on exact PR head `ac0327b64aba3a514101663a3667365ac3146c42`. It passed the browser proof-page assertions, npm audits, TypeScript, unit/authorization tests, migration/schema checks, production build, app/PostgreSQL restart persistence, and backup/restore.
- **Boundary:** LOCAL/CI feature only. No Mainnet writes, production database, deployment, or independent audit. P1.5/P1.6 remain open.

## ADR-018 — Provider-neutral Docker packaging (2026-12-07)

- **Context:** the multi-user platform passes isolated CI but has no provider-selected production deployment. A deployment artifact should be portable without silently choosing a paid host or creating infrastructure.
- **Decision:** add Next.js standalone output, a multi-stage Dockerfile with separate runtime and migration targets, non-root application and migration containers, a Compose example with private PostgreSQL + persistent named volume, a secret-free production env template, and an operator deployment guide. Bind the application port to host loopback for an external TLS reverse proxy.
- **Alternatives:** select a managed provider and provision paid resources now; put production credentials in a checked-in Compose file; run migrations automatically in the app entrypoint; package Drizzle CLI/dev dependencies in the runtime image. These were rejected to preserve provider neutrality, secret hygiene, explicit migration sequencing, and a smaller runtime image.
- **Validation:** full PR workflow [CI #597](https://github.com/rudimentall1/FANOVA/actions/runs/47768135802) passed on exact current code head `914a6a953948b0702d9f32d4adfb90063296cb67`. It built both image targets, validated Compose interpolation, executed the non-root migration image, and smoke-tested the standalone app against disposable PostgreSQL; the existing browser, restart, and backup/restore tests also passed. This is LOCAL CI evidence, not production deployment.
- **Consequences:** hosting provider, region, external object storage, production backups/retention/encryption/PITR, verified email sender, monitoring, and live deployment remain open. No server, paid service, DNS record, or production DB is created by this decision.


## ADR-019 — Strict production startup configuration preflight (2026-12-07)

- **Context:** Docker Compose required environment values to be non-empty, but a syntactically malformed URL, mismatched SIWE origin, placeholder secret, or example sender could still allow a container to start and remain unhealthy.
- **Decision:** add a dependency-free validator and run it before the standalone Next.js server starts. Validate PostgreSQL URL shape and non-loopback host, Better Auth secret length/placeholder markers, HTTPS auth/SIWE origin and domain consistency, provenance contract address format, Resend configuration/sender syntax, and port range. Permit CI fixtures only when both an explicit flag and `GITHUB_ACTIONS=true` are present.
- **Alternatives:** rely only on Compose interpolation and the health endpoint; this detects missing values or runtime DB failure but not several configuration mismatches. Do not add a runtime SDK or network call to the preflight.
- **Boundary:** preflight checks syntax/configuration only. It cannot verify DNS, Resend key validity, sender-domain status, actual email delivery, database connectivity, backup/restore, or legal compliance. The health endpoint separately checks DB reachability and email configuration presence.
- **Validation:** PR #61 full workflow [CI #611](https://github.com/rudimentall1/FANOVA/actions/runs/47770820271) passed on implementation head `468567e9564b4ce393682936efe32bc4bc187f7d`; final docs-synchronized PR CI [#612](https://github.com/rudimentall1/FANOVA/actions/runs/47779333655), post-merge Main CI [#613](https://github.com/rudimentall1/FANOVA/actions/runs/47780141425), and Soneium read-only check [#65](https://github.com/rudimentall1/FANOVA/actions/runs/47780141381) also passed. The full workflow included 10 Node preflight tests, strict rejection of CI placeholders, explicit CI-fixture startup, and the existing platform checks. No production host, credentials, DNS, paid resource, Mainnet write, or production database is part of this change.


## ADR-020 — Production preflight database credential and contract binding (2026-12-07)

- **Context:** PR #61's startup validator accepted syntactically valid PostgreSQL URLs with short or placeholder passwords and accepted any valid-format EVM contract address. The deployment example requires a generated 32-byte URL-safe password, and the product is locked to the existing FANOVA Soneium provenance contract.
- **Decision:** decode the URL-encoded PostgreSQL password before validation; in non-CI production mode require at least 32 characters and reject placeholder markers. Require `FANOVA_PROVENANCE_CONTRACT` to equal the canonical deployed FANOVA Soneium contract address, case-insensitively. Keep the existing CI fixture bypass limited to the explicit `--allow-ci-fixtures` option plus `GITHUB_ACTIONS=true`; it does not bypass the canonical contract check.
- **Consequences:** production database passwords must be at least 32 characters after URL decoding; the deployment guide's `openssl rand -hex 32` produces the recommended 64-character value. A future contract migration requires an explicit documented decision and corresponding code/config change. The preflight remains local and does not make network calls.
- **Validation:** regression tests first failed in PR CI #623 exactly on the two weak-password cases and the non-canonical address case (10 tests passed, 3 failed). Implementation is committed in PR #64 and full GREEN workflow [CI #624](https://github.com/rudimentall1/FANOVA/actions/runs/47782099682) passed on code head `851d96982257808a7cbca1a489150dfa1e0b6448`: 13 Node preflight tests, 14 Vitest files, TypeScript, production build, zero npm advisories, strict container rejection, explicit CI fixture startup, and platform E2E. PR #64 adds a positive boundary test for a 32-character URL-decoded PostgreSQL password. Final PR #64 full workflow [CI #626](https://github.com/rudimentall1/FANOVA/actions/runs/47783716184) passed on exact head `2fdb57183c8b92d1516dd40c42d0e4728514eb10`: 14 Node preflight tests, 14 Vitest files, TypeScript, production build, zero npm advisories, strict preflight rejection, explicit CI fixture startup, multi-account browser E2E, app/PostgreSQL restart, and logical backup/restore. No production credentials, host, database, DNS, paid resource, or Mainnet transaction is part of this change.
