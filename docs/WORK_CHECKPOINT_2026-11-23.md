# Status notes (December 2026)

Short snapshot of where things are. The file name is old and kept so existing links don't break. For history use `git log` and the CI runs; the older notes are in [WORK_CHECKPOINT_2026-11-13.md](WORK_CHECKPOINT_2026-11-13.md).

## Where main is

`main` is green: unit tests, the multi-account Chromium end-to-end test, restart and backup/restore checks, contract tests with Slither, and the read-only Soneium checks. The last merged work (PRs #57–#64):

- `ws` bumped to 8.23.1 in both packages after an npm audit hit, plus lockfiles.
- Public proof pages at `/proof/[id]` with visibility rules.
- Docker packaging: standalone Next.js image, separate migration image, compose example.
- A strict production config check that refuses placeholder secrets, short DB passwords (after URL-decoding) and any contract address other than the deployed one. It only checks config shape, not DNS, email or DB connectivity.
- A fictional local demo scenario and the Sony application notes.

PR #64 (config check hardening) passed CI on its code head; the later commits in it were docs only.

## What works, and where

| Area | State |
|---|---|
| Platform features (accounts, roles, works, contributions, profiles, Discover, wallet link/unlink, proof pages) | works locally and in CI |
| Restart persistence, backup/restore | tested in CI against a throwaway PostgreSQL |
| Contract on Soneium Mainnet | deployed, one test sequence, project verifier says `VERIFIED` |
| Hosting, production DB, real email | not set up |
| Real anchors written through the deployed app | not checked, nothing is deployed |
| Security review by someone else | not done |
| Creator interviews and pilot | not started |
| Public demo | not recorded, no demo URL |

CI uses fixture rows and fake transaction hashes for the provenance tests. That covers the logic, not production data.

## What's next

1. Decide on hosting, backups and a sender domain (cost, region, privacy). No paid accounts or DNS changes without the owner's approval.
2. Deploy, send real verification and reset emails, run the whole journey from a clean browser with a second account.
3. Read persisted anchors from the deployed app and check them against the chain. No Mainnet writes unless the owner approves.
4. Talk to creators, find one for a small pilot with original material.
5. Get an outside security review.
6. Fill in the applicant-specific parts of the Sony application (see [SONY_APPLICATION_BRIEF.md](SONY_APPLICATION_BRIEF.md)).

## Links

[Roadmap](ROADMAP.md), [stack decision](STACK_DECISION.md), [deployment](DEPLOYMENT.md), [demo and evidence](DEMO_AND_EVIDENCE.md), [demo scenario](DEMO_SCENARIO.md), [demo walkthrough](DEMO_WALKTHROUGH.md), [admin bootstrap](ADMIN_BOOTSTRAP.md), [issue #21](https://github.com/rudimentall1/FANOVA/issues/21)
