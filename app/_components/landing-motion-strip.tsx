"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { motion as m, useReducedMotion } from "motion/react";
import { Check, Copy, MapPin, RotateCcw } from "lucide-react";
import { IndicTextReveal, LKRDisplay } from "@/components/sero/l10n";
import { splitGraphemes, type SeroLocale } from "@/lib/sero/l10n";

const PIGMENTS = [
  { name: "Saffron", hex: "#ffb703", fg: "#14110f" },
  { name: "Tea Green", hex: "#1f6f54", fg: "#fff8e7" },
  { name: "Terracotta", hex: "#c23f27", fg: "#fff8e7" },
  { name: "Ocean Blue", hex: "#1b6b84", fg: "#fff8e7" },
] as const;

const STAY_COPY: Record<SeroLocale, { title: string; location: string; unit: string }> = {
  en: {
    title: "Galle Fort Courtyard House",
    location: "Pedlar Street, Galle",
    unit: "/ night",
  },
  si: {
    title: "ගාල්ල කොටුව නිවාසය",
    location: "පෙඩ්ලර් වීදිය, ගාල්ල",
    unit: "/ රාත්‍රියකට",
  },
  ta: {
    title: "காலி கோட்டை இல்லம்",
    location: "பெட்லர் வீதி, காலி",
    unit: "/ இரவு",
  },
};

const HIGHLIGHT_COPY = {
  si: {
    prefix: "සැබෑ අකුරු හැඩය සමඟ ",
    highlight: "ශ්‍රී ලංකාවේ වෙබ් අත්දැකීම",
    suffix: " ගොඩනගන්න.",
  },
  ta: {
    prefix: "சரியான எழுத்துருவுடன் ",
    highlight: "ஸ்ரீ லங்கா இணைய அனுபவம்",
    suffix: " உருவாக்குங்கள்.",
  },
};

export function LandingMotionStrip({ locale }: { locale: SeroLocale }) {
  const reduced = useReducedMotion();
  const tiltRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [replay, setReplay] = useState(0);
  const [pigmentIdx, setPigmentIdx] = useState(0);
  const [copiedCss, setCopiedCss] = useState(false);

  const indicLocale: "si" | "ta" = locale === "ta" ? "ta" : "si";
  const highlightData = HIGHLIGHT_COPY[indicLocale];
  const clusterCount = splitGraphemes(highlightData.highlight, indicLocale).length;
  const stay = STAY_COPY[locale];
  const pigment = PIGMENTS[pigmentIdx];

  const handleTiltMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced) return;
    const rect = tiltRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 10, ry: px * 12 });
  };

  const handleCopyToken = async () => {
    await navigator.clipboard.writeText(
      `--sero-accent: ${pigment.hex};\n--sero-accent-fg: ${pigment.fg};`,
    );
    setCopiedCss(true);
    setTimeout(() => setCopiedCss(false), 1500);
  };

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

  return (
    <div
      style={{ borderColor: "var(--sero-hairline-color)" }}
      className="grid gap-5 border-t border-dashed pt-8 lg:grid-cols-3"
    >
      {/* 1. 3D Perspective Photo Card */}
      <div className="[perspective:900px]">
        <m.div
          ref={tiltRef}
          data-doodle="card"
          onMouseMove={handleTiltMove}
          onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
          animate={reduced ? { rotateX: 0, rotateY: 0 } : { rotateX: tilt.rx, rotateY: tilt.ry }}
          transition={{ type: "spring", stiffness: 260, damping: 22 }}
          style={{ ...cardStyle, transformStyle: "preserve-3d" }}
          className="flex h-full flex-col justify-between gap-4 border p-4"
        >
          <div
            style={{
              borderWidth: "1px",
              borderColor: "var(--sero-hairline-color)",
              borderRadius: "var(--sero-radius-control)",
            }}
            className="relative aspect-[16/10] w-full overflow-hidden border"
          >
            <Image
              src="/images/landing/galle-fort.jpg"
              alt="Sunlit limestone archway and terracotta rooftops at Galle Fort, Sri Lanka"
              fill
              sizes="(max-width: 1024px) 100vw, 33vw"
              className="object-cover transition-transform duration-500 hover:scale-[1.04]"
            />
            <span
              style={{
                backgroundColor: "var(--sero-accent)",
                color: "var(--sero-accent-fg)",
                borderRadius: "var(--sero-radius-control)",
              }}
              className="absolute left-3 top-3 px-2 py-0.5 font-mono text-[10px] font-bold"
            >
              3D Tilt
            </span>
          </div>

          <div className="space-y-1.5">
            <p
              lang={locale}
              className="text-base font-bold leading-snug tracking-tight"
            >
              {stay.title}
            </p>
            <p
              lang={locale}
              style={{ color: "var(--sero-fg-muted)" }}
              className="inline-flex items-center gap-1 text-xs"
            >
              <MapPin className="h-3.5 w-3.5 shrink-0" />
              {stay.location}
            </p>
          </div>

          <div
            style={{ borderColor: "var(--sero-hairline-color)" }}
            className="flex items-baseline justify-between border-t border-dashed pt-3"
          >
            <p className="text-lg font-black">
              <LKRDisplay amount={28500} locale={locale} decimals={0} />{" "}
              <span
                lang={locale}
                style={{ color: "var(--sero-fg-muted)" }}
                className="text-xs font-medium"
              >
                {stay.unit}
              </span>
            </p>
            <span
              style={{ color: "var(--sero-fg-muted)" }}
              className="font-mono text-[10px] font-semibold"
            >
              Hover to tilt
            </span>
          </div>
        </m.div>
      </div>

      {/* 2. Grapheme-Safe Indic Highlight Sweep */}
      <div
        data-doodle="card"
        style={cardStyle}
        className="flex flex-col justify-between gap-4 border p-5"
      >
        <div className="flex items-center justify-between gap-2">
          <span className="text-sm font-bold tracking-tight">
            Indic highlight sweep
          </span>
          <button
            type="button"
            onClick={() => setReplay((r) => r + 1)}
            aria-label="Replay highlight animation"
            style={subtleBoxStyle}
            className="inline-flex items-center gap-1.5 border px-2.5 py-1 text-xs font-semibold transition hover:brightness-95"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Replay
          </button>
        </div>

        <div style={subtleBoxStyle} className="border p-5">
          <p
            lang={indicLocale}
            className="text-xl font-bold leading-[1.8] sm:text-2xl"
          >
            <span>{highlightData.prefix}</span>
            <span className="relative inline-block px-1.5">
              <m.span
                key={`sweep-${indicLocale}-${replay}`}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  backgroundColor: "var(--sero-accent)",
                  borderRadius: "var(--sero-radius-control)",
                  transformOrigin: "left",
                }}
                className="absolute inset-0 -z-0"
              />
              <span
                style={{ color: "var(--sero-accent-fg)" }}
                className="relative z-10"
              >
                <IndicTextReveal
                  key={`text-${indicLocale}-${replay}`}
                  text={highlightData.highlight}
                  locale={indicLocale}
                  variant="rise"
                  staggerMs={18}
                />
              </span>
            </span>
            <span>{highlightData.suffix}</span>
          </p>
        </div>

        <div
          style={{
            borderColor: "var(--sero-hairline-color)",
            color: "var(--sero-fg-muted)",
          }}
          className="flex items-center justify-between border-t border-dashed pt-3 font-mono text-[11px]"
        >
          <span>Intl.Segmenter + ZWJ</span>
          <span className="font-bold tabular-nums">{clusterCount} clusters</span>
        </div>
      </div>

      {/* 3. Ceylon Pigment Swatch Studio */}
      <div
        data-doodle="card"
        style={cardStyle}
        className="flex flex-col justify-between gap-4 border p-5"
      >
        <div className="flex items-center justify-between gap-2">
          <span className="text-sm font-bold tracking-tight">
            Ceylon pigment tokens
          </span>
          <span
            style={{ color: "var(--sero-fg-muted)" }}
            className="font-mono text-[11px] font-semibold"
          >
            {pigment.name}
          </span>
        </div>

        {/* Live Pigment Preview Surface */}
        <div
          style={{
            borderWidth: "var(--sero-border-width)",
            borderColor: "var(--sero-border-color)",
            borderRadius: "var(--sero-radius-control)",
            backgroundColor: pigment.hex,
            color: pigment.fg,
          }}
          className="flex flex-col justify-between gap-4 border p-4 transition-colors duration-200"
        >
          <p className="font-mono text-[11px] font-bold uppercase tracking-wider opacity-85">
            {pigment.hex}
          </p>
          <div>
            <p className="text-lg font-black leading-tight">
              One token, every theme.
            </p>
            <p className="mt-1 text-xs opacity-85">
              WCAG AA/AAA verified foreground pairing.
            </p>
          </div>
        </div>

        {/* Swatch Controls + Copy CSS */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            role="group"
            aria-label="Choose Ceylon pigment"
            className="flex items-center gap-2"
          >
            {PIGMENTS.map((p, idx) => {
              const active = idx === pigmentIdx;
              return (
                <button
                  key={p.name}
                  type="button"
                  aria-label={p.name}
                  aria-pressed={active}
                  onClick={() => setPigmentIdx(idx)}
                  style={{
                    backgroundColor: p.hex,
                    borderColor: "var(--sero-border-color)",
                  }}
                  className={`h-7 w-7 rounded-full border-2 transition-transform ${
                    active ? "scale-110 ring-2 ring-ink/30 ring-offset-2" : "hover:scale-105"
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleCopyToken}
            style={subtleBoxStyle}
            className="inline-flex items-center gap-1.5 border px-2.5 py-1.5 font-mono text-[11px] font-semibold transition hover:brightness-95"
          >
            {copiedCss ? (
              <Check className="h-3.5 w-3.5 text-emerald-600" />
            ) : (
              <Copy className="h-3.5 w-3.5 opacity-70" />
            )}
            {copiedCss ? "Copied" : "--sero-accent"}
          </button>
        </div>
      </div>
    </div>
  );
}
