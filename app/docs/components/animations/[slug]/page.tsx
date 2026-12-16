import { Suspense } from "react";
import { notFound } from "next/navigation";
import { AnimationsDocPageClient } from "../../../../_components/docs/animations-catalog-data";

const animationSlugs = [
  "text-effects",
  "entrance-scroll",
  "hover-micro",
  "background-ambient",
  "transitions-layout",
  "3d-interactive",
  "number-data",
  "media-loading",
] as const;

export function generateStaticParams() {
  return animationSlugs.map((slug) => ({ slug }));
}

async function AnimationsContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!animationSlugs.includes(slug as (typeof animationSlugs)[number])) {
    notFound();
  }
  return <AnimationsDocPageClient slug={slug} />;
}

export default function AnimationsComponentPage({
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
      <AnimationsContent params={params} />
    </Suspense>
  );
}
