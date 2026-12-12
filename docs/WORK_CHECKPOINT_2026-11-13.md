# Notes: provenance hardening (Nov 2026)

Dev notes from the work on public proof pages (PR #40) and safe wallet unlink (PR #39), both merged to `main` on 2026-11-22. Not a status file; the current state is in [WORK_CHECKPOINT_2026-11-23.md](WORK_CHECKPOINT_2026-11-23.md). Commit hashes and CI run numbers are left out on purpose: `git log` has them.

The two PRs interact, and most of the time went into bugs that only show up when you put them together. A short list for anyone touching this code.

## Bugs found and fixed

**1. Historical proofs broke when a wallet was unlinked.**
Public pages derived the expected signer from the *current* `linked_wallet` row. Unlinking or replacing a wallet then made an already verified anchor fail, although the chain data hadn't changed. The decision-submit route had the same problem: a valid transaction could be rejected if the creator replaced their wallet between sending and verification.
Fix: the signer is saved with the intent when it's created, and every later check uses that stored signer plus the on-chain sender. A currently linked wallet is only required to *start* a new action. The signer is never taken from the request.

**2. Intent recovery after unlink.**
Contribution and decision intent routes checked the current wallet before looking up an existing idempotency key, so the same user couldn't get their intent back after unlinking. Now the current wallet is checked only on the path that creates a new intent.

**3. `LIMIT 1` without ordering.**
The decision-intent route picked an arbitrary anchor, so a failed retry could win over the verified one. Now it fetches at most two verified candidates and `selectUniqueVerifiedAnchor` refuses zero or several. Contribution intents use the same rule. A failed retry next to one verified anchor no longer returns 409 (the E2E test caught this one).

**4. Hash format mismatch.**
SHA-256 digests are stored as 64 hex chars without `0x`; the on-chain snapshots have `0x`. The proof check compared the strings literally, so correct anchors failed. It now strips the optional prefix, lowercases, and requires exactly 32-byte hex.

**5. Contribution intents didn't check the whole source proof.**
They checked some fields of the Story anchor but not the entity ID and the exact hashes. They now run the Story anchor through the same strict check (`isPublicAnchorVerified`) that the public pages use.

**6. Challenge cap per session instead of per account.**
Unlink challenges were capped at five per session, so opening more sessions avoided the limit. Now it's five per account, with an advisory lock on user + chain to serialize concurrent issuance.

## Rules that came out of it

- `MAINNET · VERIFIED` is shown only if the persisted row and the snapshot agree on chain ID, contract, tx, block, event, signer, entity ID and hashes. Anything missing or inconsistent shows as not anchored.
- Public proof is pinned to the canonical contract from config. A missing or different address fails closed.
- The E2E fixture (`apps/platform/scripts/bootstrap-e2e-provenance.mjs`) writes fake rows with fake tx hashes. It refuses to run outside GitHub Actions or against anything but the local CI database, and makes no RPC calls.

## Still not covered

- No test against real persisted Mainnet anchors; the fixture is synthetic.
- No route-level regression test for the unlink/replay scenario beyond the E2E.
- No outside review.
