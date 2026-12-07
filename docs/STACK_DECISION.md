# FANOVA application stack decision

**Date:** 2026-10-30  
**Status:** Accepted for local implementation; production hosting provider remains undecided  
**Roadmap:** P1.5 — Multi-user web product foundation

## Decision

Build the multi-user application as a separate TypeScript application under `apps/platform/`. Keep `apps/web/` as a separate dependency-light browser/ABI/evidence-verifier harness and E2E driver; `apps/platform/` is the primary multi-user product application.

| Layer | Selection | Reason |
|---|---|---|
| Web framework | Next.js App Router, TypeScript | Server-rendered public catalogue and work pages alongside authenticated workspaces and server actions/route handlers |
| Database | PostgreSQL | Relational ownership, version, submission, decision, and audit data; portable across local and managed hosting |
| ORM and migrations | Drizzle ORM + versioned SQL migrations | Typed schema with explicit, reviewable SQL and no opaque schema sync |
| Authentication | Better Auth with its PostgreSQL/Drizzle adapter | Maintained email/password, verification, recovery, and session primitives; avoid custom password/session implementation |
| Validation | Zod at server boundaries | Parse and validate untrusted form and API input before domain transitions |
| File storage | Storage adapter interface; local filesystem for development | Keep story/media bytes offchain and avoid binding the application to a cloud vendor before hosting is selected |
| Email | Mailer adapter; development mail sink + optional Resend HTTP driver | Keep local development credential-free while providing a server-side production integration without adding an SDK dependency |
| Tests | Vitest for domain/server logic; Playwright for browser journeys | Verify authorization and real multi-account flows, not just UI rendering |
| Local database | PostgreSQL through Docker Compose | Reproducible development and integration tests |

## Boundaries

- The first implementation runs locally in the repository workflow. No production deployment or external account registration is part of this decision.
- No production provider, region, paid plan, or hosting target is selected. Decide that only after comparing current deployment fit, free-tier limits, backup/retention behavior, email delivery, storage, privacy, and operating cost.
- No secrets, production credentials, private keys, or database dumps enter Git.
- Production secrets remain server-side. Browser bundles must never receive database credentials.
- Every private read and every mutation must authorize the authenticated user and resource ownership on the server. Hiding UI controls is not authorization.
- Wallet identity remains separate from application account identity. Wallet linking requires a signed, nonce-bound challenge.
- The existing Soneium contract and read-only verifier remain unchanged. No Mainnet writes are authorized.
- Existing `apps/web` remains the local workflow reference until parity is demonstrated. Do not delete or silently replace it.

## Alternatives considered

- **Supabase as the application backend:** offers integrated Postgres, Auth, and storage, but introduces provider-specific auth/storage APIs and a production dependency before hosting, retention, and free-tier fit have been verified. Keep it as a future deployment option, not a code-level assumption.
- **Self-managed Express/Fastify plus custom auth:** adds session, recovery, verification, CSRF, and account-security work without improving the product outcome.
- **SQLite:** convenient for a single-process prototype but weaker fit for the intended concurrent multi-user deployment and production migration path.
- **Next.js with a proprietary hosted database/auth SDK:** rejected for now because it couples core domain logic and persistence to a vendor.

## Implementation sequence

1. [x] Add the isolated `apps/platform` application and local PostgreSQL development environment.
2. [x] Add migrations and the account/profile/role schema.
3. [x] Integrate Better Auth with email verification, password recovery, and a development-only mail sink plus optional Resend HTTP adapter.
4. [x] Add server-side authorization helpers and cross-account tests.
5. [x] Implement public work discovery, creator publishing, public creator profiles, and permission filters.
6. [x] Implement contributor submissions, creator review, stale-version lifecycle, audit events, wallet linking/unlinking, and public provenance proof pages.
7. [x] Add the wallet-link challenge flow. External object storage remains unselected because the current MVP stores text content in PostgreSQL and has no durable media-upload requirement.
8. [ ] Select production hosting only after provider comparison; configure production database, verified email sender, backups, retention, and monitoring.

## Consequences and limitations

This is an implementation stack decision, not evidence that authentication, persistence, email, storage, or deployment already work. The production email provider, object-storage provider, hosting platform, region, backups, and operational monitoring remain open. No production service is assumed free or suitable until verified.


## Production auth email adapter — 2026-11-23

- Added an optional Resend HTTP driver for Better Auth verification and password-reset messages. It is selected explicitly with `FANOVA_EMAIL_PROVIDER=resend`; `RESEND_API_KEY` and `FANOVA_EMAIL_FROM` are required.
- This is an implementation adapter, not a final production-provider or paid-plan selection. No Resend account, API key, sender domain, or live message has been configured.
- Production callbacks use Next.js `after()` to avoid delaying authentication responses. Requests have a 10-second timeout, use an idempotency key derived from the message kind/recipient/URL, escape HTML content, and log sanitized failure details only.
- `/api/health` reports whether the email environment is configured, but does not probe the provider or verify the sender domain.
- No durable queue, automatic retry, bounce/complaint processing, or delivery audit exists. A successful API response is not proof that a message reached the recipient's inbox.
- Before production acceptance, verify a sending-only key and sender domain, perform real end-to-end verification and password-reset delivery tests, confirm runtime support for post-response tasks, and review provider privacy/retention. No live email was sent in CI.


## PostgreSQL migration baseline and dependency reproducibility — 2026-11-23

- `apps/platform/drizzle/0000_stale_mesmero.sql` is the initial Drizzle PostgreSQL baseline for the current 14-table schema, its enums, foreign keys and indexes. The matching snapshot and migration journal are checked in.
- CI generates migrations before applying them. If generation changes the `drizzle/` tree without corresponding committed migration files, the job fails. The ephemeral PostgreSQL service then applies the committed migration set before Better Auth schema verification, build, and multi-account E2E.
- `apps/platform/package-lock.json` and `apps/web/package-lock.json` pin the CLI, test, browser, and application dependency graphs. CI uses `npm ci` for both packages; high and critical npm audit findings fail the workflow.
- `drizzle-kit` currently has a deprecated transitive `@esbuild-kit` dependency. A bounded npm override pins all esbuild resolutions to `0.28.2`; this is a development-toolchain workaround until upstream removes the old dependency. It must be revisited on a supported Drizzle Kit release.
- This migration baseline targets a new, empty PostgreSQL database. It is not permission to apply the baseline to an existing database or infer production schema state. Any existing database would require an explicit, reviewed baseline-adoption procedure before migration execution.
- No production database was provisioned, read, or modified by this work.


## Application process-restart persistence evidence — 2026-11-23

- PR #52 added an isolated CI acceptance step: after multi-account browser E2E, the Next.js process is stopped, a fresh process is started against the same disposable PostgreSQL database, and the public works API/page are queried for the published work revision and approved public contribution.
- Full workflow [CI #549](https://github.com/rudimentall1/FANOVA/actions/runs/45131070337) passed with the restart/read-back step.
- Scope is limited to application-process restart with PostgreSQL continuously available. It does not verify PostgreSQL restart, failover, backups/restore, host replacement, production persistence or Mainnet records. Production hosting and persistence gates remain open.


## PostgreSQL service-container restart persistence evidence — 2026-11-23

- PR #54 adds a CI step after the PR #52 application-process restart test. It locates exactly one `postgres:16-alpine` service container, records `StartedAt`, restarts that same container with Docker, checks its health and `pg_isready`, and requires the new `StartedAt` to differ.
- CI then launches a new Next.js process against that PostgreSQL container and repeats the public works API/page read-back for the published Story revision and approved public contribution.
- Full workflow [CI #553](https://github.com/rudimentall1/FANOVA/actions/runs/45132721837) passed; logs show the same container restarted, health/readiness recovered, and the post-restart read-back passed.
- Scope is LOCAL CI evidence on a disposable PostgreSQL service. PR #56 separately verifies a logical backup restored into a new empty CI database and reads the public Story/contribution through a fresh app process. Neither check proves production backup scheduling/retention, encryption, point-in-time recovery, data-volume loss recovery, replica failover, host replacement, production persistence or Mainnet records.


## PostgreSQL logical backup and restore evidence — 2026-11-23

- PR #56 creates a custom-format logical backup from the disposable PostgreSQL 16 CI database, checks that the archive contains the work-version and contribution tables/data, and restores it into a newly created empty database.
- A fresh Next.js process configured against the restored database serves the published Story and approved public contribution through the public works API/page.
- PR acceptance [CI #557](https://github.com/rudimentall1/FANOVA/actions/runs/45134548257) and post-merge Main CI [#558](https://github.com/rudimentall1/FANOVA/actions/runs/45135025070) passed.
- This is LOCAL CI evidence. It does not validate production backup policy, encryption/key custody, retention, point-in-time recovery, volume/host loss, failover, RPO/RTO, production persistence or Mainnet data.


## Browser-test WebSocket dependency security update — 2026-12-07

- The December 7 PR workflow failed its browser-test dependency audit because the pinned `ethers@6.17.0` lockfile resolved transitive `ws@8.21.0`, which is affected by GitHub-reviewed advisory GHSA-37g9-w4hg-h9qr / CVE-2026-140009.
- Both `apps/web` and `apps/platform` now declare an npm override to `ws@8.23.1`; both lockfiles resolve the `ethers` and `viem` dependency edges, respectively, and the installed `node_modules/ws` package to `8.23.1` with the registry tarball integrity recorded.
- The `apps/web` override covers the browser/ABI test package (`ethers@6.17.0`). The `apps/platform` override covers the production dependency graph (`viem@2.58.4`). The latter is a production dependency remediation, not merely a test-only change.
- Validation passed: PR #57 acceptance [CI #568](https://github.com/rudimentall1/FANOVA/actions/runs/47763141505) and post-merge Main CI [#569](https://github.com/rudimentall1/FANOVA/actions/runs/47763519055) completed successfully. Both dependency graphs reported zero advisories at every severity after `npm ci`; existing ABI/browser tests and the full platform workflow passed.


## Provider-neutral container packaging — 2026-12-07

- PR #59 adds Next.js standalone output, a multi-stage `apps/platform/Dockerfile`, non-root `runner` and `migrate` targets, a production Compose example, a secret-free `.env.production.example`, and `docs/DEPLOYMENT.md`.
- The Compose example keeps PostgreSQL on the private Compose network with a named volume, binds the app only to host loopback for a reverse proxy, and requires explicit production email/auth/database configuration.
- Full PR workflow [CI #597](https://github.com/rudimentall1/FANOVA/actions/runs/47768135802) passed on exact current code head `914a6a953948b0702d9f32d4adfb90063296cb67`: GitHub Actions built both image targets, validated Compose, executed the non-root migration image against disposable PostgreSQL, and smoke-tested standalone runtime health. This is LOCAL CI evidence only; it does not deploy to a host or prove production operations.
- No hosting provider, region, paid plan, DNS record, production database, email credential, or external object-storage provider is selected. Production backup scheduling/retention, encryption, PITR, clean-browser deployment verification, and independent security review remain open.


## Production configuration preflight — 2026-12-07

- PR #61 adds a dependency-free production environment validator and runs it before the standalone Next.js server starts.
- It checks PostgreSQL URL shape/non-loopback host, Better Auth secret length and placeholder markers, HTTPS auth/SIWE origin consistency, SIWE hostname, provenance contract address format, Resend configuration/sender syntax, and port range.
- The CI fixture override is accepted only with an explicit flag and `GITHUB_ACTIONS=true`; production Compose does not set either. Tests verify the strict validator rejects the CI placeholder configuration.
- It does not verify DNS, Resend key validity, sender-domain verification, live email delivery, database connectivity, backups, or legal compliance. The existing health route separately checks DB reachability and email configuration presence.
- Validation: PR #61 full workflow [CI #611](https://github.com/rudimentall1/FANOVA/actions/runs/47770820271) and final docs-synchronized PR CI [#612](https://github.com/rudimentall1/FANOVA/actions/runs/47779333655) passed, including 10 Node tests, strict placeholder rejection, explicit CI fixture mode, and the full platform workflow. Post-merge Main CI [#613](https://github.com/rudimentall1/FANOVA/actions/runs/47780141425) and Soneium read-only check [#65](https://github.com/rudimentall1/FANOVA/actions/runs/47780141381) also passed. PR #64 regression tests and implementation passed full workflow [CI #624](https://github.com/rudimentall1/FANOVA/actions/runs/47782099682) on code head `851d96982257808a7cbca1a489150dfa1e0b6448`: 13 Node preflight tests, 14 Vitest files, TypeScript, production build, zero npm advisories, strict container rejection, explicit CI fixture mode, and full platform E2E. Final PR #64 full workflow [CI #626](https://github.com/rudimentall1/FANOVA/actions/runs/47783716184) passed on exact head `2fdb57183c8b92d1516dd40c42d0e4728514eb10`: 14 Node preflight tests, 14 Vitest files, TypeScript, production build, zero npm advisories, strict preflight rejection, explicit GitHub Actions fixture startup, multi-account browser E2E, app/PostgreSQL restart, and logical backup/restore. This is a startup misconfiguration guard, not a production deployment or independent security audit.
