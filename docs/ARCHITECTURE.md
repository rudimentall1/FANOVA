# FANOVA Architecture

**Status (2026-12-07):** the multi-user Next.js platform, PostgreSQL/Drizzle persistence, Better Auth accounts, creator/contributor workflows, wallet linking/unlinking, and public proof-detail pages are implemented locally and pass isolated CI. Provider-neutral Docker packaging is implemented in PR #59 and full CI #597 passed; no production host/provider or production database is selected. Production email delivery, external object storage, production-persisted anchors, clean-browser deployment verification, and independent security review remain open. The provenance contract is deployed on Soneium Mainnet at `0x3A302Cbb8570a76E8e7E1Dc15A763552A3c40880`. The wallet path has completed one user-approved Story registration, Contribution registration, and Creator decision sequence on Mainnet. FANOVA's read-only evidence-bundle verifier returned `VERIFIED` for the recorded export. This is a project-verifier result, not a third-party audit or certification. Transaction details are recorded in `docs/DEMO_AND_EVIDENCE.md`.

## Current system shape

```text
Creator / Fan Browser
  public Discover + work + proof pages
  authenticated creator/contributor workspaces
        |
        v
Next.js App Router — apps/platform
  Better Auth sessions + server authorization
  Zod validation + domain transitions
        |
        +----> PostgreSQL / Drizzle
        |        accounts, roles, profiles, works,
        |        versions, contributions, decisions,
        |        provenance intents and audit records
        |
        +----> Resend HTTP adapter (production configuration required)
        |
        +----> Browser wallet / SIWE linking
                    |
                    v
             Soneium Mainnet adapter
             (user-initiated writes only)
                    |
                    v
             Minimal provenance contract
                    |
                    v
             Mainnet explorer / transaction evidence
```

`apps/web` remains a separate dependency-light browser/ABI/evidence-verifier harness and E2E driver. It is not the production multi-user web app.

## Current implementation (LOCAL)

- Next.js App Router, React, and TypeScript in `apps/platform/`.
- Better Auth email/password accounts, verification, password recovery, sessions, and server-side role/ownership authorization.
- PostgreSQL through Drizzle ORM and checked-in SQL migrations.
- Public Discover/work/creator/proof pages plus authenticated Creator Studio and contributor dashboards.
- SIWE wallet linking/unlinking is separate from application-account identity; onchain writes remain user-initiated through the browser wallet.
- Resend HTTP adapter is implemented but requires a real sending-only key and verified sender domain; CI does not send email.
- The provider-neutral Docker build/Compose path in PR #59 passed full CI #597. PR #61 adds a strict startup configuration preflight before the standalone server; PR CI #611 and final docs-synchronized CI #612 passed, followed by post-merge Main CI #613 and Soneium read-only check #65. PR #64 additionally hardens startup preflight by rejecting weak/placeholder decoded PostgreSQL passwords and non-canonical contract addresses; full workflow CI #624 passed on implementation head with 13 Node preflight tests, 14 Vitest files, TypeScript, production build, zero npm advisories, and all container/E2E checks. Final PR #64 full workflow CI #626 passed on exact head `2fdb57183c8b92d1516dd40c42d0e4728514eb10`, including 14 Node preflight tests, 14 Vitest files, TypeScript, production build, zero npm advisories, strict preflight rejection, explicit CI fixture startup, multi-account browser E2E, app/PostgreSQL restart, and logical backup/restore. These remain CI/read-only evidence. No production provider or deployment is selected.
- No external object-storage provider is configured. Do not treat container-local files or writable layers as durable media storage.
- Story bodies and contribution text are stored offchain in PostgreSQL. Personal data and full content are not written to the provenance contract.

## Domain entities
- `Story`: stable ID, creator identity/address, source version, content reference/hash, permission text/version, status.
- `Contribution`: stable ID, source story/version, contributor identity, content reference/hash, permission acknowledgement, status.
- `ReviewDecision`: contribution ID, authorized reviewer, outcome, timestamp, reason code.
- `ProvenanceRecord`: source hash, contribution hash, relationship, authorized decision, transaction reference.
- `PaymentSplit`: future-only; not in the baseline unless explicitly approved.

## Trust boundaries
- Client-supplied creator identity is untrusted until authenticated.
- In the legacy `apps/web` localStorage prototype, the role switch and `Demo Creator` / `Demo Fan` labels are simulated identities, not authentication. The current `apps/platform` uses Better Auth accounts and server-side roles, but an account display name is not cryptographically bound to a wallet. In the onchain workflow, the signer address is read from Rabby and the contract records `msg.sender`; use that address, not a display name, as the attributable actor.
- The evidence verifier now scans the contract's story-version, contribution, and decision events from deployment through a fixed verification block and reconciles them with the bundle. The implementation and unit tests pass CI; live Mainnet validation of the new scan remains pending.
- A wallet address does not prove legal ownership of IP.
- A hash proves integrity only when the referenced bytes can be compared; it does not prove authorship or legal rights.
- Offchain storage availability is a product risk.
- Contract events do not replace a license or signed agreement.
- Deployment credentials and private keys must never enter the repository.

## Provenance proof requirements
See [`docs/PROVENANCE_REQUIREMENTS.md`](PROVENANCE_REQUIREMENTS.md) for the exact external claim, minimum evidence, authorization invariants, and deployment gates. [`docs/ONCHAIN_PROOF_DESIGN.md`](ONCHAIN_PROOF_DESIGN.md) compares EAS attestations with a minimal workflow contract. Read-only checks confirmed Soneium EAS/SchemaRegistry bytecode, proxy relationships, reported versions, and explorer source-verification flags; upstream source/build equivalence remains unresolved. EAS alone records attestations and does not enforce FANOVA's creator authorization or one-final-decision invariants. ADR-012 selects a minimal FANOVA workflow contract, not EAS-only attestations. The contract and adversarial/unit tests pass in CI, and Slither reported zero findings in the recorded scan. The contract is MAINNET. The demonstrated Story registration, Contribution registration, and Creator decision are also recorded on MAINNET; the offchain Story and Contribution content remains in the browser/exported bundle. FANOVA's read-only evidence verifier returned `VERIFIED` for that bundle. The deployment panel checks only chain ID and code presence. The evidence verifier checks exported hash inputs against contract storage and referenced receipts; it does not prove source equivalence, legal ownership, copyright clearance, or enforceable consent.

## Contract design gate
The local workflow and external proof requirement are defined, and ADR-012 authorizes the current implementation. The contract is already deployed at the address above; do not redeploy or spend funds without explicit approval. Further contract changes must address a documented test or review finding. Keep the contract minimal and avoid storing full content, personal information, or broad mutable permissions. The UI must not describe local approvals as onchain-authorized.

## Mainnet deployment gate
Mainnet is the target, but deployment is not automatic. Before requesting approval:
1. Complete and test the local end-to-end workflow.
2. Define the exact claim the contract proves and the minimum data/events needed.
3. Run contract tests, static checks, and dependency review; document gaps.
4. Confirm deployment account, network, estimated gas, verification, and upgrade limitations.
5. Prepare a deployment manifest and commands without exposing credentials.
6. Obtain explicit user approval before any real transaction.

## Security checks
- Validate input length, content type, permission version, and source ID.
- Bind a story ID to the first registering creator address, so another address cannot front-run and claim that same ID.
- Reject approval by a non-authorized creator.
- Reject contributions without required permission acknowledgement.
- Do not rely on UI-only checks for security-sensitive actions.
- Test replay/duplicate IDs and stale source versions.
- Handle chain mismatch, wallet disconnect, rejected wallet prompt, RPC errors, and failed transactions explicitly.

## Multi-user web architecture and security boundaries (ADR-017)

The original `apps/web` implementation remains a dependency-light browser prototype and evidence harness; its localStorage state and simulated role switch are not production identity or persistence. The primary multi-user application is `apps/platform`, which implements the server-side boundary below:

```text
Public browser pages / authenticated workspaces
                    |
                    v
             Server application
       authentication + session validation
       role / ownership authorization
       input validation + domain transitions
                    |
          +---------+----------+
          |         |          |
          v         v          v
       Database  File store  Soneium adapter
       users     story/media  wallet initiated
       works     contribution writes only
       versions               after user approval
       submissions
       decisions
          |
          v
       Audit events
```

### Required boundaries
- Browser code never connects directly to privileged database credentials or receives server secrets.
- Every read/write involving private data is authorized server-side for the authenticated user and target resource.
- Public catalogue queries return only published and public fields.
- Story bodies, contribution content, drafts, email addresses, and profile-private fields remain offchain.
- Authentication provider identity and wallet address are separate. Wallet linking requires a signed, nonce-protected challenge.
- Existing contract calls remain user-initiated through the browser wallet. The backend must not custody keys or submit transactions as users.
- Database migrations and access policies are version-controlled and reproducible.
- The local prototype remains available for isolated domain tests, but localStorage is not production persistence.

### Production hosting selection gate
Before production deployment, compare managed hosting/PostgreSQL with self-managed Docker hosting. The decision must account for current free-tier limits, data retention/pausing, backups, email delivery, storage limits, secret management, region/privacy requirements, migration portability, and operating cost. Do not put a production database on the existing resource-constrained bot/VPS host without a separate capacity and isolation review. No provider, region, paid plan, production database, or host has been selected.

### Migration approach
Do not rewrite the provenance contract or discard the current domain logic. Extract/reuse its domain validation and onchain adapter behind server-backed work/contribution records. Replace the simulated role switch with authenticated roles, then migrate the public pages and workspaces incrementally. Keep the old local demo isolated until the server-backed flow passes the product acceptance criteria.

