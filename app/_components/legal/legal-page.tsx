"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useEffect, useState } from "react";
import type { ReactNode } from "react";

export type LegalTocItem = {
  id: string;
  label: string;
};

type LegalPageProps = {
  eyebrow: string;
  title: string;
  intro: string;
  breadcrumb: string;
  updated: string;
  toc: LegalTocItem[];
  children: ReactNode;
};

export function LegalPage({
  eyebrow,
  title,
  intro,
  breadcrumb,
  updated,
  toc,
  children,
}: LegalPageProps) {
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <>
      {!reducedMotion && (
        <motion.div
          aria-hidden
          style={{ scaleX: progress }}
          className="fixed inset-x-0 top-0 z-[70] h-1 origin-left bg-saffron"
        />
      )}

      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-12 lg:grid-cols-[minmax(0,1fr)_14rem] lg:px-10 lg:py-16">
        <article className="min-w-0 max-w-3xl">
          <motion.header
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="inline-block border-2 border-ink bg-white px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-widest">
              {eyebrow}
            </p>
            <h1 className="mt-4 text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl">
              {title}
            </h1>
            <motion.div
              aria-hidden
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 h-1 w-24 origin-left bg-saffron"
            />
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
              {intro}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[10px] font-bold uppercase tracking-widest text-muted">
              <span>Effective {updated}</span>
              <span aria-hidden className="h-3 w-px bg-ink/20" />
              <span>{breadcrumb}</span>
            </div>
          </motion.header>

          <div className="mt-12 space-y-12">{children}</div>
        </article>

        <LegalToc items={toc} />
      </div>
    </>
  );
}

function LegalToc({ items }: { items: LegalTocItem[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter((element): element is HTMLElement => Boolean(element));

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible[0]?.target.id) setActive(visible[0].target.id);
      },
      { rootMargin: "-18% 0px -68% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [items]);

  return (
    <aside className="hidden xl:block">
      <div className="sticky top-24">
        <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted">
          On this page
        </p>
        <ul className="mt-3 border-l-2 border-ink/10">
          {items.map((item) => {
            const isActive = active === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={isActive ? "location" : undefined}
                  className={`-ml-0.5 block border-l-2 py-1 pl-3 text-[13px] font-medium transition ${
                    isActive
                      ? "border-saffron font-bold text-ink"
                      : "border-transparent text-muted hover:border-ink/40 hover:text-ink"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
        <a
          href="#top"
          className="mt-6 inline-block font-mono text-[10px] font-bold uppercase tracking-widest text-muted underline decoration-transparent decoration-2 underline-offset-4 transition hover:text-ink hover:decoration-saffron"
        >
          Back to top
        </a>
      </div>
    </aside>
  );
}
