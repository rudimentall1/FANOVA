# FANOVA — Sony Onchain Entertainment Incubation Program brief

**Status:** internal application-preparation draft; not a submitted application.  
**Public-safety rule:** this document contains no credentials, private user data, unpublished partner discussions, or confidential/proprietary material. Sony explicitly asks applicants not to include confidential or proprietary information.

Official program page: https://onchain-entertainment.sony.com/en/incubation-program/

## 1. Executive summary

FANOVA is a creator-and-fan collaboration platform for entertainment communities. It lets creators publish works with explicit participation permissions, lets fans submit contributions against a specific source and permission version, and records creator decisions with verifiable provenance on Soneium.

The product's core promise is not “blockchain proves copyright ownership.” FANOVA records which wallet submitted a particular provenance transaction, what content/permission hashes were referenced, and what creator decision was recorded. It does not determine legal ownership, grant licenses, or replace legal review.

**One-line pitch:** FANOVA gives entertainment communities a structured way to discover creator work, contribute under clear rules, and inspect verifiable records of attribution and creator decisions.

## 2. Why this fits Sony's program

Sony's program is seeking user-first entertainment products at the intersection of entertainment, IP, and onchain technology. Its published categories include IP/media and consumer/social experiences such as fan activities, fan communities, creator communities, and UGC platforms.

FANOVA's fit:
- **Entertainment and community:** creator-led works, fan contributions, creator review, and community participation.
- **Soneium:** the provenance contract is deployed on Soneium Mainnet (chain ID 1868); the product uses Soneium as a provenance layer rather than adding a token merely to use blockchain.
- **User-first workflow:** users interact with creator workspaces, public discovery, contributor dashboards, permission acknowledgement, and public proof pages. The blockchain transaction is an explicit user-approved step.
- **Execution evidence:** a multi-user platform exists locally, the core journeys and public proof pages pass isolated CI, Docker runtime/migration packaging has a reproducible CI build and smoke test, and strict production startup configuration preflight passes CI.

The program accepts idea-stage applicants if they have a clear user-experience vision and execution plan. A live product and existing user base are advantageous, not a stated prerequisite. FANOVA should therefore be presented as an early-stage product implementation: the current multi-user platform is implemented locally and covered by isolated CI, with separate historical Mainnet provenance evidence—not as a production service or a project with established traction.

## 3. Problem

Fan communities create translations, fan art, adaptations, commentary, and other derivative contributions around entertainment works. In many communities, the practical rules for participation, attribution, source versions, and creator approval are fragmented across posts, chats, documents, and platform-specific moderation tools.

This creates operational friction:
- contributors may not know which uses are permitted;
- creators may lose the context of which source or permission version a contribution referenced;
- approval and rejection decisions can be difficult to trace later;
- attribution and provenance can be separated from the community workflow.

These are product hypotheses to validate with creators and community operators, not a claim that every community has the same problem.

## 4. Product and user journey

1. A creator registers and maintains a public creator profile.
2. The creator publishes a work with versioned participation permissions.
3. A fan discovers the work and reads the current rules.
4. The fan registers, acknowledges the applicable permission version, and submits a contribution such as a translation or fan-art entry.
5. The creator reviews the contribution and approves or rejects it with optional feedback.
6. If the creator chooses to anchor the record, the creator's wallet submits the Soneium transaction. FANOVA does not custody keys or submit transactions as the user.
7. Public proof details expose the relevant event, contract, transaction, block, and content/permission hashes when verification succeeds.

The application keeps full creative content offchain. The contract stores the minimal identifiers, hashes, wallet addresses, and decision data required by the existing provenance workflow.

## 5. What exists today — evidence labels

### MAINNET

- Soneium Mainnet, chain ID 1868.
- Existing FanovaProvenance contract: 0x3A302Cbb8570a76E8e7E1Dc15A763552A3c40880.
- A recorded user-approved Story registration, Contribution registration, and Creator decision sequence exists. The original test content was placeholder text; do not present it as a real creator/fan pilot.
- The transaction links and the scope/limitations of the project's read-only verifier are documented in Demo and Evidence.

### LOCAL / CI

- Multi-user Next.js platform with Better Auth accounts, PostgreSQL/Drizzle persistence, creator profiles and workspaces, contributor dashboards, permission-based discovery, wallet linking/unlinking, and per-record public proof pages.
- Isolated multi-account Chromium E2E covers public Story proof, private/pending contribution denial, approved contribution proof, creator-decision proof, and historical Story-version proof.
- PostgreSQL application restart, container restart, and logical backup/restore are exercised in isolated CI.
- Provider-neutral Docker runtime and migration images build; the migration image runs as non-root; the standalone app boots against disposable PostgreSQL and passes its health endpoint in CI.
- Latest main at this update: `c7ab78d5151e6b084c6ae59222d87d1b785e101a` (2026-12-07). Public proof-page PR #58, Docker packaging PR #59, strict startup preflight PR #61, and preflight hardening PR #64 are merged. Main CI #631 passed on the latest SHA; Main Soneium read-only CI #67 also passed. PR #64's final full workflow CI #626 passed on exact head `2fdb57183c8b92d1516dd40c42d0e4728514eb10`, including 14 Node preflight tests, 14 Vitest files, TypeScript, production build, dependency audit, strict preflight rejection, explicit CI fixture startup, multi-account browser E2E, app/PostgreSQL restart, and logical backup/restore. These are isolated CI/read-only checks, not production deployment. The new current-platform demo-scenario E2E is under review in PR #65; do not treat it as merged or passing until its latest check completes.

### NOT YET VERIFIED / NOT CLAIMED

- No public demo URL, production deployment, or production database. The production configuration preflight validates required settings and rejects unsafe placeholders, but it does not provision infrastructure or confirm live provider/email/database operation.
- No live production email delivery or verified sender domain.
- An original fictional local demo scenario is prepared in `docs/DEMO_SCENARIO.md`; it is not a real creator permission or pilot. No external creator/fan pilot, validated user metrics, or paying customers are recorded in the repository.
- No independent third-party security audit.
- No independent legal verification of IP ownership, copyright clearance, or enforceable consent.
- No token has been issued.

## 6. Soneium and onchain design

FANOVA uses Soneium for narrowly scoped provenance records. Full stories, contribution text, private profiles, email addresses, and passwords remain offchain. A public proof page reports the evidence status and links to the explorer when a real verified transaction exists.

The design intentionally avoids treating a wallet address as a verified natural-person identity. A wallet signature proves control of an address for a challenge; it does not prove legal identity or IP ownership.

No contract change, new Mainnet write, or token issuance is proposed as part of this application-preparation draft.

## 7. Business model hypotheses — not validated

Potential revenue paths to test:
1. **Creator/community SaaS:** paid workspaces, moderation/review workflows, version history, permission management, and provenance evidence for professional creators and community operators.
2. **Enterprise / IP-holder tools:** white-label or API integrations for entertainment companies and licensed community programs.
3. **Campaign and activation services:** tooling for official fan campaigns, creator collaborations, and community contribution programs.

No pricing, willingness-to-pay, conversion, or revenue figures are validated. These are hypotheses, not current revenue.

## 8. Token strategy — exploratory, not committed

FANOVA has no token today, and the core product does not require one.

A future utility concept may be explored only if pilot evidence demonstrates a user need:
- non-financial contribution reputation or participation status;
- optional access rights for creator-run community experiences;
- community governance over creator-defined participation rules.

The first version should prefer offchain points/roles where they solve the problem. Any transferable token, incentives, or governance mechanism would require a separate user-value case, tokenomics, legal/compliance review, and security review. No price, return, or speculative benefit should be promised. This is a research direction, not a launch commitment.

## 9. Proposed 90-day plan — subject to founder confirmation

| Period | Proposed outcome | Evidence |
|---|---|---|
| Days 0–30 | Production deployment, live email, independent security review, and first small creator/fan pilot | Deployed clean-browser journey, audit findings, pilot consent and feedback |
| Days 31–60 | Improve onboarding, permission clarity, creator review, and repeat participation | Activation, contribution completion, approval time, repeat participation |
| Days 61–90 | Expand to additional communities and test an IP-holder workflow | Pilot expansion, interviews, retention, willingness-to-pay evidence |

This plan assumes a hosting decision, domain/email setup, and founder capacity. It is not a promise or a funded commitment.

## 10. What we would seek from Sony

- Feedback on the user-first entertainment workflow and where onchain provenance genuinely improves the experience.
- Introductions to suitable creator communities, IP holders, or licensed pilot partners.
- Soneium integration and technical guidance as the product moves from local CI to production.
- Business-development and marketing support for reaching creator/fan communities.
- Guidance on a useful and responsible participation/token strategy, if user research justifies one.

Selection or participation does not guarantee investment.

## 11. Founder inputs required before submission

Do not invent these details. Complete them from confirmed facts:
- Applicant name, legal entity (if any), country/jurisdiction, and eligibility confirmation.
- Founder/team names, roles, relevant experience, and time commitment.
- Public demo URL (currently none) and final demo recording. A local-only multi-user scenario and walkthrough are prepared in `docs/DEMO_SCENARIO.md` and `docs/DEMO_WALKTHROUGH.md`; they are not a recorded public demo.
- Any real creator/fan interviews, pilot partners, active users, works, contributions, retention, or revenue. If none, state that plainly.
- Market/competitor research and a defensible initial target segment.
- Confirmed pricing and go-to-market assumptions, or clearly label them as hypotheses.
- Whether to include the exploratory token concept or explicitly state no token is planned for the MVP.
- Confirmation that all demo content is original or explicitly permissioned.
- Confirmation that the final submission contains no confidential or proprietary information.

## 12. Official program notes to preserve

- Application window: October through the end of December 2026; the public page does not specify an exact closing date/time.
- Idea-stage applications are accepted with a clear user-experience vision and execution plan; a live product and existing user base are advantageous.
- Soneium support is required, or a clear plan to integrate with Soneium.
- A short-/mid-term token plan is a plus but not strictly required; the selection criteria also mention a clear token-economy strategy.
- The program is open globally subject to local laws, with exclusions stated for Mainland China, Hong Kong, Macau, and OFAC-sanctioned jurisdictions. Confirm applicant/entity eligibility rather than assuming it.
- Do not include confidential or proprietary information.
- Selection does not guarantee investment.

Source: https://onchain-entertainment.sony.com/en/incubation-program/
