import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ChartsDocPageClient } from "../../../../_components/docs/charts-catalog-data";

const chartSlugs = [
  "line-area-chart",
  "bar-chart",
  "pie-donut-chart",
  "sparkline",
] as const;

export function generateStaticParams() {
  return chartSlugs.map((slug) => ({ slug }));
}

async function ChartsContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!chartSlugs.includes(slug as (typeof chartSlugs)[number])) {
    notFound();
  }
  return <ChartsDocPageClient slug={slug} />;
}

export default function ChartsComponentPage({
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
      <ChartsContent params={params} />
    </Suspense>
  );
}
