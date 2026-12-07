# FANOVA deployment packaging

**Status:** provider-neutral container packaging implemented; no production host/provider selected or deployed.

This guide describes the portable Docker path for `apps/platform`. It does not provision infrastructure, create a production database, verify a sender domain, or authorize a Mainnet transaction.

## Container layout

- `Dockerfile` has three useful targets:
  - `runner`: Next.js standalone server, production-traced dependencies only, non-root runtime user, strict configuration preflight before server startup, and an HTTP readiness healthcheck.
  - `migrate`: one-shot Drizzle migration runner with the CLI installed, executed as the base image's non-root `node` user. It is separate from the runtime image.
  - `builder` / `deps`: internal build stages.
- `docker-compose.production.yml` defines PostgreSQL, a one-shot migration service (profile `migrate`), and the application.
- PostgreSQL is not published to the host. A named volume persists its data.
- The app port is bound to host loopback (`127.0.0.1`) so a host reverse proxy can terminate HTTPS. TLS is not terminated by the FANOVA container.
- The runtime image runs as a non-root user.
- `apps/platform/docker-compose.yml` remains the local development database configuration; it is not the production Compose file.

## Required configuration

Copy `.env.production.example` to `.env.production`. The latter is ignored by Git and must never be committed.

Generate independent secrets. The database password is embedded in `DATABASE_URL`, so use URL-safe hexadecimal:

```sh
openssl rand -hex 32
openssl rand -base64 48
```

Set the generated values in `POSTGRES_PASSWORD` and `BETTER_AUTH_SECRET`, then configure:

- `BETTER_AUTH_URL`: the public HTTPS origin, without credentials.
- `FANOVA_SIWE_DOMAIN` and `FANOVA_SIWE_URI`: the public host and HTTPS origin used by wallet signatures.
- `FANOVA_EMAIL_PROVIDER=resend`, `RESEND_API_KEY`, and `FANOVA_EMAIL_FROM`: a sending-only Resend key and sender address on a verified domain.
- `FANOVA_PROVENANCE_CONTRACT`: the deployed Soneium contract address. The example uses the existing FANOVA contract.
- `PORT`: optional host loopback port; the container listens on 3000.

The example values are placeholders. A placeholder key or example sender domain is not a working production configuration.

Before the server starts, the runtime runs `scripts/production-preflight.mjs`. It rejects missing or malformed production values, loopback database URLs, reserved example hosts, PostgreSQL passwords shorter than 32 decoded characters or containing placeholder markers, placeholder application secrets/keys, mismatched SIWE/auth origins, and any provenance contract address other than the canonical deployed FANOVA Soneium contract. The CI-only fixture override requires both the explicit `--allow-ci-fixtures` flag and `GITHUB_ACTIONS=true`; the production Compose file does not set either value. Do not set `GITHUB_ACTIONS` in a production environment.

The preflight is syntactic/configuration validation only. It does not verify DNS, Resend key validity, sender-domain verification, email delivery, database connectivity, backups, or legal compliance. The app health endpoint separately checks database connectivity and presence of email configuration.

## Build and start

Run from `apps/platform/`:

```sh
cp .env.production.example .env.production
docker compose --env-file .env.production -f docker-compose.production.yml config --quiet
docker compose --env-file .env.production -f docker-compose.production.yml up -d db
docker compose --env-file .env.production -f docker-compose.production.yml --profile migrate run --rm migrate
docker compose --env-file .env.production -f docker-compose.production.yml up -d --build app
docker compose --env-file .env.production -f docker-compose.production.yml ps
```

The migration command is explicit and must complete successfully before starting the application. Re-run it for each release that contains new committed Drizzle migrations. Do not start the app against an unmigrated database. To validate environment syntax without starting the web server, run `docker compose --env-file .env.production -f docker-compose.production.yml run --rm app node scripts/production-preflight.mjs`.

A reverse proxy on the same host should forward HTTPS traffic to `127.0.0.1:3000` (or the configured `PORT`). Configure TLS, request limits, logs, and firewall rules at that proxy/host layer.

## Health and email

`GET /api/health` checks PostgreSQL with `select 1` and checks whether the production email environment is configured. It returns 503 if the database is unavailable or the email configuration is incomplete.

The health route does **not** call Resend, verify the sender domain, send a message, or prove inbox delivery. Before production acceptance, perform real email-verification and password-reset journeys using the verified domain. No live email is sent by CI.

## Manual backup and restore

A custom-format backup can be created with:

```sh
docker compose --env-file .env.production -f docker-compose.production.yml exec -T db pg_dump -U fanova -d fanova -Fc > fanova-backup.dump
```

A restore should be tested against a separate, empty database before replacing production data:

```sh
docker compose --env-file .env.production -f docker-compose.production.yml exec db createdb -U fanova fanova_restore
cat fanova-backup.dump | docker compose --env-file .env.production -f docker-compose.production.yml exec -T db pg_restore -U fanova --no-owner --no-acl --exit-on-error -d fanova_restore
```

These are manual commands, not a backup service. The repository does not yet configure scheduled backups, off-host retention, encryption/key custody, point-in-time recovery, automated restore drills, RPO/RTO, or host-loss recovery. Do not treat the CI backup/restore test as proof of production disaster recovery.

## Current limitations and deployment gate

- No hosting provider, region, production server, production database, DNS record, or paid resource is selected or created.
- No production credentials or sender domain are configured.
- The application has no configured external object-storage provider. Do not assume container-local files or the writable layer are durable media storage.
- PR #59 full workflow [CI #597](https://github.com/rudimentall1/FANOVA/actions/runs/47768135802) built both image targets, validated Compose interpolation, executed the non-root migration image, and smoke-tested the standalone app against disposable PostgreSQL; the existing multi-account browser E2E, app/PostgreSQL restart, and logical backup/restore also passed.
- PR #61 full workflow [CI #611](https://github.com/rudimentall1/FANOVA/actions/runs/47770820271) passed the strict preflight rejection, explicit GitHub Actions fixture startup, and all existing platform checks. Final docs-synchronized PR CI [#612](https://github.com/rudimentall1/FANOVA/actions/runs/47779333655), post-merge Main CI [#613](https://github.com/rudimentall1/FANOVA/actions/runs/47780141425), and Soneium read-only check [#65](https://github.com/rudimentall1/FANOVA/actions/runs/47780141381) passed. PR #64 full workflow [CI #624](https://github.com/rudimentall1/FANOVA/actions/runs/47782099682) passed on implementation head `851d96982257808a7cbca1a489150dfa1e0b6448`, including 13 Node preflight tests, 14 Vitest files, TypeScript, production build, zero npm advisories, strict placeholder rejection, explicit CI fixture startup, and all platform restart/backup E2E checks. Final PR #64 full workflow [CI #626](https://github.com/rudimentall1/FANOVA/actions/runs/47783716184) passed on exact head `2fdb57183c8b92d1516dd40c42d0e4728514eb10`: 14 Node preflight tests, 14 Vitest files, TypeScript, production build, zero npm advisories, strict preflight rejection, explicit GitHub Actions fixture startup, multi-account browser E2E, app/PostgreSQL restart, and logical backup/restore. All container/preflight checks are LOCAL CI evidence; Soneium checks are read-only and do not establish production deployment.
- Production acceptance still requires provider/region selection, secrets and verified email setup, external HTTPS/reverse proxy, persistence and backup policy, a clean-browser user journey, read-only verification of production-persisted anchors, and independent security review.
- No Mainnet write or production database write is part of this deployment packaging work.
