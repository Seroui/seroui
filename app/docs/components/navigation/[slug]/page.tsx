import { notFound } from "next/navigation";
import { NavDocPageClient } from "../../../../_components/docs/nav-catalog-data";

const navSlugs = [
  "mega-menu",
  "mobile-menu",
  "drawer-navigation",
  "sidebar",
  "route-tabs",
  "pagination",
  "stepper",
  "progress-nav",
  "table-of-contents",
  "command-palette",
  "search-bar",
  "bottom-navigation",
  "dock",
  "footer",
  "skip-link",
  "back-next-links",
  "nav-link",
  "language-switcher",
  "theme-switcher",
  "user-menu",
  "announcement-bar",
] as const;

export function generateStaticParams() {
  return navSlugs.map((slug) => ({ slug }));
}

export default async function NavigationComponentPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!navSlugs.includes(slug as (typeof navSlugs)[number])) notFound();

  return <NavDocPageClient slug={slug} />;
}
