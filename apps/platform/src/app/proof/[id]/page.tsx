import Link from "next/link";
import { notFound } from "next/navigation";
import { and, eq } from "drizzle-orm";
import { isAddress, keccak256, toBytes, type Address } from "viem";
import { db } from "@/db";
import { contribution, provenanceAnchor, userProfile, work, workVersion } from "@/db/schema";
import { PublicAnchorEvidence } from "@/components/provenance/public-anchor-evidence";
import { deriveContributionIdentity, deriveStoryIdentity } from "@/lib/provenance-intent";

export const dynamic = "force-dynamic";

type PublicProofContext = {
  label: string;
  title: string;
  subtitle: string;
  workSlug: string;
  workTitle: string;
  parentHref: string;
  expectedEvent: string;
  expectedSignerAddress: string;
  expectedEntityId: string | null;
  expectedHashes: Record<string, string>;
};

export default async function PublicProvenanceProofPage({
  params
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [anchor] = await db.select({
    id: provenanceAnchor.id,
    operationType: provenanceAnchor.operationType,
    status: provenanceAnchor.status,
    transactionHash: provenanceAnchor.transactionHash,
    blockNumber: provenanceAnchor.blockNumber,
    verifiedAt: provenanceAnchor.verifiedAt,
    eventName: provenanceAnchor.eventName,
    chainId: provenanceAnchor.chainId,
    contractAddress: provenanceAnchor.contractAddress,
    expectedSignerAddress: provenanceAnchor.expectedSignerAddress,
    verificationSnapshot: provenanceAnchor.verificationSnapshot,
    workVersionId: provenanceAnchor.workVersionId,
    contributionId: provenanceAnchor.contributionId
  }).from(provenanceAnchor)
    .where(eq(provenanceAnchor.id, id))
    .limit(1);

  if (!anchor) notFound();

  let context: PublicProofContext;

  if (anchor.operationType === "work_version") {
    if (!anchor.workVersionId) notFound();

    // Only the current published version is public. Drafts and superseded
    // versions are not made addressable through a guessed anchor ID.
    const [source] = await db.select({
      workId: work.id,
      workSlug: work.slug,
      workTitle: workVersion.title,
      versionNumber: workVersion.versionNumber,
      sourceHash: workVersion.sourceHash,
      permissionHash: workVersion.permissionHash,
      creatorName: userProfile.displayName,
      creatorHandle: userProfile.handle
    }).from(workVersion)
      .innerJoin(work, eq(workVersion.workId, work.id))
      .leftJoin(userProfile, and(
        eq(work.ownerUserId, userProfile.userId),
        eq(userProfile.isPublic, true)
      ))
      .where(and(
        eq(workVersion.id, anchor.workVersionId),
        eq(work.currentVersionId, workVersion.id),
        eq(work.status, "published")
      ))
      .limit(1);

    if (!source) notFound();

    const expectedEntityId = isAddress(anchor.expectedSignerAddress)
      ? deriveStoryIdentity(source.workId, anchor.expectedSignerAddress as Address).storyId
      : null;

    context = {
      label: "Story version anchor",
      title: source.workTitle,
      subtitle: `Published story version ${source.versionNumber}`,
      workSlug: source.workSlug,
      workTitle: source.workTitle,
      parentHref: `/works/${source.workSlug}`,
      expectedEvent: "StoryVersionRegistered",
      expectedSignerAddress: anchor.expectedSignerAddress,
      expectedEntityId,
      expectedHashes: {
        sourceHash: source.sourceHash,
        permissionHash: source.permissionHash
      }
    };
  } else {
    if (!anchor.contributionId ||
        (anchor.operationType !== "contribution" && anchor.operationType !== "creator_decision")) {
      notFound();
    }

    // Contribution and decision proof is public only after the parent work is
    // published and the creator has approved the contribution for public display.
    const [source] = await db.select({
      contributionId: contribution.id,
      contributionTitle: contribution.title,
      contributionType: contribution.type,
      creatorFeedback: contribution.creatorFeedback,
      sourceHash: workVersion.sourceHash,
      permissionHash: contribution.acknowledgedPermissionHash,
      contributionHash: contribution.contentHash,
      workSlug: work.slug,
      workTitle: workVersion.title
    }).from(contribution)
      .innerJoin(work, eq(contribution.workId, work.id))
      .innerJoin(workVersion, eq(contribution.sourceVersionId, workVersion.id))
      .where(and(
        eq(contribution.id, anchor.contributionId),
        eq(contribution.status, "approved"),
        eq(contribution.isPublic, true),
        eq(work.status, "published")
      ))
      .limit(1);

    if (!source) notFound();

    const isDecision = anchor.operationType === "creator_decision";
    const expectedHashes: Record<string, string> = {
      sourceHash: source.sourceHash,
      permissionHash: source.permissionHash,
      contributionHash: source.contributionHash
    };
    if (isDecision) {
      expectedHashes.reasonCode = keccak256(toBytes(source.creatorFeedback ?? ""));
    }

    context = {
      label: isDecision ? "Creator decision anchor" : "Contribution anchor",
      title: source.contributionTitle,
      subtitle: `${source.contributionType.replace("_", " ")} · ${source.workTitle}`,
      workSlug: source.workSlug,
      workTitle: source.workTitle,
      parentHref: `/works/${source.workSlug}/contributions/${source.contributionId}`,
      expectedEvent: isDecision ? "ContributionDecided" : "ContributionRegistered",
      expectedSignerAddress: anchor.expectedSignerAddress,
      expectedEntityId: deriveContributionIdentity(source.contributionId),
      expectedHashes
    };
  }

  const publicAnchor = {
    ...anchor,
    blockNumber: anchor.blockNumber?.toString() ?? null,
    verifiedAt: anchor.verifiedAt?.toISOString() ?? null
  };

  return (
    <main className="shell dashboard-shell">
      <header className="topbar">
        <Link className="brand" href="/">FANOVA</Link>
        <Link className="text-link" href={context.parentHref}>Back to public record</Link>
      </header>
      <article className="work-detail">
        <p className="eyebrow">PUBLIC PROVENANCE DETAIL</p>
        <h1>Provenance proof</h1>
        <h2>{context.title}</h2>
        <p className="creator-byline">{context.label} · {context.subtitle}</p>
        <p className="field-note">
          Source work: <Link href={`/works/${context.workSlug}`}>{context.workTitle}</Link>
        </p>
        <PublicAnchorEvidence
          label={context.label}
          expectedEvent={context.expectedEvent}
          expectedContractAddress={process.env.FANOVA_PROVENANCE_CONTRACT ?? null}
          anchor={publicAnchor}
          expectedSignerAddress={context.expectedSignerAddress}
          expectedEntityId={context.expectedEntityId}
          expectedHashes={context.expectedHashes}
          showDetailsLink={false}
        />
        <section className="proof-reference">
          <p className="eyebrow">COMMITTED HASHES</p>
          {Object.entries(context.expectedHashes).map(([name, value]) => (
            <p key={name}>
              <strong>{name}</strong>
              <code>{value}</code>
            </p>
          ))}
          <p className="field-note">
            Hashes identify the committed content and permissions. They do not establish legal IP ownership or copyright clearance.
          </p>
        </section>
      </article>
    </main>
  );
}
