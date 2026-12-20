"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion as m } from "motion/react";
import {
  Bell,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  TrendingUp,
} from "lucide-react";
import {
  LKRDisplay,
  NICInput,
  SLDistrictSelect,
  SLPhoneInput,
  SinglishInput,
} from "@/components/sero/l10n";
import type { SeroLocale } from "@/lib/sero/l10n";

type Period = "7D" | "30D" | "1Y";

const CHART_DATA: Record<
  Period,
  {
    total: number;
    growth: string;
    orders: number;
    bars: { label: string; pct: number; val: number }[];
  }
> = {
  "7D": {
    total: 482500,
    growth: "+14.2%",
    orders: 194,
    bars: [
      { label: "Mon", pct: 48, val: 54000 },
      { label: "Tue", pct: 62, val: 68500 },
      { label: "Wed", pct: 55, val: 61000 },
      { label: "Thu", pct: 78, val: 84000 },
      { label: "Fri", pct: 92, val: 98000 },
      { label: "Sat", pct: 68, val: 72000 },
      { label: "Sun", pct: 42, val: 45000 },
    ],
  },
  "30D": {
    total: 2450000,
    growth: "+22.8%",
    orders: 1284,
    bars: [
      { label: "W1", pct: 56, val: 490000 },
      { label: "W2", pct: 72, val: 610000 },
      { label: "W3", pct: 65, val: 560000 },
      { label: "W4", pct: 95, val: 790000 },
    ],
  },
  "1Y": {
    total: 18900000,
    growth: "+41.5%",
    orders: 9420,
    bars: [
      { label: "Q1", pct: 52, val: 3600000 },
      { label: "Q2", pct: 68, val: 4400000 },
      { label: "Q3", pct: 79, val: 5100000 },
      { label: "Q4", pct: 96, val: 5800000 },
    ],
  },
};

type Product = {
  id: string;
  name: string;
  siName: string;
  taName: string;
  origin: string;
  price: number;
  tag: string;
  image: string;
  alt: string;
};

const PRODUCTS: Product[] = [
  {
    id: "tea",
    name: "Nuwara Eliya Silver Tips",
    siName: "නුවරඑළිය සිල්වර් ටිප්ස් තේ",
    taName: "நுவரெலியா சில்வர் டிப்ஸ் தேயிலை",
    origin: "Single Estate · 250g",
    price: 3450,
    tag: "Nuwara Eliya",
    image: "/images/landing/ceylon-tea.jpg",
    alt: "Ceylon Silver Tips tea tin and porcelain tasting cup in Nuwara Eliya morning light",
  },
  {
    id: "handloom",
    name: "Kandy Handloom Tote",
    siName: "මහනුවර අත්යන්ත්‍ර බෑගය",
    taName: "கண்டி கைத்தறி பை",
    origin: "100% Cotton · Artisan",
    price: 4800,
    tag: "Kandy",
    image: "/images/landing/kandy-handloom.jpg",
    alt: "Handwoven Sri Lankan cotton tote bag with saffron and terracotta stripes",
  },
  {
    id: "ceramic",
    name: "Galle Stoneware Pour-Over",
    siName: "ගාල්ල සෙරමික් කෝපි කට්ටලය",
    taName: "காலி பீங்கான் காபி செட்",
    origin: "Kiln Fired · Matte Ink",
    price: 6200,
    tag: "Galle",
    image: "/images/landing/galle-ceramic.jpg",
    alt: "Matte charcoal stoneware pour-over coffee carafe crafted in Galle",
  },
];

const FAQ_ITEMS = [
  {
    q: "Does it work with Tailwind CSS v4?",
    a: "Every theme runs on CSS custom properties (--sero-*) with no runtime style engine.",
  },
  {
    q: "How does Sinhala and Tamil text stay intact?",
    a: "Text reveals segment by grapheme cluster with Intl.Segmenter and preserve ZWJ conjuncts like ශ්‍රී and ක්‍ර.",
  },
  {
    q: "How do coding agents use Sero UI?",
    a: "Run npx sero-ui init to write SKILL.md, AGENTS.md, and llms.txt into your project.",
  },
];

const MINI_FONTS: Record<
  "si" | "ta",
  { label: string; className: string; sample: string }[]
> = {
  si: [
    { label: "WARNA", className: "font-sinhala-warna", sample: "ශ්‍රී ලංකාව" },
    { label: "Stick No Bills", className: "font-sinhala-stencil", sample: "ශ්‍රී ලංකාව" },
    { label: "Gemunu Libre", className: "font-sinhala-display", sample: "ශ්‍රී ලංකාව" },
    { label: "Abhaya Libre", className: "font-sinhala-abhaya", sample: "ශ්‍රී ලංකාව" },
    { label: "Yaldevi", className: "font-sinhala-yaldevi", sample: "ශ්‍රී ලංකාව" },
    { label: "AF Sandarenu", className: "font-sinhala-sandarenu", sample: "ශ්‍රී ලංකාව" },
  ],
  ta: [
    { label: "Baloo Thambi 2", className: "font-tamil-display", sample: "ஸ்ரீ லங்கா" },
    { label: "Arima", className: "font-tamil-arima", sample: "ஸ்ரீ லங்கா" },
    { label: "Anek Tamil", className: "font-tamil-anek", sample: "ஸ்ரீ லங்கா" },
    { label: "Kavivanar", className: "font-tamil-kavivanar", sample: "ஸ்ரீ லங்கா" },
    { label: "Noto Serif", className: "font-tamil-serif", sample: "ஸ்ரீ லங்கா" },
  ],
};

export function LandingShowcase({ locale }: { locale: SeroLocale }) {
  const [period, setPeriod] = useState<Period>("30D");
  const [hoveredBar, setHoveredBar] = useState<number | null>(null);

  const [slide, setSlide] = useState(0);
  const [cart, setCart] = useState<{ product: Product; qty: number }[]>([
    { product: PRODUCTS[0], qty: 1 },
    { product: PRODUCTS[1], qty: 1 },
  ]);

  const [activeTab, setActiveTab] = useState<"Overview" | "Themes" | "Specs">(
    "Overview",
  );
  const [notifyOn, setNotifyOn] = useState(true);
  const [openFaq, setOpenFaq] = useState<number>(0);
  const [toasts, setToasts] = useState<{ id: number; text: string }[]>([]);

  const [singlishRaw, setSinglishRaw] = useState("kasun perera");
  const [nic, setNic] = useState("951234567V");
  const [phone, setPhone] = useState("77 123 4567");
  const [district, setDistrict] = useState("LK-11");

  const [fontScript, setFontScript] = useState<"si" | "ta">("si");
  const [fontIdx, setFontIdx] = useState(0);

  const pushToast = (text: string) => {
    const id = Date.now();
    setToasts((prev) => [...prev.slice(-2), { id, text }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2600);
  };

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id ? { ...i, qty: i.qty + 1 } : i,
        );
      }
      return [...prev, { product, qty: 1 }];
    });
    pushToast(`Added ${product.name}`);
  };

  const updateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === id
            ? { ...item, qty: Math.max(0, item.qty + delta) }
            : item,
        )
        .filter((item) => item.qty > 0),
    );
  };

  const chart = CHART_DATA[period];
  const activeProduct = PRODUCTS[slide];
  const cartSubtotal = cart.reduce(
    (sum, item) => sum + item.product.price * item.qty,
    0,
  );
  const deliveryFee = cartSubtotal > 0 ? (district === "LK-11" ? 350 : 650) : 0;
  const cartTotal = cartSubtotal + deliveryFee;

  const currentMiniFonts = MINI_FONTS[fontScript];
  const activeMiniFont = currentMiniFonts[fontIdx % currentMiniFonts.length];

  const cardStyle = {
    borderWidth: "var(--sero-border-width)",
    borderColor: "var(--sero-border-color)",
    borderRadius: "var(--sero-radius-card)",
    backgroundColor: "var(--sero-bg-surface)",
    boxShadow: "var(--sero-shadow-card)",
  };

  const subtleBoxStyle = {
    borderWidth: "1px",
    borderColor: "var(--sero-hairline-color)",
    borderRadius: "var(--sero-radius-control)",
    backgroundColor: "var(--sero-bg-subtle)",
  };

  const controlBoxStyle = {
    borderWidth: "var(--sero-border-width)",
    borderColor: "var(--sero-border-color)",
    borderRadius: "var(--sero-radius-control)",
    backgroundColor: "var(--sero-bg-subtle)",
  };

  const accentBtnStyle = {
    borderWidth: "var(--sero-border-width)",
    borderColor: "var(--sero-border-color)",
    borderRadius: "var(--sero-radius-control)",
    backgroundColor: "var(--sero-accent)",
    color: "var(--sero-accent-fg)",
    boxShadow: "var(--sero-shadow-accent)",
  };

  const productTitle = (p: Product) =>
    locale === "si" ? p.siName : locale === "ta" ? p.taName : p.name;

  return (
    <>
      <div className="grid gap-5 lg:grid-cols-12">
        {/* 1. Revenue Dashboard (5 cols) */}
        <div
          data-doodle="card"
          style={cardStyle}
          className="flex flex-col gap-4 border p-5 lg:col-span-5"
        >
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <p
                style={{ color: "var(--sero-fg-muted)" }}
                className="text-xs font-medium"
              >
                Revenue
              </p>
              <div className="mt-1 flex items-baseline gap-2.5">
                <p className="text-2xl font-black tracking-tight sm:text-3xl">
                  <LKRDisplay
                    amount={chart.total}
                    locale={locale}
                    compact={period === "1Y"}
                    decimals={0}
                    animate
                  />
                </p>
                <span
                  style={{
                    backgroundColor: "var(--sero-success)",
                    color: "var(--sero-success-fg)",
                    borderRadius: "var(--sero-radius-control)",
                  }}
                  className="inline-flex items-center gap-0.5 px-2 py-0.5 font-mono text-[10px] font-bold"
                >
                  <TrendingUp className="h-3 w-3" />
                  {chart.growth}
                </span>
              </div>
            </div>

            <div
              role="group"
              aria-label="Chart timeframe"
              style={controlBoxStyle}
              className="inline-flex border p-0.5"
            >
              {(["7D", "30D", "1Y"] as const).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPeriod(p)}
                  style={
                    period === p
                      ? {
                          backgroundColor: "var(--sero-accent)",
                          color: "var(--sero-accent-fg)",
                          borderRadius:
                            "max(0px, calc(var(--sero-radius-control) - 2px))",
                        }
                      : { color: "var(--sero-fg-primary)" }
                  }
                  className="px-2.5 py-1 font-mono text-[11px] font-bold"
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Bar Chart */}
          <div
            style={subtleBoxStyle}
            className="flex h-40 items-end justify-between gap-2 border px-3 pb-3 pt-6"
          >
            {chart.bars.map((bar, idx) => {
              const isHovered = hoveredBar === idx;
              return (
                <button
                  key={`${period}-${bar.label}`}
                  type="button"
                  onMouseEnter={() => setHoveredBar(idx)}
                  onMouseLeave={() => setHoveredBar(null)}
                  onFocus={() => setHoveredBar(idx)}
                  onBlur={() => setHoveredBar(null)}
                  aria-label={`${bar.label}: ${bar.val.toLocaleString("en-LK")} LKR`}
                  className="group relative flex h-full flex-1 flex-col items-center justify-end gap-1.5"
                >
                  {isHovered && (
                    <span
                      style={{
                        backgroundColor: "var(--sero-fg-primary)",
                        color: "var(--sero-bg-surface)",
                        borderRadius: "var(--sero-radius-control)",
                      }}
                      className="pointer-events-none absolute -top-6 whitespace-nowrap px-1.5 py-0.5 font-mono text-[9px] font-bold tabular-nums"
                    >
                      {(bar.val / 1000).toFixed(0)}k
                    </span>
                  )}
                  <m.span
                    initial={{ height: 0 }}
                    animate={{ height: `${bar.pct}%` }}
                    transition={{ type: "spring", stiffness: 320, damping: 26 }}
                    style={{
                      backgroundColor: isHovered
                        ? "var(--sero-accent)"
                        : "var(--sero-fg-primary)",
                      opacity: isHovered ? 1 : 0.78,
                      borderRadius: "var(--sero-radius-control)",
                    }}
                    className="w-full max-w-9 transition-colors"
                  />
                  <span
                    style={{ color: "var(--sero-fg-muted)" }}
                    className="font-mono text-[10px] font-semibold"
                  >
                    {bar.label}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            style={{ borderColor: "var(--sero-hairline-color)" }}
            className="grid grid-cols-3 gap-2.5 border-t border-dashed pt-3"
          >
            {[
              { label: "Orders", value: chart.orders.toLocaleString("en-LK") },
              { label: "Fulfilled", value: "98.4%" },
              { label: "Avg order", value: "LKR 3.8k" },
            ].map((stat) => (
              <div key={stat.label} style={subtleBoxStyle} className="border p-2.5">
                <p
                  style={{ color: "var(--sero-fg-muted)" }}
                  className="text-[11px] font-medium"
                >
                  {stat.label}
                </p>
                <p className="mt-0.5 text-sm font-bold tabular-nums">
                  {stat.value}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Product Carousel (4 cols) */}
        <div
          data-doodle="card"
          style={cardStyle}
          className="flex flex-col justify-between gap-4 border p-5 lg:col-span-4"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm font-bold tracking-tight">Featured</span>
            <div className="inline-flex gap-1.5">
              <button
                type="button"
                aria-label="Previous product"
                onClick={() =>
                  setSlide((s) => (s - 1 + PRODUCTS.length) % PRODUCTS.length)
                }
                style={subtleBoxStyle}
                className="grid h-8 w-8 place-items-center border transition hover:brightness-95"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next product"
                onClick={() => setSlide((s) => (s + 1) % PRODUCTS.length)}
                style={subtleBoxStyle}
                className="grid h-8 w-8 place-items-center border transition hover:brightness-95"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <m.div
              key={activeProduct.id}
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -14 }}
              transition={{ duration: 0.22 }}
              className="space-y-3"
            >
              <div
                style={{
                  borderWidth: "var(--sero-border-width)",
                  borderColor: "var(--sero-border-color)",
                  borderRadius: "var(--sero-radius-control)",
                }}
                className="relative aspect-[16/10] w-full overflow-hidden border"
              >
                <Image
                  src={activeProduct.image}
                  alt={activeProduct.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 hover:scale-[1.04]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                <div className="relative flex h-full flex-col justify-between p-3.5 text-white">
                  <span
                    style={{
                      backgroundColor: "var(--sero-accent)",
                      color: "var(--sero-accent-fg)",
                      borderRadius: "var(--sero-radius-control)",
                    }}
                    className="w-fit px-2 py-0.5 text-[11px] font-bold"
                  >
                    {activeProduct.tag}
                  </span>
                  <div>
                    <p className="text-[11px] text-white/85">
                      {activeProduct.origin}
                    </p>
                    <p lang={locale} className="text-base font-bold leading-snug sm:text-lg">
                      {productTitle(activeProduct)}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3">
                <p className="text-xl font-black">
                  <LKRDisplay amount={activeProduct.price} locale={locale} />
                </p>
                <button
                  type="button"
                  onClick={() => addToCart(activeProduct)}
                  style={accentBtnStyle}
                  className="inline-flex min-h-9 items-center gap-1.5 border px-3.5 py-1.5 text-xs font-bold transition hover:brightness-95 active:translate-x-[2px] active:translate-y-[2px]"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add to cart
                </button>
              </div>
            </m.div>
          </AnimatePresence>

          <div className="flex items-center gap-1.5 pt-1">
            {PRODUCTS.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                aria-label={`Slide ${idx + 1}: ${p.name}`}
                onClick={() => setSlide(idx)}
                style={{
                  backgroundColor:
                    slide === idx
                      ? "var(--sero-accent)"
                      : "var(--sero-bg-subtle)",
                  borderColor: "var(--sero-border-color)",
                }}
                className={`h-2.5 rounded-full border transition-all ${
                  slide === idx ? "w-7" : "w-2.5"
                }`}
              />
            ))}
          </div>
        </div>

        {/* 3. Shopping Cart (3 cols) */}
        <div
          data-doodle="card"
          style={cardStyle}
          className="flex flex-col justify-between gap-3 border p-5 lg:col-span-3"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-sm font-bold tracking-tight">
              <ShoppingBag className="h-4 w-4" />
              Cart ({cart.reduce((s, i) => s + i.qty, 0)})
            </span>
            {cart.length === 0 && (
              <button
                type="button"
                onClick={() => addToCart(PRODUCTS[0])}
                className="text-xs font-semibold underline"
              >
                Reset
              </button>
            )}
          </div>

          <div className="space-y-2">
            {cart.length === 0 ? (
              <p
                style={{ color: "var(--sero-fg-muted)" }}
                className="py-6 text-center text-xs"
              >
                Your cart is empty.
              </p>
            ) : (
              cart.map(({ product, qty }) => (
                <div
                  key={product.id}
                  style={subtleBoxStyle}
                  className="flex items-center justify-between gap-2 border px-2.5 py-2"
                >
                  <div className="min-w-0">
                    <p
                      lang={locale}
                      className="truncate text-xs font-semibold leading-tight"
                    >
                      {productTitle(product)}
                    </p>
                    <p
                      style={{ color: "var(--sero-fg-muted)" }}
                      className="font-mono text-[10px] tabular-nums"
                    >
                      <LKRDisplay
                        amount={product.price * qty}
                        locale={locale}
                        decimals={0}
                      />
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-1">
                    <button
                      type="button"
                      aria-label={`Decrease ${product.name}`}
                      onClick={() => updateQty(product.id, -1)}
                      style={{
                        borderColor: "var(--sero-hairline-color)",
                        backgroundColor: "var(--sero-bg-surface)",
                      }}
                      className="grid h-6 w-6 place-items-center border"
                    >
                      {qty === 1 ? (
                        <Trash2 className="h-3 w-3" />
                      ) : (
                        <Minus className="h-3 w-3" />
                      )}
                    </button>
                    <span className="w-4 text-center font-mono text-xs font-bold tabular-nums">
                      {qty}
                    </span>
                    <button
                      type="button"
                      aria-label={`Increase ${product.name}`}
                      onClick={() => updateQty(product.id, 1)}
                      style={{
                        borderColor: "var(--sero-hairline-color)",
                        backgroundColor: "var(--sero-bg-surface)",
                      }}
                      className="grid h-6 w-6 place-items-center border"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          <div
            style={{ borderColor: "var(--sero-hairline-color)" }}
            className="space-y-2.5 border-t border-dashed pt-3"
          >
            <div className="flex items-center justify-between text-xs">
              <span style={{ color: "var(--sero-fg-muted)" }}>
                Total (incl. delivery)
              </span>
              <span className="text-base font-black">
                <LKRDisplay amount={cartTotal} locale={locale} animate />
              </span>
            </div>
            <button
              type="button"
              disabled={cart.length === 0}
              onClick={() =>
                pushToast(
                  `Order confirmed (${cart.reduce((s, i) => s + i.qty, 0)} items)`,
                )
              }
              style={accentBtnStyle}
              className="w-full border py-2 text-xs font-bold transition hover:brightness-95 disabled:opacity-40"
            >
              Checkout
            </button>
          </div>
        </div>

        {/* 4. Customer Details Form (5 cols) */}
        <div
          data-doodle="card"
          style={cardStyle}
          className="flex flex-col gap-4 border p-5 lg:col-span-5"
        >
          <p className="text-sm font-bold tracking-tight">Customer details</p>

          <SinglishInput
            label="Full name"
            defaultMode={locale === "ta" ? "ta" : "si"}
            value={singlishRaw}
            onValueChange={setSinglishRaw}
          />

          <NICInput value={nic} onValueChange={setNic} locale={locale} />

          <div className="grid gap-3 sm:grid-cols-2">
            <SLPhoneInput value={phone} onValueChange={setPhone} />
            <SLDistrictSelect
              value={district}
              onValueChange={setDistrict}
              locale={locale}
            />
          </div>
        </div>

        {/* 5. Tabs, FAQ & Notifications (4 cols) */}
        <div
          data-doodle="card"
          style={cardStyle}
          className="flex flex-col gap-4 border p-5 lg:col-span-4"
        >
          <div
            role="tablist"
            aria-label="Details"
            style={subtleBoxStyle}
            className="grid grid-cols-3 border p-1"
          >
            {(["Overview", "Themes", "Specs"] as const).map((t) => {
              const active = activeTab === t;
              return (
                <button
                  key={t}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(t)}
                  style={{
                    color: active
                      ? "var(--sero-accent-fg)"
                      : "var(--sero-fg-primary)",
                  }}
                  className="relative py-1.5 text-xs font-semibold"
                >
                  {active && (
                    <m.span
                      layoutId="landing-bento-tab"
                      transition={{
                        type: "spring",
                        stiffness: 460,
                        damping: 32,
                      }}
                      style={{
                        backgroundColor: "var(--sero-accent)",
                        borderRadius:
                          "max(0px, calc(var(--sero-radius-control) - 2px))",
                        boxShadow: "var(--sero-shadow-accent)",
                      }}
                      className="absolute inset-0"
                    />
                  )}
                  <span className="relative z-10">{t}</span>
                </button>
              );
            })}
          </div>

          <div className="space-y-2">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  style={subtleBoxStyle}
                  className="overflow-hidden border"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-2 px-3 py-2 text-left text-xs font-semibold"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 shrink-0 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p
                      style={{
                        color: "var(--sero-fg-muted)",
                        borderColor: "var(--sero-hairline-color)",
                      }}
                      className="border-t border-dashed px-3 py-2 text-xs leading-relaxed"
                    >
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-1">
            <button
              type="button"
              onClick={() => pushToast(`${activeTab} preferences saved`)}
              style={accentBtnStyle}
              className="inline-flex min-h-9 items-center gap-1.5 border px-3 py-1.5 text-xs font-bold transition hover:brightness-95"
            >
              <Bell className="h-3.5 w-3.5" />
              Show toast
            </button>

            <button
              type="button"
              role="switch"
              aria-checked={notifyOn}
              onClick={() => {
                setNotifyOn((v) => !v);
                pushToast(notifyOn ? "SMS alerts off" : "SMS alerts on");
              }}
              className="inline-flex items-center gap-2 text-xs font-semibold"
            >
              <span
                style={{
                  borderWidth: "var(--sero-border-width)",
                  borderColor: "var(--sero-border-color)",
                  backgroundColor: notifyOn
                    ? "var(--sero-accent)"
                    : "var(--sero-bg-subtle)",
                }}
                className="relative inline-flex h-6 w-11 items-center rounded-full border p-0.5 transition"
              >
                <m.span
                  layout
                  transition={{ type: "spring", stiffness: 500, damping: 32 }}
                  style={{
                    backgroundColor: notifyOn
                      ? "var(--sero-accent-fg)"
                      : "var(--sero-fg-primary)",
                  }}
                  className={`h-4 w-4 rounded-full ${
                    notifyOn ? "ml-auto" : "mr-auto"
                  }`}
                />
              </span>
              <span>SMS alerts</span>
            </button>
          </div>
        </div>

        {/* 6. Sinhala & Tamil Fonts (3 cols) */}
        <div
          data-doodle="card"
          style={cardStyle}
          className="flex flex-col justify-between gap-3 border p-5 lg:col-span-3"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm font-bold tracking-tight">Typefaces</span>
            <div className="inline-flex gap-1">
              {(["si", "ta"] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  lang={s}
                  onClick={() => {
                    setFontScript(s);
                    setFontIdx(0);
                  }}
                  style={
                    fontScript === s
                      ? {
                          backgroundColor: "var(--sero-accent)",
                          color: "var(--sero-accent-fg)",
                          borderColor: "var(--sero-border-color)",
                          borderRadius: "var(--sero-radius-control)",
                        }
                      : subtleBoxStyle
                  }
                  className="border px-2 py-0.5 text-[11px] font-bold"
                >
                  {s === "si" ? "සිං" : "த"}
                </button>
              ))}
            </div>
          </div>

          <div style={subtleBoxStyle} className="border px-3.5 py-5">
            <p
              lang={fontScript}
              className={`${activeMiniFont.className} text-2xl font-bold leading-[1.65]`}
            >
              {activeMiniFont.sample}
            </p>
            <p
              style={{ color: "var(--sero-fg-muted)" }}
              className="mt-1.5 text-xs font-medium"
            >
              {activeMiniFont.label}
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {currentMiniFonts.map((f, i) => (
              <button
                key={f.label}
                type="button"
                onClick={() => setFontIdx(i)}
                style={
                  fontIdx % currentMiniFonts.length === i
                    ? {
                        backgroundColor: "var(--sero-accent)",
                        color: "var(--sero-accent-fg)",
                        borderColor: "var(--sero-border-color)",
                        borderRadius: "var(--sero-radius-control)",
                      }
                    : {
                        backgroundColor: "var(--sero-bg-surface)",
                        color: "var(--sero-fg-primary)",
                        borderColor: "var(--sero-hairline-color)",
                        borderRadius: "var(--sero-radius-control)",
                      }
                }
                className="border px-2 py-0.5 text-[11px] font-medium"
              >
                {f.label}
              </button>
            ))}
          </div>

          <Link
            href="/docs/localization/typography"
            style={{ color: "var(--sero-fg-muted)" }}
            className="text-xs font-semibold underline underline-offset-4 hover:opacity-100"
          >
            See all 18 fonts
          </Link>
        </div>
      </div>

      {/* Toast Stack */}
      <div
        aria-live="polite"
        className="pointer-events-none fixed bottom-5 right-5 z-50 flex flex-col gap-2"
      >
        <AnimatePresence>
          {toasts.map((toast) => (
            <m.div
              key={toast.id}
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.96 }}
              transition={{ type: "spring", stiffness: 420, damping: 28 }}
              style={accentBtnStyle}
              className="pointer-events-auto inline-flex items-center gap-2 border px-4 py-2.5 text-xs font-bold"
            >
              <Check className="h-3.5 w-3.5 shrink-0" />
              <span>{toast.text}</span>
            </m.div>
          ))}
        </AnimatePresence>
      </div>
    </>
  );
}
