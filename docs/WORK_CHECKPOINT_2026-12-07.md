# FANOVA working checkpoint — 2026-12-07

**Purpose:** handoff after the December 7 platform hardening and Sony-application evidence refresh.

## Verified repository state

- Repository: https://github.com/rudimentall1/FANOVA
- Current `main` SHA: `c7ab78d5151e6b084c6ae59222d87d1b785e101a`.
- Latest main commit: `security: harden production config preflight` (2026-12-07).
- PR #57 (mandatory documentation lifecycle rules) merged.
- PR #58 public provenance proof detail pages merged.
- PR #59 provider-neutral Docker deployment path merged.
- PR #60 Sony application brief/demo evidence docs merged.
- PR #61 production startup configuration preflight merged.
- PR #62 demo and Sony evidence reconciliation merged.
- PR #64 production preflight hardening merged.
- Main CI #631 passed on current main; Soneium read-only CI #67 passed on current main. These are CI/read-only checks, not a production deployment.

## Implemented locally / CI-tested

- Multi-user Next.js platform with Better Auth accounts, server-side role/ownership authorization, PostgreSQL/Drizzle persistence, creator and contributor workflows, wallet linking/unlinking, public profiles, Discover permission filters, and public proof detail pages.
- Provider-neutral Docker packaging: standalone Next.js runtime and separate migration target, non-root migration container, secret-free Compose example, loopback-only app binding. Docker build/runtime smoke checks pass in isolated CI.
- Strict production startup preflight validates HTTPS origins, Better Auth secret, PostgreSQL URL and decoded password length/placeholders, canonical FANOVA Soneium contract address, SIWE origin/domain, Resend configuration, sender format, and port. It is a configuration preflight only; it does not provision infrastructure or verify live DNS, sender-domain status, provider credentials, database reachability, or actual email delivery.
- PostgreSQL app restart, service-container restart, and logical backup/restore have CI coverage. Restore tests use ephemeral CI PostgreSQL and do not establish production disaster recovery.

## Mainnet evidence boundary

- FANOVA provenance contract: `0x3A302Cbb8570a76E8e7E1Dc15A763552A3c40880` on Soneium Mainnet (chain ID 1868).
- One historical user-approved Story registration → Contribution registration → Creator decision sequence exists, using placeholder content. The original project verifier returned `VERIFIED` for the records included in that bundle.
- New event-history scanner is implemented and CI-tested, but live validation against the historical Mainnet bundle remains pending.
- No new Mainnet writes or deployment are authorized by this checkpoint. Do not spend funds or change contract state without explicit approval.
- Project-generated verification is not a third-party audit. Onchain hashes/events do not prove legal ownership, copyright clearance, or enforceable consent.

## Open PR #65 — current-platform demo-scenario E2E

- PR: https://github.com/rudimentall1/FANOVA/pull/65
- Current branch head after assertion correction: `62d36d913a5843ca89e9edf4111d22fdf8a0483e`.
- Adds a browser E2E journey for the original fictional scenario: separate admin, creator, contributor, and reader accounts; creator access request/approval; publication with adaptation-only permission; contributor submission; creator approval with explicit public visibility; contributor dashboard/public work proof; reader access denial.
- The helper now accepts a contribution type while preserving its existing default `fan_art`.
- First CI attempt #634 failed because the test expected `isPublic` in the decision API response, while the route intentionally returns only contribution ID and status. The test was corrected to assert approval in the response and verify public visibility through the public work and contribution routes later in the same journey.
- Latest check: PR CI #635 is running on the corrected head. Do not mark PR #65 green or merge until this check and review complete.
- Scenario data is original fictional LOCAL fixture content. It is not a real creator, license, pilot, user traction, or Mainnet activity. No wallet connection or Mainnet transaction is performed by this scenario.

## Sony application readiness

- The application brief and evidence map are preparation drafts, not a submitted application.
- There is no public demo URL, production deployment/database, verified sender domain/live email delivery, external durable media store, verified real creator pilot, user traction, revenue, or independent security audit established in repository evidence.
- P1.5 remains OPEN: choose and operate production hosting/database, durable object storage, live email, deployed clean-browser journey, operational backup/restore, and outsider review.
- P1.6 remains OPEN: verify real production-persisted Mainnet anchors and complete independent security review.
- Founder-specific application answers remain unknown and must be confirmed by the founder: user count, team, company status/location, funding, backers, runway, experience, compliance, Sony contact, and contact email.
- Current product work should prioritize one honest end-to-end multi-user demonstration, real creator discovery/validation, and submission evidence rather than adding new product scope.
- Do not claim Sony partnership, endorsement, selection, users, revenue, or legal IP rights without evidence.

## Immediate next actions

1. Complete PR #65's corrected browser E2E CI and review; fix only evidence-backed failures.
2. Merge PR #65 only when required checks and review are green.
3. Refresh the demo walkthrough/checkpoint with the exact merged SHA and CI evidence.
4. Prepare a clean, reproducible local demo recording using fictional/original fixture content; label it LOCAL and keep historical Mainnet evidence separate.
5. Obtain founder answers for the application fields that cannot be derived from the repository.
6. Select a no-cost/low-cost production hosting path only after the local demo and deployment requirements are stable. Do not create paid services or deploy without explicit approval.

## Documentation policy

Follow root `AGENTS.md`. The canonical project plan and decisions remain in `docs/ROADMAP.md` and `docs/DECISIONS.md`; do not create duplicate root-level documents. Every significant implementation change must carry its documentation update in the same PR.
