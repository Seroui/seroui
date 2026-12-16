"use client";

import { useState, type ReactNode } from "react";
import { AnimatePresence, motion as fm } from "motion/react";
import {
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Heart,
  ShoppingCart,
  Sparkles,
  Star,
  TrendingUp,
} from "lucide-react";
import type { NavPropRow } from "./nav-doc-template";
import { NavDocTemplate } from "./nav-doc-template";

export type CardDocConfig = {
  title: string;
  description: string;
  fileName: string;
  mdName: string;
  tsxCode: (motion: boolean) => string;
  mdCode: (motion: boolean) => string;
  propsList: NavPropRow[];
  renderPreview: (motion: boolean) => ReactNode;
};

function AccordionPreview() {
  const [open, setOpen] = useState<number | null>(0);
  const items = [
    { q: "Is Sero UI free to use?", a: "Yes — 100% MIT licensed for personal and commercial projects." },
    { q: "Does it support Sinhala script?", a: "Yes — grapheme-safe typography, line-height, and LKR currency formatting." },
    { q: "Can I customize colors?", a: "Edit the CSS variables or pass Tailwind classes via className." },
  ];
  return (
    <div className="divide-y-2 divide-ink border-2 border-ink bg-white shadow-[4px_4px_0_0_#0a0a0a]">
      {items.map((item, i) => (
        <div key={item.q}>
          <button
            type="button"
            aria-expanded={open === i}
            onClick={() => setOpen(open === i ? null : i)}
            className={`flex w-full items-center justify-between px-4 py-3 text-left text-sm font-black ${
              open === i ? "bg-sky-200" : "bg-white hover:bg-paper"
            }`}
          >
            {item.q}
            <ChevronDown className={`h-4 w-4 transition-transform ${open === i ? "rotate-180" : ""}`} />
          </button>
          <AnimatePresence>
            {open === i && (
              <fm.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden bg-paper px-4 py-3 text-xs font-bold text-ink/80"
              >
                {item.a}
              </fm.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}

function PricingCardPreview() {
  const [yearly, setYearly] = useState(false);
  return (
    <div className="space-y-4">
      <div className="inline-flex divide-x-2 divide-ink border-2 border-ink bg-white shadow-[2px_2px_0_0_#0a0a0a]">
        {(["Monthly", "Yearly"] as const).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setYearly(m === "Yearly")}
            className={`px-3 py-1 text-xs font-black ${
              (m === "Yearly") === yearly ? "bg-saffron" : "bg-white"
            }`}
          >
            {m}
          </button>
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <fm.div whileHover={{ y: -4 }} className="border-2 border-ink bg-white p-4 shadow-[4px_4px_0_0_#0a0a0a]">
          <p className="font-mono text-xs font-black uppercase text-ink/60">Starter</p>
          <p className="mt-1 text-2xl font-black">LKR 0</p>
          <ul className="mt-3 space-y-1.5 text-xs font-bold">
            <li className="flex items-center gap-1.5"><Check className="h-3.5 w-3.5" /> Core Components</li>
            <li className="flex items-center gap-1.5"><Check className="h-3.5 w-3.5" /> MIT License</li>
          </ul>
        </fm.div>
        <fm.div whileHover={{ y: -4 }} className="border-2 border-ink bg-sky-200 p-4 shadow-[4px_4px_0_0_#0a0a0a]">
          <span className="border border-ink bg-lime px-1.5 py-0.5 font-mono text-[10px] font-black">POPULAR</span>
          <p className="mt-1 text-2xl font-black">{yearly ? "LKR 24,000/yr" : "LKR 2,500/mo"}</p>
          <ul className="mt-3 space-y-1.5 text-xs font-bold">
            <li className="flex items-center gap-1.5"><Check className="h-3.5 w-3.5" /> All Templates</li>
            <li className="flex items-center gap-1.5"><Check className="h-3.5 w-3.5" /> Priority Support</li>
          </ul>
        </fm.div>
        <fm.div whileHover={{ y: -4 }} className="border-2 border-ink bg-ink p-4 text-paper shadow-[4px_4px_0_0_#ffb703]">
          <p className="font-mono text-xs font-black uppercase text-saffron">Enterprise</p>
          <p className="mt-1 text-2xl font-black">Custom</p>
          <ul className="mt-3 space-y-1.5 text-xs font-bold text-paper/85">
            <li className="flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-saffron" /> Dedicated SLA</li>
            <li className="flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-saffron" /> Custom Branding</li>
          </ul>
        </fm.div>
      </div>
    </div>
  );
}

function ProductCardPreview() {
  const [added, setAdded] = useState(false);
  const [liked, setLiked] = useState(false);
  return (
    <div className="grid items-start gap-5 md:grid-cols-2">
      {/* Vertical Product Card */}
      <fm.div whileHover={{ y: -4 }} className="border-2 border-ink bg-white shadow-[4px_4px_0_0_#0a0a0a]">
        <div className="relative flex h-32 items-center justify-center border-b-2 border-ink bg-amber-200">
          <span className="absolute left-2.5 top-2.5 border-2 border-ink bg-rose-300 px-2 py-0.5 font-mono text-[10px] font-black">
            SALE
          </span>
          <button
            type="button"
            aria-label="Wishlist"
            onClick={() => setLiked((l) => !l)}
            className="absolute right-2.5 top-2.5 grid h-8 w-8 place-items-center border-2 border-ink bg-white"
          >
            <Heart className={`h-4 w-4 ${liked ? "fill-red-500 text-red-500" : ""}`} />
          </button>
          <span className="font-mono text-xs font-black uppercase">Ceylon Cinnamon Tea</span>
        </div>
        <div className="space-y-3 p-4">
          <div className="flex items-center justify-between">
            <p className="font-black">LKR 1,850</p>
            <span className="inline-flex items-center gap-1 font-mono text-xs font-bold">
              <Star className="h-3.5 w-3.5 fill-amber-400" /> 4.9
            </span>
          </div>
          <fm.button
            type="button"
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              setAdded(true);
              setTimeout(() => setAdded(false), 1400);
            }}
            className={`flex w-full items-center justify-center gap-2 border-2 border-ink py-2 text-xs font-black shadow-[2px_2px_0_0_#0a0a0a] ${
              added ? "bg-emerald-300" : "bg-saffron"
            }`}
          >
            {added ? <Check className="h-4 w-4" /> : <ShoppingCart className="h-4 w-4" />}
            {added ? "Added to Cart!" : "Add to Cart"}
          </fm.button>
        </div>
      </fm.div>

      {/* Horizontal Quick-Buy Card */}
      <fm.div whileHover={{ y: -4 }} className="flex border-2 border-ink bg-sky-100 shadow-[4px_4px_0_0_#0a0a0a]">
        <div className="grid w-28 shrink-0 place-items-center border-r-2 border-ink bg-emerald-200 p-2 text-center font-mono text-[10px] font-black">
          SPICE PACK
        </div>
        <div className="flex flex-1 flex-col justify-between p-3.5">
          <div>
            <span className="border border-ink bg-lime px-1.5 py-0.5 font-mono text-[9px] font-black">IN STOCK</span>
            <p className="mt-1.5 text-sm font-black">Matale Black Pepper</p>
            <p className="font-mono text-xs font-bold text-ink/70">LKR 950 · 250g</p>
          </div>
          <button type="button" className="mt-3 self-start border-2 border-ink bg-white px-3 py-1 font-mono text-[11px] font-black shadow-[2px_2px_0_0_#0a0a0a] hover:bg-saffron">
            Quick Buy →
          </button>
        </div>
      </fm.div>
    </div>
  );
}

function CarouselPreview() {
  const slides = [
    { title: "01 · Lanka Brutal", bg: "bg-sky-300" },
    { title: "02 · Sinhala Typography", bg: "bg-emerald-300" },
    { title: "03 · Spring Motion", bg: "bg-violet-300" },
  ];
  const [idx, setIdx] = useState(0);
  return (
    <div className="max-w-md space-y-3">
      <div className="relative overflow-hidden border-2 border-ink shadow-[4px_4px_0_0_#0a0a0a]">
        <AnimatePresence mode="wait">
          <fm.div
            key={idx}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ type: "spring", stiffness: 380, damping: 26 }}
            className={`grid h-36 place-items-center ${slides[idx].bg} text-lg font-black`}
          >
            {slides[idx].title}
          </fm.div>
        </AnimatePresence>
      </div>
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => setIdx((i) => (i - 1 + slides.length) % slides.length)}
          className="border-2 border-ink bg-white p-1.5 shadow-[2px_2px_0_0_#0a0a0a]"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <div className="flex gap-1.5">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIdx(i)}
              className={`h-2.5 w-6 border border-ink ${i === idx ? "bg-saffron" : "bg-white"}`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => setIdx((i) => (i + 1) % slides.length)}
          className="border-2 border-ink bg-white p-1.5 shadow-[2px_2px_0_0_#0a0a0a]"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

const makeConfig = (
  title: string,
  description: string,
  compName: string,
  preview: (motion: boolean) => ReactNode,
): CardDocConfig => ({
  title,
  description,
  fileName: `${compName}Demo.tsx`,
  mdName: `${compName.toLowerCase()}.md`,
  tsxCode: () =>
    `import { ${compName} } from "@sero-ui/react";\n\nexport function ${compName}Demo() {\n  return <${compName} />;\n}`,
  mdCode: () =>
    `# ${compName} — Sero UI Skill\n\n## Defaults\n- Aesthetic: Lanka Brutal (2px ink border + hard shadow)\n- Motion: Spring hover/tap transitions enabled`,
  propsList: [
    { name: "className", type: "string", defaultVal: "—", description: "Optional Tailwind classes." },
    { name: "children", type: "ReactNode", defaultVal: "—", description: "Card or layout content." },
  ],
  renderPreview: (motion) => (
    <fm.div
      initial={{ opacity: 0, y: 12, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: "spring", stiffness: 360, damping: 24 }}
    >
      {preview(motion)}
    </fm.div>
  ),
});

export const cardsLayoutCatalog: Record<string, CardDocConfig> = {
  card: makeConfig("Card", "Versatile brutalist surface containers: Basic, Media-Top, and Horizontal.", "Card", () => (
    <div className="grid gap-4 md:grid-cols-3">
      <fm.div whileHover={{ y: -4 }} className="border-2 border-ink bg-sky-200 p-4 shadow-[4px_4px_0_0_#0a0a0a]">
        <p className="font-mono text-[10px] font-black uppercase text-ink/60">Basic</p>
        <h3 className="mt-1 text-base font-black">Brutalist Card</h3>
        <p className="mt-1 text-xs font-bold text-ink/75">Thick ink borders and solid color fills.</p>
      </fm.div>
      <fm.div whileHover={{ y: -4 }} className="overflow-hidden border-2 border-ink bg-white shadow-[4px_4px_0_0_#0a0a0a]">
        <div className="grid h-20 place-items-center border-b-2 border-ink bg-saffron font-mono text-xs font-black">MEDIA TOP</div>
        <div className="p-3">
          <h3 className="text-sm font-black">Image Card</h3>
          <p className="mt-0.5 text-xs font-bold text-ink/70">Ideal for galleries &amp; posts.</p>
        </div>
      </fm.div>
      <fm.div whileHover={{ y: -4 }} className="flex items-center gap-3 border-2 border-ink bg-emerald-200 p-4 shadow-[4px_4px_0_0_#0a0a0a]">
        <div className="grid h-12 w-12 shrink-0 place-items-center border-2 border-ink bg-white font-mono text-xs font-black">03</div>
        <div>
          <h3 className="text-sm font-black">Horizontal</h3>
          <p className="text-xs font-bold text-ink/75">Compact side-by-side layout.</p>
        </div>
      </fm.div>
    </div>
  )),
  "product-card": makeConfig("Product Card", "Ecommerce card with LKR price, rating, wishlist, and add-to-cart feedback.", "ProductCard", () => <ProductCardPreview />),
  "profile-team-card": makeConfig("Profile / Team Card", "Multiple team & author card styles: Horizontal, Centered Social, and Compact Author.", "ProfileCard", () => (
    <div className="grid gap-4 md:grid-cols-3">
      <fm.div whileHover={{ y: -4 }} className="flex items-center gap-3 border-2 border-ink bg-rose-200 p-4 shadow-[4px_4px_0_0_#0a0a0a]">
        <span className="grid h-12 w-12 shrink-0 place-items-center border-2 border-ink bg-white text-lg font-black">K</span>
        <div>
          <p className="font-black">Kavindi Perera</p>
          <p className="font-mono text-[11px] font-bold text-ink/70">Design Engineer · Colombo</p>
        </div>
      </fm.div>

      <fm.div whileHover={{ y: -4 }} className="overflow-hidden border-2 border-ink bg-white text-center shadow-[4px_4px_0_0_#0a0a0a]">
        <div className="h-10 border-b-2 border-ink bg-sky-300" />
        <div className="-mt-6 flex flex-col items-center px-4 pb-4">
          <span className="grid h-12 w-12 place-items-center rounded-full border-2 border-ink bg-saffron font-black">R</span>
          <p className="mt-2 text-sm font-black">Ruwan Fernando</p>
          <p className="font-mono text-[10px] font-bold text-ink/60">Lead Frontend</p>
          <button type="button" className="mt-2 border-2 border-ink bg-lime px-3 py-1 font-mono text-[10px] font-black">Follow</button>
        </div>
      </fm.div>

      <fm.div whileHover={{ y: -4 }} className="flex flex-col justify-between border-2 border-ink bg-violet-200 p-4 shadow-[4px_4px_0_0_#0a0a0a]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-full border-2 border-ink bg-white text-xs font-black">S</span>
            <div>
              <p className="text-xs font-black">Sithum Jayawardena</p>
              <p className="font-mono text-[10px] text-ink/60">@sithum · Author</p>
            </div>
          </div>
          <span className="h-2.5 w-2.5 rounded-full border border-ink bg-emerald-400" />
        </div>
        <p className="mt-3 text-xs font-bold text-ink/80">Writing about React, Tailwind, and Sinhala web typography.</p>
      </fm.div>
    </div>
  )),
  "pricing-card": makeConfig("Pricing Card", "Plan cards with Monthly/Yearly billing toggle and LKR pricing.", "PricingCard", () => <PricingCardPreview />),
  "testimonial-card": makeConfig("Testimonial Card", "Quote and avatar testimonial cards.", "TestimonialCard", () => (
    <div className="grid gap-4 md:grid-cols-2">
      <fm.div whileHover={{ y: -4 }} className="border-2 border-ink bg-emerald-200 p-5 shadow-[4px_4px_0_0_#0a0a0a]">
        <div className="mb-2 flex gap-0.5 text-amber-500">
          {[1, 2, 3, 4, 5].map((i) => <Star key={i} className="h-3.5 w-3.5 fill-current" />)}
        </div>
        <p className="text-sm font-black">&ldquo;Sero UI cut our build time in half — Sinhala typography works out of the box.&rdquo;</p>
        <p className="mt-3 font-mono text-xs font-bold">— Dilshan, CTO at LankaPay</p>
      </fm.div>
      <fm.div whileHover={{ y: -4 }} className="flex flex-col justify-between border-2 border-ink bg-sky-200 p-5 shadow-[4px_4px_0_0_#0a0a0a]">
        <p className="text-sm font-black">&ldquo;The AI .md skill tabs let our team ship consistent brutalist pages in minutes.&rdquo;</p>
        <div className="mt-3 flex items-center gap-2">
          <span className="grid h-7 w-7 place-items-center rounded-full border-2 border-ink bg-white text-xs font-black">A</span>
          <span className="font-mono text-xs font-bold">Amaya · Product Lead</span>
        </div>
      </fm.div>
    </div>
  )),
  "feature-card": makeConfig("Feature Card", "Icon, numbered, and badged feature highlight cards.", "FeatureCard", () => (
    <div className="grid gap-4 md:grid-cols-3">
      <fm.div whileHover={{ y: -4 }} className="border-2 border-ink bg-violet-200 p-4 shadow-[4px_4px_0_0_#0a0a0a]">
        <Sparkles className="h-6 w-6" />
        <h3 className="mt-2 font-black">AI-Native Specs</h3>
        <p className="mt-1 text-xs font-bold text-ink/75">Copyable .md skill file on every page.</p>
      </fm.div>
      <fm.div whileHover={{ y: -4 }} className="border-2 border-ink bg-amber-200 p-4 shadow-[4px_4px_0_0_#0a0a0a]">
        <span className="border-2 border-ink bg-white px-2 py-0.5 font-mono text-xs font-black">02</span>
        <h3 className="mt-2 font-black">Zero Config</h3>
        <p className="mt-1 text-xs font-bold text-ink/75">Drop into Next.js + Tailwind v4.</p>
      </fm.div>
      <fm.div whileHover={{ y: -4 }} className="border-2 border-ink bg-emerald-200 p-4 shadow-[4px_4px_0_0_#0a0a0a]">
        <span className="border border-ink bg-lime px-1.5 py-0.5 font-mono text-[10px] font-black">SINHALA</span>
        <h3 className="mt-2 font-black">Grapheme Safe</h3>
        <p className="mt-1 text-xs font-bold text-ink/75">No clipped vowel signs or broken joins.</p>
      </fm.div>
    </div>
  )),
  "stat-card": makeConfig("Stat Card", "KPI metric cards with trend indicators.", "StatCard", () => (
    <div className="grid gap-4 sm:grid-cols-3">
      {[
        { label: "Monthly Revenue", val: "LKR 1.4M", trend: "+18.4%", bg: "bg-amber-200" },
        { label: "Active Users", val: "2,840", trend: "+12.1%", bg: "bg-sky-200" },
        { label: "Uptime", val: "99.98%", trend: "SLA", bg: "bg-emerald-200" },
      ].map((s) => (
        <fm.div key={s.label} whileHover={{ y: -4 }} className={`border-2 border-ink ${s.bg} p-4 shadow-[4px_4px_0_0_#0a0a0a]`}>
          <p className="font-mono text-[10px] font-bold uppercase text-ink/70">{s.label}</p>
          <p className="mt-1 text-2xl font-black">{s.val}</p>
          <span className="mt-2 inline-flex items-center gap-1 border border-ink bg-white px-1.5 py-0.5 font-mono text-[10px] font-black">
            <TrendingUp className="h-3 w-3" /> {s.trend}
          </span>
        </fm.div>
      ))}
    </div>
  )),
  "blog-article-card": makeConfig("Blog / Article Card", "Featured cover-top card and horizontal compact list post.", "BlogCard", () => (
    <div className="grid items-start gap-4 md:grid-cols-2">
      <fm.div whileHover={{ y: -4 }} className="overflow-hidden border-2 border-ink bg-white shadow-[4px_4px_0_0_#0a0a0a]">
        <div className="grid h-24 place-items-center border-b-2 border-ink bg-sky-300 font-mono text-xs font-black">COVER IMAGE</div>
        <div className="p-4">
          <span className="border border-ink bg-lime px-2 py-0.5 font-mono text-[10px] font-black">ENGINEERING</span>
          <h3 className="mt-2 text-base font-black">Grapheme-Safe Sinhala Animations</h3>
          <p className="mt-1 font-mono text-xs text-ink/60">Dec 16, 2026 · 4 min read</p>
        </div>
      </fm.div>
      <fm.div whileHover={{ y: -4 }} className="flex items-center gap-3 border-2 border-ink bg-rose-100 p-3 shadow-[4px_4px_0_0_#0a0a0a]">
        <div className="grid h-20 w-20 shrink-0 place-items-center border-2 border-ink bg-saffron font-mono text-[10px] font-black">POST</div>
        <div>
          <span className="font-mono text-[10px] font-black uppercase text-ink/60">Design · 3 min</span>
          <h3 className="mt-0.5 text-sm font-black">Why Lanka Brutal Works for SaaS</h3>
          <p className="mt-1 text-xs font-bold underline underline-offset-2">Read article →</p>
        </div>
      </fm.div>
    </div>
  )),
  "service-card": makeConfig("Service Card", "Business service tiles with icons, pricing, and CTAs.", "ServiceCard", () => (
    <div className="grid gap-4 md:grid-cols-3">
      {[
        { title: "Web Engineering", desc: "Next.js + Tailwind systems.", price: "From LKR 85k", bg: "bg-cyan-200" },
        { title: "UI / UX Design", desc: "Design systems & prototypes.", price: "From LKR 45k", bg: "bg-amber-200" },
        { title: "AI Automation", desc: "Custom agent workflows.", price: "From LKR 60k", bg: "bg-violet-200" },
      ].map((s) => (
        <fm.div key={s.title} whileHover={{ y: -4 }} className={`border-2 border-ink ${s.bg} p-4 shadow-[4px_4px_0_0_#0a0a0a]`}>
          <p className="font-black">{s.title}</p>
          <p className="mt-1 text-xs font-bold text-ink/75">{s.desc}</p>
          <p className="mt-3 inline-block border border-ink bg-white px-2 py-0.5 font-mono text-[10px] font-black">{s.price}</p>
        </fm.div>
      ))}
    </div>
  )),
  "menu-item-card": makeConfig("Menu Item Card", "Restaurant menu items with LKR prices and dietary badges.", "MenuItemCard", () => (
    <div className="grid gap-3 md:grid-cols-2">
      {[
        { name: "Chicken Kottu (කොත්තු)", price: "LKR 1,250", tag: "SPICY", tagBg: "bg-rose-300", bg: "bg-amber-100" },
        { name: "String Hoppers + Curry", price: "LKR 780", tag: "VEG", tagBg: "bg-emerald-300", bg: "bg-sky-100" },
      ].map((m) => (
        <fm.div key={m.name} whileHover={{ y: -3 }} className={`flex items-center justify-between border-2 border-ink ${m.bg} p-4 shadow-[4px_4px_0_0_#0a0a0a]`}>
          <div>
            <span className={`border border-ink ${m.tagBg} px-1.5 py-0.5 font-mono text-[9px] font-black`}>{m.tag}</span>
            <p className="mt-1 font-black">{m.name}</p>
          </div>
          <span className="font-mono text-sm font-black">{m.price}</span>
        </fm.div>
      ))}
    </div>
  )),
  "review-card": makeConfig("Review Card", "Verified customer reviews with star ratings.", "ReviewCard", () => (
    <div className="grid gap-4 md:grid-cols-2">
      {[
        { name: "Tharindu · Kandy", text: "Fast delivery to Kandy and great packaging!", bg: "bg-white" },
        { name: "Malsha · Galle", text: "Authentic Ceylon tea aroma — ordering again.", bg: "bg-emerald-100" },
      ].map((r) => (
        <fm.div key={r.name} whileHover={{ y: -3 }} className={`border-2 border-ink ${r.bg} p-4 shadow-[4px_4px_0_0_#0a0a0a]`}>
          <div className="flex gap-0.5 text-amber-400">
            {[1, 2, 3, 4, 5].map((i) => <Star key={i} className="h-4 w-4 fill-current" />)}
          </div>
          <p className="mt-2 text-xs font-bold">{r.text}</p>
          <p className="mt-2 font-mono text-[10px] font-bold text-ink/60">{r.name}</p>
        </fm.div>
      ))}
    </div>
  )),
  "bento-grid": makeConfig("Bento Grid", "Asymmetric multi-tile grid layout.", "BentoGrid", () => (
    <div className="grid grid-cols-3 gap-3">
      <fm.div whileHover={{ y: -3 }} className="col-span-2 border-2 border-ink bg-sky-300 p-4 font-black shadow-[3px_3px_0_0_#0a0a0a]">Featured Tile</fm.div>
      <fm.div whileHover={{ y: -3 }} className="border-2 border-ink bg-rose-300 p-4 font-black shadow-[3px_3px_0_0_#0a0a0a]">Metric</fm.div>
      <fm.div whileHover={{ y: -3 }} className="border-2 border-ink bg-emerald-300 p-4 font-black shadow-[3px_3px_0_0_#0a0a0a]">Tag</fm.div>
      <fm.div whileHover={{ y: -3 }} className="col-span-2 border-2 border-ink bg-violet-300 p-4 font-black shadow-[3px_3px_0_0_#0a0a0a]">Wide Tile</fm.div>
    </div>
  )),
  hero: makeConfig("Hero", "Centered and split two-column brutalist hero sections.", "Hero", () => (
    <div className="space-y-4">
      <fm.div whileHover={{ y: -3 }} className="border-2 border-ink bg-saffron p-6 shadow-[4px_4px_0_0_#0a0a0a]">
        <h2 className="text-2xl font-black">Build Bold Sri Lankan Web Apps</h2>
        <p className="mt-1 text-xs font-bold text-ink/80">Brutalist React components with native Sinhala support.</p>
      </fm.div>
      <div className="grid gap-4 border-2 border-ink bg-sky-200 p-5 shadow-[4px_4px_0_0_#0a0a0a] sm:grid-cols-2">
        <div>
          <span className="border border-ink bg-lime px-1.5 py-0.5 font-mono text-[10px] font-black">SPLIT HERO</span>
          <h3 className="mt-2 text-lg font-black">Ship 2x Faster with AI</h3>
        </div>
        <div className="grid place-items-center border-2 border-ink bg-white p-4 font-mono text-xs font-black">VISUAL PREVIEW</div>
      </div>
    </div>
  )),
  section: makeConfig("Section", "Consistent vertical spacing and tinted section bands.", "Section", () => (
    <div className="space-y-3">
      <div className="border-2 border-ink bg-paper p-4 text-center font-mono text-xs font-bold">Default Section (bg-paper)</div>
      <div className="border-2 border-ink bg-emerald-200 p-4 text-center font-mono text-xs font-bold">Tinted Section (bg-emerald-200)</div>
    </div>
  )),
  container: makeConfig("Container", "Responsive max-width page containers (sm, md, lg).", "Container", () => (
    <div className="space-y-2.5">
      <div className="mx-auto max-w-xs border-2 border-ink bg-rose-200 p-2.5 text-center font-mono text-xs font-bold">max-w-xs (Compact)</div>
      <div className="mx-auto max-w-md border-2 border-ink bg-sky-200 p-2.5 text-center font-mono text-xs font-bold">max-w-md (Standard)</div>
      <div className="mx-auto max-w-2xl border-2 border-ink bg-emerald-200 p-2.5 text-center font-mono text-xs font-bold">max-w-2xl (Wide)</div>
    </div>
  )),
  "grid-stack-flex": makeConfig("Grid / Stack / Flex", "Layout primitives with typed gap and alignment props.", "GridStack", () => (
    <div className="grid grid-cols-3 gap-2">
      {["bg-sky-200", "bg-emerald-200", "bg-violet-200"].map((bg, i) => (
        <div key={i} className={`border-2 border-ink ${bg} p-3 text-center font-mono text-xs font-black`}>Col {i + 1}</div>
      ))}
    </div>
  )),
  masonry: makeConfig("Masonry", "Uneven-height multi-column card layout.", "Masonry", () => (
    <div className="columns-2 gap-3 space-y-3 sm:columns-3">
      <div className="h-20 border-2 border-ink bg-rose-200 p-2 font-mono text-xs font-bold">Card A</div>
      <div className="h-28 border-2 border-ink bg-sky-200 p-2 font-mono text-xs font-bold">Card B</div>
      <div className="h-16 border-2 border-ink bg-emerald-200 p-2 font-mono text-xs font-bold">Card C</div>
    </div>
  )),
  gallery: makeConfig("Gallery", "Filterable image grid with lightbox support.", "Gallery", () => (
    <div className="grid grid-cols-3 gap-2">
      {["bg-amber-200", "bg-sky-200", "bg-rose-200"].map((bg, i) => (
        <fm.div key={i} whileHover={{ scale: 1.03 }} className={`grid h-20 place-items-center border-2 border-ink ${bg} font-mono text-xs font-black`}>
          IMG 0{i + 1}
        </fm.div>
      ))}
    </div>
  )),
  "carousel-slider": makeConfig("Carousel / Slider", "Spring-animated slide carousel with prev/next arrows and dots.", "Carousel", () => <CarouselPreview />),
  accordion: makeConfig("Accordion", "Expandable FAQ panels with animated height.", "Accordion", () => <AccordionPreview />),
  collapsible: makeConfig("Collapsible", "Simple toggleable content disclosure.", "Collapsible", () => <AccordionPreview />),
  "tabs-content-panels": makeConfig("Tabs Content Panels", "Animated content panels paired with navigation tabs.", "TabsPanels", () => (
    <div className="border-2 border-ink bg-paper p-4 text-xs font-bold shadow-[3px_3px_0_0_#0a0a0a]">
      Active panel content synced with Tabs.
    </div>
  )),
  "timeline": makeConfig("Timeline", "Vertical order tracking and horizontal milestone timeline.", "Timeline", () => (
    <div className="space-y-6">
      <div className="space-y-3 border-l-2 border-ink pl-4 text-xs font-bold">
        <div><span className="border border-ink bg-emerald-300 px-1.5 py-0.5 font-mono text-[10px]">DONE</span> Order placed</div>
        <div><span className="border border-ink bg-sky-300 px-1.5 py-0.5 font-mono text-[10px]">NOW</span> Out for delivery in Colombo</div>
      </div>
      <div className="grid grid-cols-3 gap-2 border-t-2 border-ink pt-3 text-center font-mono text-[10px] font-black">
        <div className="border-2 border-ink bg-emerald-200 p-2">Q1 · Core</div>
        <div className="border-2 border-ink bg-saffron p-2">Q2 · Sinhala</div>
        <div className="border-2 border-ink bg-paper p-2">Q3 · CLI</div>
      </div>
    </div>
  )),
  table: makeConfig("Table", "Brutalist data table with sticky header and crisp row dividers.", "Table", () => (
    <table className="w-full border-2 border-ink text-left text-xs font-bold">
      <thead className="border-b-2 border-ink bg-sky-200 font-mono uppercase">
        <tr><th className="p-2">Order</th><th className="p-2">Amount</th><th className="p-2">Status</th></tr>
      </thead>
      <tbody className="divide-y divide-ink/20 bg-white">
        <tr><td className="p-2">#1042</td><td className="p-2">LKR 4,500</td><td className="p-2">Paid</td></tr>
        <tr><td className="p-2">#1043</td><td className="p-2">LKR 1,200</td><td className="p-2">Pending</td></tr>
      </tbody>
    </table>
  )),
  "data-list": makeConfig("Data List", "Key-value table rows and 2-column metadata cards.", "DataList", () => (
    <div className="grid gap-4 md:grid-cols-2">
      <dl className="divide-y-2 divide-ink/15 border-2 border-ink bg-white text-xs font-bold shadow-[3px_3px_0_0_#0a0a0a]">
        <div className="flex justify-between p-2.5"><dt className="text-ink/60">Plan</dt><dd>Pro Annual</dd></div>
        <div className="flex justify-between p-2.5"><dt className="text-ink/60">Currency</dt><dd>LKR (Rs.)</dd></div>
      </dl>
      <div className="grid grid-cols-2 gap-2 text-xs font-bold">
        <div className="border-2 border-ink bg-sky-100 p-2.5"><p className="font-mono text-[10px] text-ink/60">REGION</p><p>Colombo</p></div>
        <div className="border-2 border-ink bg-emerald-100 p-2.5"><p className="font-mono text-[10px] text-ink/60">STATUS</p><p>Verified</p></div>
      </div>
    </div>
  )),
  "avatar-avatar-group": makeConfig("Avatar / Avatar Group", "Sizes, status dots, and stacked overlap avatar groups.", "AvatarGroup", () => (
    <div className="flex flex-wrap items-center gap-6">
      <div className="flex items-end gap-2">
        <span className="grid h-8 w-8 place-items-center rounded-full border-2 border-ink bg-amber-300 font-mono text-[10px] font-black">SM</span>
        <span className="relative grid h-11 w-11 place-items-center rounded-full border-2 border-ink bg-sky-300 font-mono text-xs font-black">
          MD
          <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-ink bg-emerald-400" />
        </span>
      </div>
      <div className="flex -space-x-2">
        {[
          { l: "K", bg: "bg-sky-300" },
          { l: "N", bg: "bg-rose-300" },
          { l: "D", bg: "bg-emerald-300" },
          { l: "+4", bg: "bg-saffron" },
        ].map((a) => (
          <fm.span
            key={a.l}
            whileHover={{ y: -5, scale: 1.12, zIndex: 10 }}
            transition={{ type: "spring", stiffness: 450, damping: 18 }}
            className={`grid h-10 w-10 cursor-pointer place-items-center rounded-full border-2 border-ink ${a.bg} font-mono text-xs font-black`}
          >
            {a.l}
          </fm.span>
        ))}
      </div>
    </div>
  )),
  "badge-tag-chip": makeConfig("Badge / Tag / Chip", "High-contrast status badges and category chips.", "Badge", () => (
    <div className="flex flex-wrap gap-2 font-mono text-xs font-black">
      {[
        { label: "ACTIVE", bg: "bg-emerald-300", pill: false },
        { label: "BETA", bg: "bg-sky-300", pill: false },
        { label: "SALE", bg: "bg-rose-300", pill: false },
        { label: "NEW", bg: "bg-violet-300", pill: true },
      ].map((b) => (
        <fm.span
          key={b.label}
          whileHover={{ y: -2, scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
          className={`cursor-pointer border-2 border-ink ${b.bg} ${b.pill ? "rounded-full px-3" : "px-2.5"} py-0.5`}
        >
          {b.label}
        </fm.span>
      ))}
    </div>
  )),
  divider: makeConfig("Divider", "Plain, labelled, and dashed section dividers.", "Divider", () => (
    <div className="space-y-4">
      <div className="h-0.5 w-full bg-ink" />
      <div className="flex items-center gap-3">
        <span className="h-0.5 flex-1 bg-ink" />
        <span className="border-2 border-ink bg-saffron px-2 py-0.5 font-mono text-[10px] font-black uppercase">OR</span>
        <span className="h-0.5 flex-1 bg-ink" />
      </div>
      <div className="border-t-2 border-dashed border-ink/50" />
    </div>
  )),
  "aspect-ratio-box": makeConfig("Aspect Ratio Box", "Responsive 16:9, 4:3, and 1:1 media frames.", "AspectRatioBox", () => (
    <div className="grid items-end gap-4 sm:grid-cols-3">
      <div className="grid aspect-video place-items-center border-2 border-ink bg-violet-200 font-mono text-xs font-black shadow-[3px_3px_0_0_#0a0a0a]">16 : 9</div>
      <div className="grid aspect-[4/3] place-items-center border-2 border-ink bg-sky-200 font-mono text-xs font-black shadow-[3px_3px_0_0_#0a0a0a]">4 : 3</div>
      <div className="grid aspect-square max-w-[120px] place-items-center border-2 border-ink bg-emerald-200 font-mono text-xs font-black shadow-[3px_3px_0_0_#0a0a0a]">1 : 1</div>
    </div>
  )),
  "scroll-area": makeConfig("Scroll Area", "Vertical list scroll and horizontal card strip scroll.", "ScrollArea", () => (
    <div className="grid gap-4 md:grid-cols-2">
      <div className="h-24 overflow-y-auto border-2 border-ink bg-paper p-3 text-xs font-bold space-y-2">
        <p>01 — Colombo</p><p>02 — Kandy</p><p>03 — Galle</p><p>04 — Jaffna</p>
      </div>
      <div className="flex gap-2 overflow-x-auto border-2 border-ink bg-paper p-3">
        {["bg-sky-200", "bg-rose-200", "bg-emerald-200", "bg-violet-200"].map((bg, i) => (
          <div key={i} className={`grid h-16 w-24 shrink-0 place-items-center border-2 border-ink ${bg} font-mono text-xs font-black`}>
            Card {i + 1}
          </div>
        ))}
      </div>
    </div>
  )),
  "split-pane-resizable": makeConfig("Split Pane / Resizable", "Horizontal and vertical resizable two-pane layouts.", "SplitPane", () => (
    <div className="grid gap-4 md:grid-cols-2">
      <div className="grid h-24 grid-cols-2 divide-x-4 divide-ink border-2 border-ink shadow-[3px_3px_0_0_#0a0a0a]">
        <div className="grid place-items-center bg-sky-200 font-mono text-xs font-black">Left</div>
        <div className="grid place-items-center bg-amber-200 font-mono text-xs font-black">Right</div>
      </div>
      <div className="grid h-24 grid-rows-2 divide-y-4 divide-ink border-2 border-ink shadow-[3px_3px_0_0_#0a0a0a]">
        <div className="grid place-items-center bg-emerald-200 font-mono text-xs font-black">Top Pane</div>
        <div className="grid place-items-center bg-violet-200 font-mono text-xs font-black">Bottom Pane</div>
      </div>
    </div>
  )),
  "sticky-header-footer": makeConfig("Sticky Header / Footer", "App shell and modal sheet with pinned header/footer.", "StickyShell", () => (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="flex h-32 flex-col justify-between border-2 border-ink bg-white shadow-[3px_3px_0_0_#0a0a0a]">
        <div className="border-b-2 border-ink bg-saffron px-3 py-1 font-mono text-[10px] font-black">STICKY HEADER</div>
        <div className="px-3 text-xs font-bold text-ink/60">Scrollable body</div>
        <div className="border-t-2 border-ink bg-emerald-200 px-3 py-1 font-mono text-[10px] font-black">STICKY FOOTER</div>
      </div>
      <div className="flex h-32 flex-col justify-between border-2 border-ink bg-paper shadow-[3px_3px_0_0_#0a0a0a]">
        <div className="border-b-2 border-ink bg-sky-300 px-3 py-1 font-mono text-[10px] font-black">MODAL HEADER</div>
        <div className="px-3 text-xs font-bold text-ink/60">Form fields...</div>
        <div className="flex justify-end gap-2 border-t-2 border-ink bg-white px-3 py-1 font-mono text-[10px] font-black">
          <span>Cancel</span><span className="text-sky-700">Save</span>
        </div>
      </div>
    </div>
  )),
  "page-layouts": makeConfig("Page Layouts", "Ready-made shells for Landing, Docs, Dashboard, and Auth.", "PageLayout", () => (
    <div className="grid gap-3 font-mono text-[10px] font-black sm:grid-cols-4">
      <div className="border-2 border-ink bg-sky-200 p-4 text-center shadow-[3px_3px_0_0_#0a0a0a]">Landing</div>
      <div className="border-2 border-ink bg-emerald-200 p-4 text-center shadow-[3px_3px_0_0_#0a0a0a]">Docs Shell</div>
      <div className="border-2 border-ink bg-violet-200 p-4 text-center shadow-[3px_3px_0_0_#0a0a0a]">Dashboard</div>
      <div className="border-2 border-ink bg-rose-200 p-4 text-center shadow-[3px_3px_0_0_#0a0a0a]">Auth Split</div>
    </div>
  )),
};

export function CardsLayoutDocPageClient({ slug }: { slug: string }) {
  const config = cardsLayoutCatalog[slug];
  if (!config) return null;
  return <NavDocTemplate {...config} />;
}
