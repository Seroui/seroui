import { Suspense } from "react";
import { notFound } from "next/navigation";
import { CardsLayoutDocPageClient } from "../../../../_components/docs/cards-layout-catalog-data";

const cardsLayoutSlugs = [
  "card",
  "product-card",
  "profile-team-card",
  "pricing-card",
  "testimonial-card",
  "feature-card",
  "stat-card",
  "blog-article-card",
  "service-card",
  "menu-item-card",
  "review-card",
  "bento-grid",
  "hero",
  "section",
  "container",
  "grid-stack-flex",
  "masonry",
  "gallery",
  "carousel-slider",
  "accordion",
  "collapsible",
  "tabs-content-panels",
  "timeline",
  "table",
  "data-list",
  "avatar-avatar-group",
  "badge-tag-chip",
  "divider",
  "aspect-ratio-box",
  "scroll-area",
  "split-pane-resizable",
  "sticky-header-footer",
  "page-layouts",
] as const;

export function generateStaticParams() {
  return cardsLayoutSlugs.map((slug) => ({ slug }));
}

async function CardsLayoutContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!cardsLayoutSlugs.includes(slug as (typeof cardsLayoutSlugs)[number])) {
    notFound();
  }
  return <CardsLayoutDocPageClient slug={slug} />;
}

export default function CardsLayoutComponentPage({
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
      <CardsLayoutContent params={params} />
    </Suspense>
  );
}
