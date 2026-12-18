import { Suspense } from "react";
import { notFound } from "next/navigation";
import { DateTimeDocPageClient } from "../../../../_components/docs/date-time-catalog-data";

const dateTimeSlugs = ["calendar", "date-picker", "event-calendar"] as const;

export function generateStaticParams() {
  return dateTimeSlugs.map((slug) => ({ slug }));
}

async function DateTimeContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!dateTimeSlugs.includes(slug as (typeof dateTimeSlugs)[number])) {
    notFound();
  }
  return <DateTimeDocPageClient slug={slug} />;
}

export default function DateTimeComponentPage({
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
      <DateTimeContent params={params} />
    </Suspense>
  );
}
