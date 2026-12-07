# FANOVA original demo scenario — The Bell Under North Quay

**Status:** `LOCAL DEMO FIXTURE`. This is original fictional sample text written for a repeatable demonstration. It is not a real creator's work, a rights-holder permission, a creator partnership, pilot evidence, or proof of market demand.

**Automated coverage:** PR #65 adds a browser E2E test for this exact fictional workflow in `apps/web/platform-e2e.test.js`. The test uses isolated GitHub Actions accounts/database and the local mail sink. It is not a real creator pilot, manual recording, or public demo.

The story and contribution are self-contained. They do not use known entertainment characters, settings, brands, or third-party source text.

## Demo objective

Demonstrate the current `apps/platform` multi-user product, not the legacy `apps/web` localStorage prototype:

1. A creator publishes an original story with versioned permitted-use rules.
2. A separate contributor account submits an adaptation and acknowledges those rules.
3. The creator reviews the exact submission and makes a decision.
4. The creator explicitly makes the approved contribution public.
5. The contributor can see the decision, and a public visitor can inspect the published relationship.

All records created for this walkthrough are **LOCAL** and stored in the disposable demo PostgreSQL database. Do not connect a wallet or submit a Soneium transaction during this recording.

## Source work

**Title:** The Bell Under North Quay

**Synopsis:**

A repairer in a riverside district hears a flood-warning bell from a sealed station. A brass key and a coded message suggest that the vanished signal keeper may still be somewhere beneath the quay.

**Original story body:**

> At North Quay, the flood bell had been silent for thirty-two years. The station beneath the quay was sealed after the river crossed the lower streets, and every new city map left a blank square where its entrance had been.
>
> At 02:13, Mira Vale heard the bell through the floor of her repair shop.
>
> It rang once, paused, then twice: the old harbour signal for a jammed floodgate. Mira found a brass service key inside her mother's toolbox and used it on a narrow stair hidden behind the disused ticket board.
>
> The station below was dry. That was the first impossible thing. The second was a fresh chalk mark on the control cabinet: seven short lines, one longer line, then a question mark.
>
> Mira turned the key. A speaker crackled.
>
> "Is the upper channel still open?" asked a voice.
>
> She knew it from the city's archive recordings. It belonged to Niko Renn, the signal keeper who had vanished in the flood thirty-two years earlier.
>
> Mira looked at the bell rope. Dust covered it except for a clean handprint.
>
> She did not answer. She wrote the question in her notebook and climbed back toward the quay.
>
> Above her, the river was low. Beneath her, the bell rang again, this time once.
>
> Someone was waiting for a reply.

## Permission settings to enter in Creator Studio

Set the form fields as follows:

| Field | Value |
|---|---|
| Fan art | Off |
| Translations | Off |
| Adaptations and derivative stories | On |
| Commercial use | Off |
| Attribution required | On |

**Additional terms:**

> Demo-only terms for this fictional sample; not a legal licence. Submit one text-only continuation of up to 800 words, set immediately after the source scene. Keep Mira as the viewpoint character and preserve established facts. Do not reveal whether or how Niko survived, do not operate the floodgate, and leave the central mystery unresolved. Do not introduce third-party characters, brands, settings, or copyrighted material. The contribution may be displayed with attribution in this fictional demonstration only. No sale, paid distribution, tokenization, NFT, merchandise, commercial adaptation, or external publication is included. Credit the source as "The Bell Under North Quay" by "Demo Creator".

The UI acknowledgement demonstrates that a contributor saw and accepted the displayed product rules. It does not establish legal ownership, copyright clearance, enforceable consent, or a licence.

## Fan contribution

**Title:** The Answer in Brass

**Type:** Adaptation

**Contribution body:**

> Mira returned to the station with the old harbour signal chart. She did not touch the gate controls. Instead, she tapped the brass key against the pipe: two quick beats, one slow.
>
> The speaker answered with a burst of static, then three knocks from somewhere beyond the wall.
>
> On the chart, that pattern meant: line damaged, message received.
>
> Mira set the key against the speaker grille. "I can hear you," she said. "Tell me what you need."
>
> For a long moment there was only the sound of water moving through the foundations.
>
> Then Niko's voice came back, weaker than before.
>
> "Don't open the gate. Find the second bell."
>
> Mira looked up. The station's ceiling held one iron hook, empty except for a fresh circle in the dust.
>
> She wrote the words in her notebook. When she climbed out, the river had begun to rise.
>
> At North Quay, a second bell rang from somewhere the city map still showed as blank.

This continuation leaves the source mystery unresolved and does not operate the floodgate. It is sample copy, not a submission from a real fan.

## Operator preparation — current multi-user platform

Use only a **disposable local database**. Do not reuse production data or the browser profile that contains the historical Mainnet evidence workflow.

1. Start the local PostgreSQL and `apps/platform` environment using the repository README and local development configuration.
2. Register and verify a local operator account. Use the development mail sink; do not use a real user's mailbox for the fixture.
3. Follow [ADMIN_BOOTSTRAP.md](./ADMIN_BOOTSTRAP.md) to grant the operator account the first `admin` role through the documented local database procedure. Do not add a public role-grant endpoint.
4. Register a separate creator account and verify it. From `/dashboard/creator-access`, submit a creator application. For this fictional demo account only, a suitable statement is: `I publish original speculative fiction and want to invite non-commercial written continuations under clear creator-defined rules.` Sign in as the local admin and approve it at `/admin/creator-requests`. This statement is sample operator input, not a real creator claim.
5. Sign in as the creator. Create a public profile if desired, then open `/studio/works/new`. Enter the title, synopsis, story body, permission settings, and additional terms above; choose **Publish work**.
6. Register a third, separate contributor account and verify it. Open the published work from `/discover`, choose **Submit a contribution**, select **Adaptation**, enter the contribution above, tick the permission acknowledgement, and submit.
7. In the creator account, open the work's submission queue at `/studio/works/<slug>/submissions`. Review the exact source/contribution and record an approval. Tick **Make this approved contribution public** before recording the decision.
8. In the contributor account, open `/dashboard/contributions` and show the approved state. Then open the public work page and show the public contribution and creator decision.
9. Use a separate reader account to visit `/studio/works/new`; it should be redirected away from Creator Studio because the account has no creator role. This is the visible role-boundary failure path. The server-side authorization tests remain the stronger automated evidence.

Creator access is an administrator-granted role. Do not fake the creator role in browser state or describe the three local demo accounts as real users or pilot participants.

## Recording boundaries

- Label every record created in this walkthrough **LOCAL**.
- Do not use the legacy `apps/web` simulated Creator/Fan role switch as evidence of authenticated accounts.
- Do not connect Rabby or send Mainnet transactions for this scenario.
- Do not expect the local records to show `MAINNET · VERIFIED`. A local approval is not an onchain creator decision.
- If showing the existing 2026-10-30 Soneium transactions, present them as a separate historical smoke test with placeholder content "Story title". They are not connected to this fictional scenario.
- Do not describe this fixture as a creator pilot, real permission, user traction, legal licence, or product-market-fit evidence.
- Keep secrets, email addresses, account IDs, private data, and unpublished partner discussions out of the recording.

## Final recording checklist

- [ ] Three separate local accounts: admin, creator, contributor; optional separate reader for the failure path.
- [ ] Creator role granted only through the documented admin review.
- [ ] Source story and exact permitted-use settings visible before submission.
- [ ] Contributor acknowledges the current permission version.
- [ ] Creator sees the submitted text and approves it with public visibility explicitly selected.
- [ ] Contributor dashboard shows the decision.
- [ ] Public work page shows the approved public contribution.
- [ ] Reader account cannot open Creator Studio.
- [ ] All local records are labelled LOCAL; historical Mainnet evidence is kept separate.
- [ ] Recording metadata includes date, environment, commit SHA, and no secrets or personal data.
