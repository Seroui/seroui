import { Suspense } from "react";
import { notFound } from "next/navigation";
import { FeedbackDocPageClient } from "../../../../_components/docs/feedback-catalog-data";

const feedbackSlugs = [
  "toast",
  "alert-banner",
  "modal-dialog",
  "drawer-bottom-sheet",
  "popover",
  "tooltip",
  "hover-card",
  "spinner",
  "progress-bar",
  "skeleton",
  "empty-state",
  "error-state",
  "success-state",
  "confirmation",
  "form-validation-message",
  "status-badge",
  "notification-list",
  "cookie-consent",
  "rating-feedback",
  "survey-nps-prompt",
  "loading-overlay",
  "offline-banner",
  "maintenance-notice",
  "confetti-celebration",
  "inline-status",
] as const;

export function generateStaticParams() {
  return feedbackSlugs.map((slug) => ({ slug }));
}

async function FeedbackContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!feedbackSlugs.includes(slug as (typeof feedbackSlugs)[number])) {
    notFound();
  }
  return <FeedbackDocPageClient slug={slug} />;
}

export default function FeedbackComponentPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="h-64 animate-pulse border-2 border-ink bg-paper" />
      }
    >
      <FeedbackContent params={params} />
    </Suspense>
  );
}
