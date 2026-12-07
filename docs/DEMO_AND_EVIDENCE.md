# Demo and Evidence Protocol

## Current multi-user product status (2026-12-07)

- The original `apps/web` localStorage browser prototype and the current `apps/platform` multi-user product are separate applications. Do not describe the original simulated role-switching labels as authenticated accounts.
- `apps/platform` now implements Better Auth accounts, server-side role/ownership authorization, PostgreSQL/Drizzle persistence, creator/contributor workflows, versioned permissions, wallet linking/unlinking, and per-record public proof detail pages. These are LOCAL product capabilities covered by isolated CI; the platform has not been deployed to production.
- PR #58 added the public proof detail route and visibility gates. Full PR CI #586 passed, including E2E for Story proof, private/pending contribution 404, approved contribution proof, creator-decision proof, and historical Story-version proof.
- PR #59 added provider-neutral Docker packaging. Full PR CI #597 built the non-root runtime and migration targets, ran the migration image, and smoke-tested the standalone app against disposable PostgreSQL. This is LOCAL CI evidence, not production deployment.
- The 2026-10-30 Mainnet transaction sequence below is separate historical evidence and used placeholder content “Story title”. It is not the current local demo journey, a real creator/fan pilot, or production-persisted evidence.
- No new Mainnet write was performed for the multi-user platform or Docker packaging work. No independent third-party security audit has been completed.



## Current multi-user demo fixture — LOCAL

The planned repeatable original-content walkthrough for `apps/platform` is documented in [DEMO_SCENARIO.md](./DEMO_SCENARIO.md). It is designed to use separate authenticated local admin, creator, and contributor accounts, administrator-reviewed creator access, versioned permission acknowledgement, creator approval, and explicit public visibility. The walkthrough has not yet been executed or recorded. The fixture is fictional and local-only; it is not a real creator permission, pilot, user traction, or Mainnet evidence. Do not connect a wallet or send transactions for this scenario.

The legacy `apps/web` role-switch demo instructions are not the current multi-user product walkthrough. Use [DEMO_WALKTHROUGH.md](./DEMO_WALKTHROUGH.md) for recording steps.

## Soneium Mainnet workflow evidence (2026-10-30)

**Capability status:** `MAINNET`. One user-approved Story registration, Contribution registration, and Creator decision sequence was executed on Soneium Mainnet. FANOVA's read-only evidence-bundle verifier returned **`VERIFIED`** for the exported JSON bundle.

This records the result of the project's own repeatable verifier. It is not a third-party audit, independent security review, legal opinion, or external certification.

### Network and contract

| Item | Value |
|---|---|
| Network | Soneium Mainnet |
| Chain ID | `1868` |
| Contract | `FanovaProvenance` |
| Contract address | `0x3A302Cbb8570a76E8e7E1Dc15A763552A3c40880` |
| Explorer | [Contract on Blockscout](https://soneium.blockscout.com/address/0x3A302Cbb8570a76E8e7E1Dc15A763552A3c40880) |

### Confirmed transactions

| Step | Method | Block | Result | Transaction |
|---|---|---:|---|---|
| Story registration | `registerStoryVersion` | `30105304` | Success | [`0xeabf1bbe…f2f07f55`](https://soneium.blockscout.com/tx/0xeabf1bbeffee5405c4e8b81586dde14f9bea2154fa798d5d76ce5ab8f2f07f55) |
| Contribution registration | `registerContribution` | `30105412` | Success | [`0x46d61b5e…84a1d4df`](https://soneium.blockscout.com/tx/0x46d61b5e9cb33bb961ee12623760d59e4f237b0b33389be51fa8bd1b84a1d4df) |
| Creator decision | `decideContribution` | `30105502` | Success | [`0xf3b026b9…c1a1ab98`](https://soneium.blockscout.com/tx/0xf3b026b983f5e7c07a67ed71ff150d6262364cbc3d83cf2be29a2b80c1a1ab98) |

Wallet roles observed in the transaction details:

- Creator: `0xA83744Ebb1321e21dF821759EF43F80a9df279aA`
- Fan: `0x1429906b663608DB6aDeAb8F975B47aFbbe8c68C`

### Verifier result

The exported bundle was loaded into the separate read-only verifier. It returned **`VERIFIED`** and reported these checks:

- Story content hashes recomputed and verified.
- Creator-bound Story ID verified.
- Story contract storage verified.
- `StoryVersionRegistered` receipt/event verified at block `30105304`.
- Contribution hash recomputed and verified.
- Contribution contract storage verified.
- Contribution registration event verified at block `30105412`.
- Creator decision event verified at block `30105502`.

The verifier does not request wallet access and does not send transactions. It checks the exported content/hash inputs against Soneium contract storage and the referenced transaction receipts/events.

**Verifier scope at the time of this recorded run:** the result covered the story, contribution, and decision records included in the exported bundle; the original verifier did not enumerate every contract event. A later code change adds event-history scanning and bundle reconciliation, but that new path has not yet been validated against this live bundle. The current browser success label is `HISTORY VERIFIED` only after the scan and reconciliation complete. This is not an independent audit or third-party reproduction.

### Attribution semantics

- In the original `apps/web` localStorage prototype, Creator and Fan names are simulated profile labels and role switching is not authentication. The separate `apps/platform` application uses Better Auth accounts and server-side authorization; it is LOCAL/CI evidence, not production deployment.
- For confirmed on-chain records, the wallet address in the contract event is the attribution source. The UI displays an address only after the corresponding transaction receipt and expected event have been confirmed.
- A wallet address proves that the address submitted the transaction. It does not identify a natural person, establish beneficial ownership, or prove legal IP rights.

### Version lifecycle

Pending contributions are marked STALE when their source version or acknowledged permission version/text no longer matches the current story state. Stale contributions remain visible as historical records and are not offered for creator approval. A new contribution must be submitted against the current version.

**Historical scope note:** this limitation described the original `apps/web` browser MVP at the time of the 2026-10-30 evidence record. The separate `apps/platform` application now implements versioned work publishing, stale contribution handling, and historical public proof detail pages locally with E2E coverage. Production deployment and verification of real production-persisted anchors remain open.

### Live evidence-bundle verification (2026-10-30)

The exported Mainnet bundle for story `0x5f6e97151e2d76ad094c7af20ce86e7c5bbb86cb620b28ac19db841cbc8ebdc5` was checked read-only against Soneium RPC.

| Check | Result |
|---|---|
| Local SHA-256 source, permission, and contribution commitments | All matched the exported values |
| Keccak-256 source, permission, contribution, and decision reason code | All matched the exported values |
| Creator-bound story ID | Matched creator address and creator salt |
| Contract storage | Story, version 1, and contribution records matched |
| Transaction receipts | Story registration, contribution registration, and creator decision succeeded at blocks 30105304, 30105412, and 30105502 |
| Event history through snapshot block 30113277 | 1 story-version event, 1 contribution event, and 1 decision event for this story |
| Bundle-to-event transaction references | All three matched |

The scan started at deployment block 30077815 and used ranges of at most 1,000 blocks. The RPC returned one additional story-version event for a different story; it was not part of this story's history.

**Result:** the bundle's current single-version story, contribution, and decision records reconcile with the observed Soneium Mainnet state and event history through block 30113277.

**Limitations:** this is a read-only verification against one RPC provider, not a trustless proof of RPC completeness or an independent security audit. The exported content is placeholder test data: the story title, story body, permission text, contribution title, and contribution body are all the same string, `Story title`. The matching source and contribution Keccak hashes are therefore expected, but this is not a meaningful content-diversity test. The local profile labels `Demo Creator` and `Demo Fan` are simulated and do not identify the wallet owners. No legal ownership, copyright clearance, or enforceable consent is established.

### Evidence retention and demo limitations

- Retain the original exported `fanova-evidence-bundle.json`. It contains the offchain Story and Contribution text needed to recompute hashes. Do not edit the bundle after export.
- The bundle has not been committed to this repository. Share it with an evaluator only through an intentional, access-controlled channel and only when the included content may be shared.
- The current onchain smoke test used placeholder content labelled `Story title`. It proves the transaction path and verifier behavior, not a finished original-IP pilot or production content experience.
- Before recording the public-facing product demo, replace placeholder content with original material that the creator has permission to use and show meaningful permission rules.
- The verifier result is project-generated. Do not describe it as a third-party audit or claim an outside evaluator has reproduced it until that has actually happened.
- Onchain hashes, addresses, acknowledgements, and decision events do not prove legal IP ownership, copyright clearance, enforceable consent, or a valid license.

### Read-only Mainnet event-history probe (2026-10-30)

A separate read-only RPC probe was run after the event scanner was added. The Soneium public RPC rejected an eth_getLogs range larger than 1,000 blocks, so the scanner's chunk size is capped at 1,000.

| Item | Result |
|---|---|
| RPC | https://rpc.soneium.org/ |
| Chain ID | 1868 |
| Deployment transaction | 0xb2086bd26326b428f4806e9a93a202631528ec8bffe4ff59ff9f8f102cf9e34c |
| Deployment block | 30077815 |
| Story ID checked | 0x5f6e97151e2d76ad094c7af20ce86e7c5bbb86cb620b28ac19db841cbc8ebdc5 |
| Verification snapshot | Block 30112330 |
| Scan | 35 bounded ranges of at most 1,000 blocks |

The RPC returned one StoryVersionRegistered event (block 30105304), one ContributionRegistered event (block 30105412), and one ContributionDecided event (block 30105502) for that story ID. The event transaction hashes match the three workflow transactions listed above.

**Scope limitation:** this was a read-only event-history probe against one RPC provider. The original exported evidence JSON was not available during this run, so this does not establish bundle reconciliation or a HISTORY VERIFIED result. It is not an independent provider check or an audit. The corrected deployment transaction hash and 1,000-block RPC limit are now enforced by the verifier code.

---

## Required demo path
1. Show FANOVA's purpose in one sentence.
2. Show a creator publishing an original story and visible permission rules.
3. Show a fan submitting a contribution tied to the source version.
4. Show the creator approving it.
5. Show the provenance/decision record and independently inspectable Soneium Mainnet transaction, if deployed.
6. Show a meaningful failure: unauthorized reviewer or invalid permission acknowledgement is rejected.
7. State what is local, mocked, mainnet, or still planned. Minato may be mentioned only if optional testing was actually performed.

## Evidence checklist
- Git commit and reproducible setup.
- Test command and actual result.
- Contract source, compiler/configuration, deployment address, chain ID, deploy transaction.
- Verified explorer URL for the relevant event/transaction.
- Demo recording date and environment.
- Pilot permission/feedback evidence, with personal data redacted.
- Known limitations and outstanding issues.

## Truth labels
- `PLANNED`: designed but not implemented.
- `LOCAL`: implemented locally, no external deployment.
- `TESTNET`: used only to describe optional pre-deployment testing on a named testnet, with evidence.
- `MAINNET`: deployed/executed on the named mainnet, evidence available.
- `INDEPENDENTLY VERIFIED`: a third party or repeatable outsider procedure has confirmed the specific claim.

Do not use `INDEPENDENTLY VERIFIED` merely because a team member opened the explorer.

## Prohibited demo shortcuts
- Fake or hard-coded transaction hashes presented as live.
- Mocked chain state styled as real.
- Unlabelled test tokens or testnet ETH described as revenue.
- Unlicensed entertainment IP.
- Claims of Sony partnership, endorsement, or selection without official evidence.

## P2 hardening status update (2026-10-31)

- Historical pending contributions now have an explicit `STALE · REVIEW DISABLED` state in the multi-user review UI. The UI explains that the record is retained for history but cannot be approved or rejected, and asks the contributor to submit against the current story and permission version. This UI change was merged in [PR #35](https://github.com/rudimentall1/FANOVA/pull/35); its pull-request CI run [41186040120](https://github.com/rudimentall1/FANOVA/actions/runs/41186040120) passed. The server-side decision guard remains the enforcement boundary.
- The read-only verifier now scans `StoryVersionRegistered`, `ContributionRegistered`, and `ContributionDecided` events from the deployment block through a single captured verification block, in ranges of at most 1,000 blocks. It reconciles the discovered story history and transaction references against the selected evidence bundle. Automated tests cover bounded chunking, missing/extra contribution and decision records, historical story versions, duplicate/gapped story-version events, and unmatched bundle references.
- The current bounded scanner has now completed a live Soneium Mainnet scan in GitHub Actions and reconciled the discovered event transaction references against the original bundle's recorded references. Run [41188393272](https://github.com/rudimentall1/FANOVA/actions/runs/41188393272) used the official `https://rpc.soneium.org/` endpoint and captured verification block `30151883`; it found 1 story-version event, 1 contribution event, and 1 creator-decision event. All three transaction hashes matched. The scanner's 1,000-block chunking and event-coverage reconciliation therefore have a fresh live-chain result.
- **The full browser-verifier gate remains OPEN.** The CI check uses the transaction references recorded in the original bundle, but it does not load the unchanged JSON file and does not repeat the browser verifier's complete content-hash, contract-storage, and receipt checks. Do not claim `HISTORY VERIFIED` until the unchanged original bundle is run through `verify-evidence.js` and the fresh verification block is recorded.

No wallet access, transaction submission, contract change, or Mainnet write was performed for this hardening work.

### Original bundle preflight (2026-10-31)

The unchanged original export `fanova-evidence-bundle.json` was supplied for validation. Against the current `main` implementations of `inspectLocalBundle` and `verifyLocalContentCommitments`:

- Bundle format, Soneium chain ID, contract address, story/contribution linkage, source and permission versions, permission acknowledgement, and local decision consistency passed structural validation.
- Creation-time SHA-256 checksums for the story source, permission text, and contribution content matched the exported values.
- The verifier correctly retains its limitation warning: local checksums are not signed or externally anchored and do not establish authorship.
- The bundle references the existing Story registration, Contribution registration, and Creator decision transactions at blocks `30105304`, `30105412`, and `30105502`.

**Status:** this is a local structural and checksum preflight, not a fresh live-RPC run of the current browser verifier. Full event-history scanning and bundle reconciliation against a newly captured Soneium verification block remain OPEN. Do not mark the current scanner gate complete until the unchanged bundle returns `HISTORY VERIFIED` through the current verifier, with the verification block recorded.

No wallet access, transaction submission, contract change, or Mainnet write was performed for this preflight.

### Live event-history reconciliation (2026-10-31)

A new read-only GitHub Actions workflow ran the current `scanStoryEventHistory` and `compareEventCoverage` modules against Soneium Mainnet. It tried the official Soneium RPC first and captured a single verification snapshot.

| Item | Result |
|---|---|
| Workflow run | [41188393272](https://github.com/rudimentall1/FANOVA/actions/runs/41188393272) |
| RPC used | `https://rpc.soneium.org/` |
| Chain ID | `1868` |
| Contract | `0x3A302Cbb8570a76E8e7E1Dc15A763552A3c40880` |
| Deployment block | `30077815` |
| Verification block | `30151883` |
| Story-version events | 1 |
| Contribution events | 1 |
| Creator-decision events | 1 |
| Bundle-recorded transaction references | All three matched the live events |
| Result | `LIVE_EVENT_HISTORY_RECONCILED` |

The workflow performs read-only RPC calls and does not access a wallet or submit transactions. It reconciles the live event history against the three transaction references recorded in the supplied evidence bundle without committing the bundle or its story text. This is a fresh live validation of the current scanner and event-coverage comparison, but it is not the full browser verifier: it does not recompute the original content hashes or re-check all contract storage and receipt predicates. The full `HISTORY VERIFIED` gate therefore remains open.

A repeat run initially hit the official RPC's request-rate limit during `eth_getLogs`. The workflow was updated so fallback applies to the entire scan, not only initial connectivity. Retest [41188505170](https://github.com/rudimentall1/FANOVA/actions/runs/41188505170) completed successfully using `https://soneium-mainnet.rpc.sentio.xyz` through verification block `30151933`, with the same 1/1/1 event counts and all three transaction references matched. This demonstrates the fallback path; it remains a single-provider result per run.
