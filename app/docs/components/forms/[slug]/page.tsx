import { Suspense } from "react";
import { notFound } from "next/navigation";
import { FormsDocPageClient } from "../../../../_components/docs/forms-catalog-data";

const formSlugs = [
  "form",
  "textarea",
  "checkbox",
  "otp-input",
  "file-drop-zone",
  "image-upload",
  "sign-in-form",
] as const;

export function generateStaticParams() {
  return formSlugs.map((slug) => ({ slug }));
}

async function FormsContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!formSlugs.includes(slug as (typeof formSlugs)[number])) {
    notFound();
  }
  return <FormsDocPageClient slug={slug} />;
}

export default function FormsComponentPage({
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
      <FormsContent params={params} />
    </Suspense>
  );
}
