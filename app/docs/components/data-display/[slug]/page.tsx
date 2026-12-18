import { Suspense } from "react";
import { notFound } from "next/navigation";
import { DataDisplayDocPageClient } from "../../../../_components/docs/data-display-catalog-data";

const dataDisplaySlugs = [
  "stat-card",
  "timeline",
  "cascade",
] as const;

export function generateStaticParams() {
  return dataDisplaySlugs.map((slug) => ({ slug }));
}

async function DataDisplayContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!dataDisplaySlugs.includes(slug as (typeof dataDisplaySlugs)[number])) {
    notFound();
  }
  return <DataDisplayDocPageClient slug={slug} />;
}

export default function DataDisplayComponentPage({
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
      <DataDisplayContent params={params} />
    </Suspense>
  );
}
