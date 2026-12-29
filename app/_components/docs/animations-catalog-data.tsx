"use client";

import { useState } from "react";
import type { SeroLocale } from "@/lib/sero/l10n";
import {
  AdvancedSkeletonHydrationStage,
  AuroraLiquidMeshWorld,
  CinematicImageTransitionStudio,
  CinematicPagePreloaderStage,
  CinematicScreenTransitionsStage,
  CircularRadialParticleTelemetry,
  ExpandingNavModalStage,
  ExpressiveLoadersObservatory,
  HorizontalJourneyStage,
  Interactive3DCarouselStage,
  Interactive3DSphereStage,
  KineticExplosionPoster,
  LiquidBlobWaveWorld,
  LiquidElasticNavStage,
  MagneticDistortionGalleryStage,
  MagneticFieldStage,
  MorphingDataChartStudio,
  OrbitProductShowcase3D,
  ParticleStarfieldUniverse,
  PinnedDepthStoryStage,
  ProvinceContourExplorer,
  RollingFlipStatsWall,
  ScrambleDistortionHero,
  SharedGalleryLayoutStudio,
  SpatialCircularTypography,
  SpatialDepthStackGridStage,
  SpatialDoodleEnergyWorld,
  SplitMaskCurtainStage,
  SpotlightTracingBentoStage,
  WaveLiquidTypography,
  findGeoContour,
  getGeoContourSurface,
  type FluidTabTitle,
  type GlobeRegionFocus,
  type LkFillMode,
  type LoaderSystemKind,
} from "@/components/sero/motion";
import {
  AnimationCategoryPage,
  type AnimationCategoryConfig,
} from "./animation-stage";

function PillSelect<T extends string>({
  options,
  value,
  onChange,
}: {
  options: readonly { value: T; label: string }[];
  value: T;
  onChange: (next: T) => void;
}) {
  return (
    <div className="inline-flex flex-wrap border border-ink bg-paper">
      {options.map((opt) => (
        <button
          key={opt.value}
          type="button"
          onClick={() => onChange(opt.value)}
          className={`px-2.5 py-0.5 font-mono text-[10px] font-black uppercase transition ${
            value === opt.value
              ? "bg-ink text-white"
              : "bg-white text-ink/75 hover:bg-saffron hover:text-ink"
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}

const LOCALE_META: Record<
  SeroLocale,
  {
    name: string;
    posterSample: string;
    waveSample: string;
    liquidSample: string;
    gradientSample: string;
    scrambleSample: string;
    indicRule: string;
  }
> = {
  en: {
    name: "English (en)",
    posterSample: '"KINETIC" / "MOTION LAB"',
    waveSample: '"HARMONIC WAVE"',
    liquidSample: '["LIQUID INK", "SERO MOTION", "SPRING CRAFT", "CEYLON TYPE"]',
    gradientSample: '"PRISM PIGMENT"',
    scrambleSample: '["CYPHER ENGINE", "HYPER MOTION", "ZERO LATENCY", "LANKA BRUTAL"]',
    indicRule: "Segment words or characters cleanly using transform-only GPU motion.",
  },
  si: {
    name: "Sinhala / සිංහල (si)",
    posterSample: '"සෙරෝ චලන" / "නිර්මාණාගාරය"',
    waveSample: '"සෙරෝ තරංග අකුරු"',
    liquidSample: '["සෙරෝ චලන", "ද්‍රව අකුරු", "ශ්‍රී ලංකා", "නිර්මාණ"]',
    gradientSample: '"වර්ණ ප්‍රවාහය"',
    scrambleSample: '["සෙරෝ පද්ධතිය", "වේගවත් චලනය", "නව නිර්මාණ"]',
    indicRule:
      'Sinhala-safe: segment strictly via `splitGraphemes(text, "si")` (`Intl.Segmenter` + ZWJ `\\u200D`), set `lang="si"`, preserve mixed case, and keep `line-height >= 1.7` with generous mask padding so ispilla/pāpilla vowel signs never clip.',
  },
  ta: {
    name: "Tamil / தமிழ் (ta)",
    posterSample: '"செரோ இயக்க" / "வடிவமைப்பு"',
    waveSample: '"செரோ அலை எழுத்து"',
    liquidSample: '["செரோ இயக்கம்", "திரவ எழுத்து", "இலங்கை", "வடிவமைப்பு"]',
    gradientSample: '"வண்ண ஓட்டம்"',
    scrambleSample: '["செரோ அமைப்பு", "வேகமான இயக்கம்", "புதிய வடிவம்"]',
    indicRule:
      'Tamil-safe: segment strictly via `splitGraphemes(text, "ta")` (`Intl.Segmenter`), set `lang="ta"`, never force `uppercase` or tight tracking, and keep `line-height >= 1.7` so kombu/pulli ligatures stay intact.',
  },
};

/* ========================================================================== */
/* Stateful Category Playground with 100% Live-Synced TSX & AI (.md) Output   */
/* ========================================================================== */

function AnimationsPlaygroundInner({ slug }: { slug: string }) {
  /* ---------------- A. Text Effects State (Per-Stage) ---------------- */
  const [posterMode, setPosterMode] = useState<"kinetic" | "explode" | "masked">("kinetic");
  const [posterLocale, setPosterLocale] = useState<SeroLocale>("en");

  const [waveMode, setWaveMode] = useState<"wave" | "liquid" | "gradient">("wave");
  const [waveLocale, setWaveLocale] = useState<SeroLocale>("en");
  const [waveSpeed, setWaveSpeed] = useState<"0.7" | "1" | "1.6">("1");

  const [scrambleMode, setScrambleMode] = useState<"scramble" | "distortion">("scramble");
  const [scrambleLocale, setScrambleLocale] = useState<SeroLocale>("en");

  const [prismScript, setPrismScript] = useState<"multi" | "en" | "si" | "ta">("multi");
  const [ringSpeed, setRingSpeed] = useState<"0.6" | "1" | "1.8">("1");

  /* ---------------- B. Entrance & Scroll State ---------------- */
  const [scrollSpeed, setScrollSpeed] = useState<"0.7" | "1" | "1.6">("1");
  const [parallaxDepth, setParallaxDepth] = useState<"subtle" | "balanced" | "dramatic">("balanced");

  const [maskShape, setMaskShape] = useState<"circle" | "diamond" | "diagonal">("circle");
  const [curtainAxis, setCurtainAxis] = useState<"horizontal" | "vertical">("horizontal");

  const [journeySpeed, setJourneySpeed] = useState<"0.6" | "0.85" | "1.4">("0.85");
  const [journeyCardStyle, setJourneyCardStyle] = useState<"flat" | "tilted">("flat");

  /* ---------------- C. Hover & Micro State ---------------- */
  const [magStrength, setMagStrength] = useState<"0.28" | "0.52" | "0.78">("0.52");
  const [followerCount, setFollowerCount] = useState<"2" | "4">("4");

  const [spotRadius, setSpotRadius] = useState<"180" | "240" | "360">("240");
  const [bentoTilt, setBentoTilt] = useState<"10" | "18" | "26">("18");

  const [liquidTone, setLiquidTone] = useState<"saffron" | "emerald" | "rose">("saffron");
  const [elasticity, setElasticity] = useState<"0.45" | "0.65" | "0.85">("0.65");
  const [activeDockId, setActiveDockId] = useState<string>("studio");

  const [distortionScale, setDistortionScale] = useState<"14" | "22" | "38">("22");
  const [galleryPull, setGalleryPull] = useState<"0.12" | "0.16" | "0.26">("0.16");

  /* ---------------- D. Background & Ambient State ---------------- */
  const [auroraVariant, setAuroraVariant] = useState<"aurora" | "mesh" | "liquid">("aurora");
  const [auroraPalette, setAuroraPalette] = useState<"ceylon" | "monsoon" | "solar">("ceylon");

  const [canvasWorld, setCanvasWorld] = useState<"particles" | "starfield" | "rain">("particles");
  const [rainScript, setRainScript] = useState<"mixed" | "si" | "ta" | "cyber">("mixed");
  const [warpSpeed, setWarpSpeed] = useState<"0.8" | "1.4" | "2.4">("1.4");

  const [fluidWorld, setFluidWorld] = useState<"blobs" | "ocean">("blobs");
  const [fluidSpeed, setFluidSpeed] = useState<"0.7" | "1" | "1.6">("1");

  const [spatialScene, setSpatialScene] = useState<"grid" | "energy" | "doodle">("grid");

  /* ---------------- E. Transitions & Layout State ---------------- */
  const [galleryLayout, setGalleryLayout] = useState<"bento" | "grid" | "list">("bento");
  const [screenMode, setScreenMode] = useState<"circular" | "curtain" | "flip3d">("circular");
  const [navExpanded, setNavExpanded] = useState<boolean>(false);
  const [fluidTab, setFluidTab] = useState<FluidTabTitle>("Architecture");

  /* ---------------- F. 3D & Interactive State ---------------- */
  const [provinceQuery, setProvinceQuery] = useState<string>("");
  const [provinceLkFillMode, setProvinceLkFillMode] =
    useState<LkFillMode>("pastel");

  const [carouselRadius, setCarouselRadius] = useState<"225" | "265" | "305">("265");
  const [carouselSpeed, setCarouselSpeed] = useState<"0.6" | "1" | "1.8">("1");

  const [sphereNodes, setSphereNodes] = useState<"56" | "88" | "124">("88");
  const [globeRegion, setGlobeRegion] = useState<GlobeRegionFocus>("auto");

  const [orbitExploded, setOrbitExploded] = useState<boolean>(true);

  const [spatialHeadline, setSpatialHeadline] = useState<
    "SPATIAL 3D" | "SERO ENGINE" | "සෙරෝ 3D" | "செரோ 3D"
  >("SPATIAL 3D");
  const [extrusionDepth, setExtrusionDepth] = useState<"4" | "6" | "9">("6");
  const [zStep, setZStep] = useState<"40" | "55" | "70">("55");

  /* ---------------- G. Number & Data State ---------------- */
  const [currencyPrefix, setCurrencyPrefix] = useState<"රු." | "ரூ." | "LKR " | "$">("රු.");
  const [streamRate, setStreamRate] = useState<"2600" | "1850" | "950">("1850");

  const [chartView, setChartView] = useState<"line" | "bars" | "scatter">("line");
  const [chartDataset, setChartDataset] = useState<"fintech" | "agents">("fintech");

  const [spokeCount, setSpokeCount] = useState<"8" | "12" | "16">("12");
  const [flowSpeed, setFlowSpeed] = useState<"0.7" | "1" | "1.7">("1");

  /* ---------------- H. Media & Loading State ---------------- */
  const [mediaEffect, setMediaEffect] = useState<
    "shutter" | "liquid" | "displacement" | "depth3d"
  >("shutter");
  const [preloaderAxis, setPreloaderAxis] = useState<"vertical" | "horizontal">("vertical");
  const [loaderFocus, setLoaderFocus] = useState<LoaderSystemKind>("all");
  const [skeletonState, setSkeletonState] = useState<"auto" | "skeleton" | "hydrated">("auto");
  const [shimmerAngle, setShimmerAngle] = useState<"105" | "90">("105");

  /* ---------------- Derived Labels for Readable Code/MD ---------------- */
  const posterModeMeta = {
    kinetic: {
      label: "Kinetic Field",
      detail: "3D spring entrance with pointer magnetic repulsion and gentle harmonic breathing.",
    },
    explode: {
      label: "Auto Explosion",
      detail: "Characters blast radially outward in 3D space with velocity spin and magnetically regroup.",
    },
    masked: {
      label: "Echo Mask Wipe",
      detail: "Dual-layer masked reveal where a leading saffron echo layer wipes upward ahead of the main ink glyphs.",
    },
  }[posterMode];

  const waveModeMeta = {
    wave: {
      label: "Typography Wave",
      detail: "Continuous 60fps phase-shifted sinusoidal letter wave amplified by pointer proximity.",
    },
    liquid: {
      label: "Liquid Gooey Morph",
      detail: "SVG feGaussianBlur + high-contrast feColorMatrix alpha-threshold ink melting between phrases.",
    },
    gradient: {
      label: "Flowing Gradient",
      detail: "Continuous multi-pigment background-clip text flow with pointer-steered 3D drop shadow.",
    },
  }[waveMode];

  const scrambleModeMeta = {
    scramble: {
      label: "Text Scramble",
      detail: "Left-to-right cipher resolution wave cycling native script graphemes before locking into place.",
    },
    distortion: {
      label: "Chromatic Distortion",
      detail: "Split RGB/pigment ghost layers + horizontal clip-path slice displacement reactive to pointer & shockwaves.",
    },
  }[scrambleMode];

  const prismScriptLabel = {
    multi: "Multilingual (EN + සිංහල + தமிழ்)",
    en: "English (en)",
    si: "Sinhala / සිංහල (si)",
    ta: "Tamil / தமிழ் (ta)",
  }[prismScript];

  const paletteHexes = {
    ceylon: '["#ffb703", "#ff5e5b", "#04a3a0", "#c9f24a"]',
    monsoon: '["#34d399", "#0ea5e9", "#6366f1", "#2dd4bf"]',
    solar: '["#fb7185", "#f59e0b", "#c084fc", "#fde047"]',
  }[auroraPalette];

  const catalog: Record<string, AnimationCategoryConfig> = {
    /* ====================================================================== */
    /* A. TEXT EFFECTS                                                        */
    /* ====================================================================== */
    "text-effects": {
      slug: "text-effects",
      eyebrow: "Typography",
      title: "Text Effects",
      description:
        "Full-scale display typography choreography: pointer-repelling kinetic posters, radial character explosions, harmonic waves, SVG gooey liquid morphing, grapheme-safe cipher scrambles, chromatic distortion, and 3D orbital prisms.",
      highlights: ["Grapheme-safe Sinhala & Tamil", "SVG Gooey Liquid", "3D Prism & Rings"],
      propsList: [
        { name: "mode", type: '"kinetic" | "explode" | "masked" | "wave" | "liquid" | "gradient" | "scramble" | "distortion"', defaultVal: '"kinetic"', description: "Selects the primary typography motion engine." },
        { name: "locale", type: '"en" | "si" | "ta"', defaultVal: '"en"', description: "Segments English, Sinhala, or Tamil clusters safely via Intl.Segmenter + ZWJ." },
        { name: "playing", type: "boolean", defaultVal: "true", description: "Enables continuous motion while stage is inside the viewport." },
        { name: "speed / ringSpeed", type: "number", defaultVal: "1", description: "Velocity multiplier for wave, liquid morph, and 3D orbital rings." },
      ],
      stages: [
        {
          id: "kinetic-explosion",
          badge: "Kinetic · Mask · Explosion",
          title: "Kinetic Typography & Character Explosion",
          subtitle:
            "Large multi-line display typography with pointer repulsion field, click-triggered 3D radial explosion, and dual-layer color-echo masked wipes.",
          interactionHint: "Move cursor to repel letters · Click stage to explode/regroup",
          fileName: "KineticExplosionPosterDemo.tsx",
          controls: () => (
            <>
              <PillSelect
                value={posterMode}
                onChange={setPosterMode}
                options={[
                  { value: "kinetic", label: "Kinetic Field" },
                  { value: "explode", label: "Auto Explosion" },
                  { value: "masked", label: "Echo Mask Wipe" },
                ]}
              />
              <PillSelect
                value={posterLocale}
                onChange={setPosterLocale}
                options={[
                  { value: "en", label: "English" },
                  { value: "si", label: "සිංහල" },
                  { value: "ta", label: "தமிழ்" },
                ]}
              />
            </>
          ),
          renderStage: ({ playing, replayKey, theme }) => (
            <KineticExplosionPoster
              mode={posterMode}
              locale={posterLocale}
              playing={playing}
              replayKey={replayKey}
              theme={theme}
            />
          ),
          tsxCode: ({ playing }) => {
            const loc = LOCALE_META[posterLocale];
            return `// Selected: ${posterModeMeta.label} (mode="${posterMode}") · Language: ${loc.name}
// Display Copy: ${loc.posterSample}
import { KineticExplosionPoster } from "sero-ui/motion";

export function KineticExplosionPosterDemo() {
  return (
    <KineticExplosionPoster
      mode="${posterMode}"
      locale="${posterLocale}"
      playing={${playing}}
    />
  );
}`;
          },
          mdCode: ({ playing }) => {
            const loc = LOCALE_META[posterLocale];
            return `# KineticExplosionPoster — Sero UI Motion Skill

## Selected Configuration
- **Animation Mode:** ${posterModeMeta.label} (\`mode="${posterMode}"\`)
- **Language / Script:** ${loc.name} (\`locale="${posterLocale}"\`)
- **Rendered Headline Copy:** ${loc.posterSample}
- **Continuous Playback:** \`playing={${playing}}\` (${playing ? "Live" : "Paused"})

## Motion Blueprint (${posterModeMeta.label})
- ${posterModeMeta.detail}
- ${loc.indicRule}

## Usage
\`\`\`tsx
<KineticExplosionPoster mode="${posterMode}" locale="${posterLocale}" playing={${playing}} />
\`\`\``;
          },
        },
        {
          id: "wave-liquid-gradient",
          badge: "Wave · Liquid · Gradient",
          title: "Harmonic Wave, Liquid Gooey Morph & Flowing Pigment",
          subtitle:
            "60fps sinusoidal phase-shifted letter wave with pointer amplification, SVG feColorMatrix gooey ink melting, and directional shadow-steered flowing gradients.",
          interactionHint: "Switch Wave / Liquid / Gradient · Move pointer across letters",
          fileName: "WaveLiquidTypographyDemo.tsx",
          controls: () => (
            <>
              <PillSelect
                value={waveMode}
                onChange={setWaveMode}
                options={[
                  { value: "wave", label: "Typography Wave" },
                  { value: "liquid", label: "Liquid Gooey Morph" },
                  { value: "gradient", label: "Flowing Gradient" },
                ]}
              />
              <PillSelect
                value={waveLocale}
                onChange={setWaveLocale}
                options={[
                  { value: "en", label: "English" },
                  { value: "si", label: "සිංහල" },
                  { value: "ta", label: "தமிழ்" },
                ]}
              />
              <PillSelect
                value={waveSpeed}
                onChange={setWaveSpeed}
                options={[
                  { value: "0.7", label: "0.7×" },
                  { value: "1", label: "1×" },
                  { value: "1.6", label: "1.6×" },
                ]}
              />
            </>
          ),
          renderStage: ({ playing }) => (
            <WaveLiquidTypography
              mode={waveMode}
              locale={waveLocale}
              speed={Number(waveSpeed)}
              playing={playing}
            />
          ),
          tsxCode: ({ playing }) => {
            const loc = LOCALE_META[waveLocale];
            const sample =
              waveMode === "wave"
                ? loc.waveSample
                : waveMode === "liquid"
                  ? loc.liquidSample
                  : loc.gradientSample;
            return `// Selected: ${waveModeMeta.label} (mode="${waveMode}") · Language: ${loc.name} · Speed: ${waveSpeed}x
// Copy: ${sample}
import { WaveLiquidTypography } from "sero-ui/motion";

export function WaveLiquidTypographyDemo() {
  return (
    <WaveLiquidTypography
      mode="${waveMode}"
      locale="${waveLocale}"
      speed={${waveSpeed}}
      playing={${playing}}
    />
  );
}`;
          },
          mdCode: ({ playing }) => {
            const loc = LOCALE_META[waveLocale];
            const sample =
              waveMode === "wave"
                ? loc.waveSample
                : waveMode === "liquid"
                  ? loc.liquidSample
                  : loc.gradientSample;
            return `# WaveLiquidTypography — Sero UI Motion Skill

## Selected Configuration
- **Animation Mode:** ${waveModeMeta.label} (\`mode="${waveMode}"\`)
- **Language / Script:** ${loc.name} (\`locale="${waveLocale}"\`)
- **Active Copy:** \`${sample}\`
- **Velocity Multiplier:** \`speed={${waveSpeed}}\`
- **Continuous Playback:** \`playing={${playing}}\`

## Motion Blueprint (${waveModeMeta.label})
- ${waveModeMeta.detail}
- ${loc.indicRule}

## Usage
\`\`\`tsx
<WaveLiquidTypography mode="${waveMode}" locale="${waveLocale}" speed={${waveSpeed}} playing={${playing}} />
\`\`\``;
          },
        },
        {
          id: "scramble-distortion",
          badge: "Scramble · Glitch Distortion",
          title: "Script-Aware Text Scramble & Chromatic Distortion",
          subtitle:
            "Left-to-right cipher resolution wave using native Latin, Sinhala, or Tamil character pools, paired with multi-slice chromatic RGB displacement.",
          interactionHint: "Click headline to trigger next phrase · Move pointer to warp slices",
          fileName: "ScrambleDistortionHeroDemo.tsx",
          controls: () => (
            <>
              <PillSelect
                value={scrambleMode}
                onChange={setScrambleMode}
                options={[
                  { value: "scramble", label: "Text Scramble" },
                  { value: "distortion", label: "Chromatic Distortion" },
                ]}
              />
              <PillSelect
                value={scrambleLocale}
                onChange={setScrambleLocale}
                options={[
                  { value: "en", label: "English" },
                  { value: "si", label: "සිංහල" },
                  { value: "ta", label: "தமிழ்" },
                ]}
              />
            </>
          ),
          renderStage: ({ playing, replayKey }) => (
            <ScrambleDistortionHero
              mode={scrambleMode}
              locale={scrambleLocale}
              playing={playing}
              replayKey={replayKey}
            />
          ),
          tsxCode: ({ playing }) => {
            const loc = LOCALE_META[scrambleLocale];
            return `// Selected: ${scrambleModeMeta.label} (mode="${scrambleMode}") · Language: ${loc.name}
// Phrase Pool: ${loc.scrambleSample}
import { ScrambleDistortionHero } from "sero-ui/motion";

export function ScrambleDistortionHeroDemo() {
  return (
    <ScrambleDistortionHero
      mode="${scrambleMode}"
      locale="${scrambleLocale}"
      playing={${playing}}
    />
  );
}`;
          },
          mdCode: ({ playing }) => {
            const loc = LOCALE_META[scrambleLocale];
            return `# ScrambleDistortionHero — Sero UI Motion Skill

## Selected Configuration
- **Animation Mode:** ${scrambleModeMeta.label} (\`mode="${scrambleMode}"\`)
- **Language / Script:** ${loc.name} (\`locale="${scrambleLocale}"\`)
- **Phrase Pool:** \`${loc.scrambleSample}\`
- **Continuous Playback:** \`playing={${playing}}\`

## Motion Blueprint (${scrambleModeMeta.label})
- ${scrambleModeMeta.detail}
- ${loc.indicRule}

## Usage
\`\`\`tsx
<ScrambleDistortionHero mode="${scrambleMode}" locale="${scrambleLocale}" playing={${playing}} />
\`\`\``;
          },
        },
        {
          id: "3d-circular-type",
          badge: "3D Prism · Circular Rings",
          title: "3D Rotating Typography Prism & Dual Orbital Rings",
          subtitle:
            "True 4-face CSS preserve-3d typography prism tumbling through English, Sinhala, and Tamil inside counter-rotating circular SVG text halos.",
          interactionHint: "Move cursor across stage to steer 3D prism azimuth",
          fileName: "SpatialCircularTypographyDemo.tsx",
          controls: () => (
            <>
              <PillSelect
                value={prismScript}
                onChange={setPrismScript}
                options={[
                  { value: "multi", label: "Multilingual" },
                  { value: "en", label: "English" },
                  { value: "si", label: "සිංහල" },
                  { value: "ta", label: "தமிழ்" },
                ]}
              />
              <PillSelect
                value={ringSpeed}
                onChange={setRingSpeed}
                options={[
                  { value: "0.6", label: "Calm 0.6×" },
                  { value: "1", label: "Normal 1×" },
                  { value: "1.8", label: "Fast 1.8×" },
                ]}
              />
            </>
          ),
          renderStage: ({ playing }) => (
            <SpatialCircularTypography
              scriptMode={prismScript}
              ringSpeed={Number(ringSpeed)}
              playing={playing}
            />
          ),
          tsxCode: ({ playing }) => `// Selected: ${prismScriptLabel} Prism · Orbital Speed: ${ringSpeed}x
import { SpatialCircularTypography } from "sero-ui/motion";

export function SpatialCircularTypographyDemo() {
  return (
    <SpatialCircularTypography
      scriptMode="${prismScript}"
      ringSpeed={${ringSpeed}}
      playing={${playing}}
    />
  );
}`,
          mdCode: ({ playing }) => `# SpatialCircularTypography — Sero UI Motion Skill

## Selected Configuration
- **Prism Script Set:** ${prismScriptLabel} (\`scriptMode="${prismScript}"\`)
- **Orbital Ring & Prism Speed:** \`ringSpeed={${ringSpeed}}\`
- **Continuous Playback:** \`playing={${playing}}\`

## Motion Blueprint
- Combines a 4-face CSS \`transform-style: preserve-3d\` rotating cuboid (\`0deg / 90deg / 180deg / 270deg\`) with dual SVG \`<textPath>\` circular halos and pointer Y-axis tilt.

## Usage
\`\`\`tsx
<SpatialCircularTypography scriptMode="${prismScript}" ringSpeed={${ringSpeed}} playing={${playing}} />
\`\`\``,
        },
      ],
    },

    /* ====================================================================== */
    /* B. ENTRANCE & SCROLL                                                   */
    /* ====================================================================== */
    "entrance-scroll": {
      slug: "entrance-scroll",
      eyebrow: "Scroll Storytelling",
      title: "Entrance & Scroll",
      description:
        "Full-stage scroll-driven storytelling sequences: pinned 3D depth-zoom portals, multi-speed parallax layers, monumental split-screen curtains with geometric image apertures, and vertical-to-horizontal exhibition reels.",
      highlights: ["Wheel & Timeline Scrubbing", "Pinned 3D Depth Zoom", "Horizontal Exhibition"],
      propsList: [
        { name: "playing", type: "boolean", defaultVal: "true", description: "Auto-cruises the scroll timeline smoothly until the user wheels or scrubs." },
        { name: "parallaxDepth", type: '"subtle" | "balanced" | "dramatic"', defaultVal: '"balanced"', description: "Controls multi-plane Z/Y parallax displacement intensity." },
        { name: "maskShape", type: '"circle" | "diamond" | "diagonal"', defaultVal: '"circle"', description: "Geometric aperture shape for SplitMaskCurtainStage." },
        { name: "curtainAxis", type: '"horizontal" | "vertical"', defaultVal: '"horizontal"', description: "Axis along which the monumental shutter doors part." },
      ],
      stages: [
        {
          id: "pinned-depth-zoom",
          badge: "Pinned · Parallax · Depth Zoom",
          title: "Pinned Scroll Sequence, Parallax & 3D Depth Zoom",
          subtitle:
            "Pinned storytelling viewport where background grid, central 3D portal, scroll-expanding typography, and foreground cards travel at four distinct parallax ratios.",
          interactionHint: "Use mouse wheel over stage or drag timeline scrubber",
          minHeightClass: "min-h-[470px]",
          fileName: "PinnedDepthStoryStageDemo.tsx",
          controls: () => (
            <>
              <PillSelect
                value={parallaxDepth}
                onChange={setParallaxDepth}
                options={[
                  { value: "subtle", label: "Subtle Depth" },
                  { value: "balanced", label: "Balanced" },
                  { value: "dramatic", label: "Dramatic 3D" },
                ]}
              />
              <PillSelect
                value={scrollSpeed}
                onChange={setScrollSpeed}
                options={[
                  { value: "0.7", label: "Slow Cruise" },
                  { value: "1", label: "Standard" },
                  { value: "1.6", label: "Rapid" },
                ]}
              />
            </>
          ),
          renderStage: ({ playing }) => (
            <PinnedDepthStoryStage
              parallaxDepth={parallaxDepth}
              speed={Number(scrollSpeed)}
              playing={playing}
            />
          ),
          tsxCode: ({ playing }) => `// Selected: Parallax Depth "${parallaxDepth}" · Cruise Speed: ${scrollSpeed}x
import { PinnedDepthStoryStage } from "sero-ui/motion";

export function PinnedDepthStoryStageDemo() {
  return (
    <PinnedDepthStoryStage
      parallaxDepth="${parallaxDepth}"
      speed={${scrollSpeed}}
      playing={${playing}}
    />
  );
}`,
          mdCode: ({ playing }) => `# PinnedDepthStoryStage — Sero UI Motion Skill

## Selected Configuration
- **Parallax & Zoom Intensity:** \`parallaxDepth="${parallaxDepth}"\`
- **Timeline Cruise Speed:** \`speed={${scrollSpeed}}\`
- **Continuous Playback:** \`playing={${playing}}\`

## Motion Blueprint
- Drives 4 parallax strata (horizon grid, central 3D \`rotateX + scale\` portal, dynamic letter-spacing scroll typography, and +60Z/+80Z foreground cards) from normalized scroll progress \`0..1\`.

## Usage
\`\`\`tsx
<PinnedDepthStoryStage parallaxDepth="${parallaxDepth}" speed={${scrollSpeed}} playing={${playing}} />
\`\`\``,
        },
        {
          id: "split-mask-reveal",
          badge: "Split Screen · Geometric Mask",
          title: "Split-Screen Curtain & Expanding Image Mask Transformation",
          subtitle:
            "Monumental shutter doors part horizontally or vertically while an inner circular, diamond, or diagonal mask aperture expands over layered photography.",
          interactionHint: "Switch aperture geometry & curtain axis · Wheel or scrub",
          minHeightClass: "min-h-[470px]",
          fileName: "SplitMaskCurtainStageDemo.tsx",
          controls: () => (
            <>
              <PillSelect
                value={maskShape}
                onChange={setMaskShape}
                options={[
                  { value: "circle", label: "Circular Mask" },
                  { value: "diamond", label: "Diamond Polygon" },
                  { value: "diagonal", label: "Diagonal Wipe" },
                ]}
              />
              <PillSelect
                value={curtainAxis}
                onChange={setCurtainAxis}
                options={[
                  { value: "horizontal", label: "Left / Right Doors" },
                  { value: "vertical", label: "Top / Bottom Doors" },
                ]}
              />
            </>
          ),
          renderStage: ({ playing, replayKey }) => (
            <SplitMaskCurtainStage
              maskShape={maskShape}
              curtainAxis={curtainAxis}
              playing={playing}
              replayKey={replayKey}
            />
          ),
          tsxCode: ({ playing }) => `// Selected: ${maskShape.toUpperCase()} Mask Aperture · ${curtainAxis.toUpperCase()} Split Doors
import { SplitMaskCurtainStage } from "sero-ui/motion";

export function SplitMaskCurtainStageDemo() {
  return (
    <SplitMaskCurtainStage
      maskShape="${maskShape}"
      curtainAxis="${curtainAxis}"
      playing={${playing}}
    />
  );
}`,
          mdCode: ({ playing }) => `# SplitMaskCurtainStage — Sero UI Motion Skill

## Selected Configuration
- **Aperture Mask Geometry:** \`maskShape="${maskShape}"\`
- **Split-Curtain Axis:** \`curtainAxis="${curtainAxis}"\`
- **Continuous Playback:** \`playing={${playing}}\`

## Motion Blueprint
- Synchronizes opposing \`${curtainAxis}\` shutter doors with GPU \`clip-path\` (${maskShape}) expansion and a secondary overlapping detail card.

## Usage
\`\`\`tsx
<SplitMaskCurtainStage maskShape="${maskShape}" curtainAxis="${curtainAxis}" playing={${playing}} />
\`\`\``,
        },
        {
          id: "horizontal-journey",
          badge: "Horizontal Journey · Stagger",
          title: "Horizontal Content Journey & Staggered Scene Reel",
          subtitle:
            "Vertical scroll progression drives a wide 4-chapter architectural exhibition horizontally with internal counter-parallax photography.",
          interactionHint: "Click chapter numbers 01–04, wheel, or scrub track",
          minHeightClass: "min-h-[460px]",
          fileName: "HorizontalJourneyStageDemo.tsx",
          controls: () => (
            <>
              <PillSelect
                value={journeyCardStyle}
                onChange={setJourneyCardStyle}
                options={[
                  { value: "flat", label: "Editorial Flat" },
                  { value: "tilted", label: "Alternating Tilt" },
                ]}
              />
              <PillSelect
                value={journeySpeed}
                onChange={setJourneySpeed}
                options={[
                  { value: "0.6", label: "Calm" },
                  { value: "0.85", label: "Standard" },
                  { value: "1.4", label: "Fast" },
                ]}
              />
            </>
          ),
          renderStage: ({ playing, replayKey }) => (
            <HorizontalJourneyStage
              cardStyle={journeyCardStyle}
              speed={Number(journeySpeed)}
              playing={playing}
              replayKey={replayKey}
            />
          ),
          tsxCode: ({ playing }) => `// Selected: Card Style "${journeyCardStyle}" · Track Speed: ${journeySpeed}x
import { HorizontalJourneyStage } from "sero-ui/motion";

export function HorizontalJourneyStageDemo() {
  return (
    <HorizontalJourneyStage
      cardStyle="${journeyCardStyle}"
      speed={${journeySpeed}}
      playing={${playing}}
    />
  );
}`,
          mdCode: ({ playing }) => `# HorizontalJourneyStage — Sero UI Motion Skill

## Selected Configuration
- **Panel Orientation Style:** \`cardStyle="${journeyCardStyle}"\`
- **Horizontal Track Speed:** \`speed={${journeySpeed}}\`
- **Continuous Playback:** \`playing={${playing}}\`

## Usage
\`\`\`tsx
<HorizontalJourneyStage cardStyle="${journeyCardStyle}" speed={${journeySpeed}} playing={${playing}} />
\`\`\``,
        },
      ],
    },

    /* ====================================================================== */
    /* C. HOVER & MICRO                                                       */
    /* ====================================================================== */
    "hover-micro": {
      slug: "hover-micro",
      eyebrow: "Tactile Physics",
      title: "Hover & Micro",
      description:
        "Zero-render spring-physics pointer interactions: magnetic attraction fields with multi-mass orbital followers, multi-card radial spotlight grids with continuous border beams, liquid wave buttons, elastic rubber controls, and SVG displacement galleries.",
      highlights: ["useMotionValue 60/120fps", "Multi-Card Spotlight + Border Beam", "Liquid & Elastic Controls"],
      propsList: [
        { name: "strength / magneticPull", type: "number", defaultVal: "0.52", description: "Cursor attraction factor for magnetic buttons and photo frames." },
        { name: "spotlightRadius", type: "number", defaultVal: "240", description: "Radial spotlight diameter in pixels across bento card boundaries." },
        { name: "liquidTone", type: '"saffron" | "emerald" | "rose"', defaultVal: '"saffron"', description: "Wave fill pigment for liquid hover buttons." },
        { name: "distortionScale", type: "number", defaultVal: "22", description: "SVG feDisplacementMap warp intensity on gallery hover." },
      ],
      stages: [
        {
          id: "magnetic-field",
          badge: "Magnetism · Spring Followers",
          title: "Magnetic Interaction Field & Spring-Chained Followers",
          subtitle:
            "Large magnetic buttons pull toward your pointer with inner-icon parallax while spring-chained geometric satellites trail your cursor.",
          interactionHint: "Sweep cursor across stage & hover buttons",
          supportsContinuous: false,
          fileName: "MagneticFieldStageDemo.tsx",
          controls: () => (
            <>
              <PillSelect
                value={magStrength}
                onChange={setMagStrength}
                options={[
                  { value: "0.28", label: "Subtle Pull" },
                  { value: "0.52", label: "Strong Pull" },
                  { value: "0.78", label: "Hyper Pull" },
                ]}
              />
              <PillSelect
                value={followerCount}
                onChange={setFollowerCount}
                options={[
                  { value: "2", label: "2 Followers" },
                  { value: "4", label: "4-Mass Trail" },
                ]}
              />
            </>
          ),
          renderStage: () => (
            <MagneticFieldStage
              strength={Number(magStrength)}
              followerCount={Number(followerCount) as 2 | 4}
            />
          ),
          tsxCode: () => `// Selected: Magnetic Pull ${magStrength} · ${followerCount} Spring Followers
import { MagneticFieldStage } from "sero-ui/motion";

export function MagneticFieldStageDemo() {
  return (
    <MagneticFieldStage
      strength={${magStrength}}
      followerCount={${followerCount}}
    />
  );
}`,
          mdCode: () => `# MagneticFieldStage — Sero UI Motion Skill

## Selected Configuration
- **Magnetic Attraction Factor:** \`strength={${magStrength}}\`
- **Spring-Chained Cursor Followers:** \`followerCount={${followerCount}}\`

## Performance
- Uses \`useMotionValue\` + \`useSpring\` so 60/120fps pointer tracking triggers zero React component re-renders.

## Usage
\`\`\`tsx
<MagneticFieldStage strength={${magStrength}} followerCount={${followerCount}} />
\`\`\``,
        },
        {
          id: "spotlight-border-bento",
          badge: "Spotlight · 3D Tilt · Border Beam",
          title: "Spotlight 3D Bento & Continuous Tracing Borders",
          subtitle:
            "A shared radial light source illuminates neighboring cards across grid gaps while conic light beams trace every card perimeter continuously.",
          interactionHint: "Glide cursor across card boundaries",
          fileName: "SpotlightTracingBentoStageDemo.tsx",
          controls: () => (
            <>
              <PillSelect
                value={spotRadius}
                onChange={setSpotRadius}
                options={[
                  { value: "180", label: "180px Tight" },
                  { value: "240", label: "240px Balanced" },
                  { value: "360", label: "360px Wide" },
                ]}
              />
              <PillSelect
                value={bentoTilt}
                onChange={setBentoTilt}
                options={[
                  { value: "10", label: "10° Subtle Tilt" },
                  { value: "18", label: "18° Deep Tilt" },
                  { value: "26", label: "26° Extreme" },
                ]}
              />
            </>
          ),
          renderStage: ({ playing }) => (
            <SpotlightTracingBentoStage
              playing={playing}
              spotlightRadius={Number(spotRadius)}
              tiltMax={Number(bentoTilt)}
            />
          ),
          tsxCode: ({ playing }) => `// Selected: ${spotRadius}px Spotlight Radius · ${bentoTilt}° 3D Tilt · Border Beam ${playing ? "Live" : "Paused"}
import { SpotlightTracingBentoStage } from "sero-ui/motion";

export function SpotlightTracingBentoStageDemo() {
  return (
    <SpotlightTracingBentoStage
      spotlightRadius={${spotRadius}}
      tiltMax={${bentoTilt}}
      playing={${playing}}
    />
  );
}`,
          mdCode: ({ playing }) => `# SpotlightTracingBentoStage — Sero UI Motion Skill

## Selected Configuration
- **Cross-Card Spotlight Radius:** \`spotlightRadius={${spotRadius}}\` (${spotRadius}px)
- **3D Perspective Tilt Angle:** \`tiltMax={${bentoTilt}}\` (${bentoTilt}°)
- **Tracing Conic Border Beam:** \`playing={${playing}}\`

## Usage
\`\`\`tsx
<SpotlightTracingBentoStage spotlightRadius={${spotRadius}} tiltMax={${bentoTilt}} playing={${playing}} />
\`\`\``,
        },
        {
          id: "liquid-elastic-dock",
          badge: "Liquid · Elastic · Morphing Nav",
          title: "Liquid Wave Buttons, Elastic Pill & Gaussian Morphing Nav",
          subtitle:
            "Buttons flood with animated SVG liquid waves on hover, a draggable rubber pill stretches with volume-preserving physics, and a Gaussian dock morphs its active panel.",
          interactionHint: "Hover liquid buttons · Drag lime pill · Click dock items",
          supportsContinuous: false,
          fileName: "LiquidElasticNavStageDemo.tsx",
          controls: () => (
            <>
              <PillSelect
                value={liquidTone}
                onChange={setLiquidTone}
                options={[
                  { value: "saffron", label: "Saffron Wave" },
                  { value: "emerald", label: "Emerald Wave" },
                  { value: "rose", label: "Rose Wave" },
                ]}
              />
              <PillSelect
                value={elasticity}
                onChange={setElasticity}
                options={[
                  { value: "0.45", label: "Firm 0.45" },
                  { value: "0.65", label: "Rubber 0.65" },
                  { value: "0.85", label: "Loose 0.85" },
                ]}
              />
            </>
          ),
          renderStage: () => (
            <LiquidElasticNavStage
              liquidTone={liquidTone}
              elasticity={Number(elasticity)}
              activeNavId={activeDockId}
              onActiveNavChange={setActiveDockId}
            />
          ),
          tsxCode: () => `// Selected: Liquid Wave "${liquidTone}" · Elasticity ${elasticity} · Active Nav "${activeDockId}"
import { LiquidElasticNavStage } from "sero-ui/motion";

export function LiquidElasticNavStageDemo() {
  return (
    <LiquidElasticNavStage
      liquidTone="${liquidTone}"
      elasticity={${elasticity}}
      activeNavId="${activeDockId}"
    />
  );
}`,
          mdCode: () => `# LiquidElasticNavStage — Sero UI Motion Skill

## Selected Configuration
- **Liquid Wave Pigment:** \`liquidTone="${liquidTone}"\`
- **Drag Rubber Elasticity:** \`elasticity={${elasticity}}\`
- **Selected Morphing Dock Section:** \`activeNavId="${activeDockId}"\`

## Usage
\`\`\`tsx
<LiquidElasticNavStage liquidTone="${liquidTone}" elasticity={${elasticity}} activeNavId="${activeDockId}" />
\`\`\``,
        },
        {
          id: "magnetic-distortion-gallery",
          badge: "Magnetic Gallery · SVG Warp",
          title: "Magnetic Image Gallery with Live Turbulence Distortion",
          subtitle:
            "Editorial photo frames lean magnetically toward your pointer while applying live SVG fractal-noise displacement ripples.",
          interactionHint: "Hover across each photograph to warp & attract",
          supportsContinuous: false,
          fileName: "MagneticDistortionGalleryStageDemo.tsx",
          controls: () => (
            <>
              <PillSelect
                value={distortionScale}
                onChange={setDistortionScale}
                options={[
                  { value: "14", label: "Gentle Ripple (14)" },
                  { value: "22", label: "Liquid Warp (22)" },
                  { value: "38", label: "Heavy Surge (38)" },
                ]}
              />
              <PillSelect
                value={galleryPull}
                onChange={setGalleryPull}
                options={[
                  { value: "0.12", label: "Subtle Pull" },
                  { value: "0.16", label: "Balanced" },
                  { value: "0.26", label: "Strong Pull" },
                ]}
              />
            </>
          ),
          renderStage: () => (
            <MagneticDistortionGalleryStage
              distortionScale={Number(distortionScale)}
              magneticPull={Number(galleryPull)}
            />
          ),
          tsxCode: () => `// Selected: SVG Displacement Scale ${distortionScale} · Magnetic Pull ${galleryPull}
import { MagneticDistortionGalleryStage } from "sero-ui/motion";

export function MagneticDistortionGalleryStageDemo() {
  return (
    <MagneticDistortionGalleryStage
      distortionScale={${distortionScale}}
      magneticPull={${galleryPull}}
    />
  );
}`,
          mdCode: () => `# MagneticDistortionGalleryStage — Sero UI Motion Skill

## Selected Configuration
- **SVG feDisplacementMap Scale:** \`distortionScale={${distortionScale}}\`
- **Magnetic Frame Attraction:** \`magneticPull={${galleryPull}}\`

## Usage
\`\`\`tsx
<MagneticDistortionGalleryStage distortionScale={${distortionScale}} magneticPull={${galleryPull}} />
\`\`\``,
        },
      ],
    },

    /* ====================================================================== */
    /* D. BACKGROUND & AMBIENT                                                */
    /* ====================================================================== */
    "background-ambient": {
      slug: "background-ambient",
      eyebrow: "Immersive Worlds",
      title: "Background & Ambient",
      description:
        "Twelve full-bleed animated background worlds across four interactive engines: flowing aurora & liquid mesh atmospheres, high-DPI particle constellations, 3D warp starfields, Indic digital rain, gooey metaballs, parallax wave oceans, 3D horizon grids, energy cores, and a 7fps hand-drawn doodle universe.",
      highlights: ["12 Switchable Worlds", "Viewport Auto-Pause", "Pointer-Reactive Fields"],
      propsList: [
        { name: "variant / world / mode / scene", type: "string", defaultVal: '"aurora"', description: "Switches between the 12 ambient background worlds." },
        { name: "palette", type: '"ceylon" | "monsoon" | "solar"', defaultVal: '"ceylon"', description: "Color atmosphere for Aurora & Mesh gradient worlds." },
        { name: "rainScript", type: '"mixed" | "si" | "ta" | "cyber"', defaultVal: '"mixed"', description: "Glyph character set when world is set to Digital Rain." },
        { name: "playing", type: "boolean", defaultVal: "true", description: "Automatically pauses RAF/Canvas loops when scrolled out of view." },
      ],
      stages: [
        {
          id: "aurora-mesh-liquid",
          badge: "Aurora · Mesh · Liquid World",
          title: "Aurora Flow, Mesh Gradient & Liquid Conic Atmosphere",
          subtitle:
            "Four autonomously orbiting colour fields blend continuously while a fifth reactive light-well follows your cursor.",
          interactionHint: "Move cursor to warp light-well · Switch worlds & palettes",
          minHeightClass: "min-h-[460px]",
          fileName: "AuroraLiquidMeshWorldDemo.tsx",
          controls: () => (
            <>
              <PillSelect
                value={auroraVariant}
                onChange={setAuroraVariant}
                options={[
                  { value: "aurora", label: "Aurora Flow" },
                  { value: "mesh", label: "Mesh Gradient" },
                  { value: "liquid", label: "Liquid Swirl" },
                ]}
              />
              <PillSelect
                value={auroraPalette}
                onChange={setAuroraPalette}
                options={[
                  { value: "ceylon", label: "Ceylon" },
                  { value: "monsoon", label: "Monsoon" },
                  { value: "solar", label: "Solar" },
                ]}
              />
            </>
          ),
          renderStage: ({ playing }) => (
            <AuroraLiquidMeshWorld
              variant={auroraVariant}
              palette={auroraPalette}
              playing={playing}
            />
          ),
          tsxCode: ({ playing }) => `// Selected: World "${auroraVariant}" · Palette "${auroraPalette}" (${paletteHexes})
import { AuroraLiquidMeshWorld } from "sero-ui/motion";

export function AuroraLiquidMeshWorldDemo() {
  return (
    <AuroraLiquidMeshWorld
      variant="${auroraVariant}"
      palette="${auroraPalette}"
      playing={${playing}}
    />
  );
}`,
          mdCode: ({ playing }) => `# AuroraLiquidMeshWorld — Sero UI Motion Skill

## Selected Configuration
- **Atmospheric World:** \`variant="${auroraVariant}"\`
- **Pigment Palette:** \`palette="${auroraPalette}"\` — Stops: \`${paletteHexes}\`
- **Continuous Playback:** \`playing={${playing}}\`

## Usage
\`\`\`tsx
<AuroraLiquidMeshWorld variant="${auroraVariant}" palette="${auroraPalette}" playing={${playing}} />
\`\`\``,
        },
        {
          id: "particles-starfield-rain",
          badge: "Particles · 3D Starfield · Digital Rain",
          title: "Interactive Particle Universe, 3D Starfield & Indic Digital Rain",
          subtitle:
            "High-DPI canvas engine featuring constellation proximity links with click shockwaves, pointer-steered 3D warp starfields, and Sinhala/Tamil/Cyber digital streams.",
          interactionHint: "Move cursor to attract/steer · Click canvas for shockwave",
          minHeightClass: "min-h-[460px]",
          fileName: "ParticleStarfieldUniverseDemo.tsx",
          controls: () => (
            <>
              <PillSelect
                value={canvasWorld}
                onChange={setCanvasWorld}
                options={[
                  { value: "particles", label: "Particle Universe" },
                  { value: "starfield", label: "3D Starfield" },
                  { value: "rain", label: "Indic Digital Rain" },
                ]}
              />
              {canvasWorld === "rain" && (
                <PillSelect
                  value={rainScript}
                  onChange={setRainScript}
                  options={[
                    { value: "mixed", label: "Mixed" },
                    { value: "si", label: "සිංහල" },
                    { value: "ta", label: "தமிழ்" },
                    { value: "cyber", label: "Cyber" },
                  ]}
                />
              )}
              <PillSelect
                value={warpSpeed}
                onChange={setWarpSpeed}
                options={[
                  { value: "0.8", label: "0.8×" },
                  { value: "1.4", label: "1.4×" },
                  { value: "2.4", label: "2.4× Warp" },
                ]}
              />
            </>
          ),
          renderStage: ({ playing }) => (
            <ParticleStarfieldUniverse
              world={canvasWorld}
              rainScript={rainScript}
              speed={Number(warpSpeed)}
              playing={playing}
            />
          ),
          tsxCode: ({ playing }) => `// Selected: Canvas World "${canvasWorld}"${canvasWorld === "rain" ? ` · Rain Script "${rainScript}"` : ""} · Speed ${warpSpeed}x
import { ParticleStarfieldUniverse } from "sero-ui/motion";

export function ParticleStarfieldUniverseDemo() {
  return (
    <ParticleStarfieldUniverse
      world="${canvasWorld}"${canvasWorld === "rain" ? `\n      rainScript="${rainScript}"` : ""}
      speed={${warpSpeed}}
      playing={${playing}}
    />
  );
}`,
          mdCode: ({ playing }) => `# ParticleStarfieldUniverse — Sero UI Motion Skill

## Selected Configuration
- **Canvas World:** \`world="${canvasWorld}"\`${canvasWorld === "rain" ? `\n- **Digital Rain Character Pool:** \`rainScript="${rainScript}"\`` : ""}
- **Velocity Multiplier:** \`speed={${warpSpeed}}\`
- **Continuous Playback:** \`playing={${playing}}\` (auto-paused offscreen via \`IntersectionObserver\`)

## Usage
\`\`\`tsx
<ParticleStarfieldUniverse world="${canvasWorld}"${canvasWorld === "rain" ? ` rainScript="${rainScript}"` : ""} speed={${warpSpeed}} playing={${playing}} />
\`\`\``,
        },
        {
          id: "liquid-blobs-ocean",
          badge: "Metaballs · Wave Ocean",
          title: "Liquid Blob World & Multi-Strata Wave Ocean",
          subtitle:
            "Organic SVG metaballs continuously fuse and split with a cursor-driven master blob, or switch to a 4-layer harmonic parallax ocean.",
          interactionHint: "Move pointer to fuse liquid blobs · Switch Blobs / Ocean",
          minHeightClass: "min-h-[460px]",
          fileName: "LiquidBlobWaveWorldDemo.tsx",
          controls: () => (
            <>
              <PillSelect
                value={fluidWorld}
                onChange={setFluidWorld}
                options={[
                  { value: "blobs", label: "Liquid Blob World" },
                  { value: "ocean", label: "Animated Wave Ocean" },
                ]}
              />
              <PillSelect
                value={fluidSpeed}
                onChange={setFluidSpeed}
                options={[
                  { value: "0.7", label: "Calm 0.7×" },
                  { value: "1", label: "Normal 1×" },
                  { value: "1.6", label: "Surge 1.6×" },
                ]}
              />
            </>
          ),
          renderStage: ({ playing }) => (
            <LiquidBlobWaveWorld
              mode={fluidWorld}
              speed={Number(fluidSpeed)}
              playing={playing}
            />
          ),
          tsxCode: ({ playing }) => `// Selected: Fluid World "${fluidWorld}" · Speed ${fluidSpeed}x
import { LiquidBlobWaveWorld } from "sero-ui/motion";

export function LiquidBlobWaveWorldDemo() {
  return (
    <LiquidBlobWaveWorld
      mode="${fluidWorld}"
      speed={${fluidSpeed}}
      playing={${playing}}
    />
  );
}`,
          mdCode: ({ playing }) => `# LiquidBlobWaveWorld — Sero UI Motion Skill

## Selected Configuration
- **Fluid Environment:** \`mode="${fluidWorld}"\` (${fluidWorld === "blobs" ? "SVG Gooey Metaball Fusion" : "4-Layer Harmonic Parallax Wave Ocean"})
- **Flow Speed:** \`speed={${fluidSpeed}}\`
- **Continuous Playback:** \`playing={${playing}}\`

## Usage
\`\`\`tsx
<LiquidBlobWaveWorld mode="${fluidWorld}" speed={${fluidSpeed}} playing={${playing}} />
\`\`\``,
        },
        {
          id: "spatial-energy-doodle",
          badge: "3D Grid · Energy · Doodle World",
          title: "Spatial 3D Grid, Energy Resonance Core & Living Doodle Universe",
          subtitle:
            "Scrolling 3D horizon grid with true 6-face floating polyhedra, expanding plasma energy rings, and a 7fps frame-by-frame hand-sketched doodle notebook.",
          interactionHint: "Switch Grid / Energy / Doodle · Move cursor to tilt horizon",
          minHeightClass: "min-h-[460px]",
          fileName: "SpatialDoodleEnergyWorldDemo.tsx",
          controls: () => (
            <PillSelect
              value={spatialScene}
              onChange={setSpatialScene}
              options={[
                { value: "grid", label: "3D Grid + Polyhedra" },
                { value: "energy", label: "Energy Field" },
                { value: "doodle", label: "Doodle Universe" },
              ]}
            />
          ),
          renderStage: ({ playing }) => (
            <SpatialDoodleEnergyWorld scene={spatialScene} playing={playing} />
          ),
          tsxCode: ({ playing }) => `// Selected: Ambient Scene "${spatialScene}"
import { SpatialDoodleEnergyWorld } from "sero-ui/motion";

export function SpatialDoodleEnergyWorldDemo() {
  return (
    <SpatialDoodleEnergyWorld
      scene="${spatialScene}"
      playing={${playing}}
    />
  );
}`,
          mdCode: ({ playing }) => `# SpatialDoodleEnergyWorld — Sero UI Motion Skill

## Selected Configuration
- **Active Ambient Scene:** \`scene="${spatialScene}"\`
- **Continuous Playback:** \`playing={${playing}}\`

## Scene Architecture
- ${
            spatialScene === "grid"
              ? "Scrolling 3D `rotateX(64deg)` perspective horizon grid with 3 true 6-face CSS `preserve-3d` rotating cubes."
              : spatialScene === "energy"
                ? "Expanding concentric shockwave rings paired with counter-rotating SVG orbital radar arcs."
                : "Graph-paper field notebook with self-drawing SVG fountain-pen strokes and 7fps frame-by-frame sketch line boil."
          }

## Usage
\`\`\`tsx
<SpatialDoodleEnergyWorld scene="${spatialScene}" playing={${playing}} />
\`\`\``,
        },
      ],
    },

    /* ====================================================================== */
    /* E. TRANSITIONS & LAYOUT                                                */
    /* ====================================================================== */
    "transitions-layout": {
      slug: "transitions-layout",
      eyebrow: "Spatial FLIP & Portals",
      title: "Transitions & Layout",
      description:
        "Full-interface spatial choreography: multi-layout Bento/Grid/List morphing with shared-element hero card expansion, click-origin circular screen portals, overlapping shutter wipes, 3D page flips, expanding mega-navigation, and 3D receding background modals.",
      highlights: ["Shared layoutId Gallery → Hero", "Circular Portal & 3D Page Flip", "3D Depth Modal"],
      propsList: [
        { name: "layoutMode", type: '"bento" | "grid" | "list"', defaultVal: '"bento"', description: "Controlled layout arrangement for SharedGalleryLayoutStudio." },
        { name: "mode", type: '"circular" | "curtain" | "flip3d"', defaultVal: '"circular"', description: "Viewport transition engine for CinematicScreenTransitionsStage." },
        { name: "navExpanded", type: "boolean", defaultVal: "false", description: "Controls mega-navigation island expansion in ExpandingNavModalStage." },
        { name: "activeTab", type: '"Architecture" | "Motion Physics" | "Localization"', defaultVal: '"Architecture"', description: "Selected directional tab panel." },
      ],
      stages: [
        {
          id: "shared-gallery-morph",
          badge: "Morphing Layout · Shared Image",
          title: "Morphing Layout & Shared-Element Gallery Expansion",
          subtitle:
            "Reflow seamlessly between Bento Mosaic, 2×2 Studio Grid, and Editorial List—and click any card to morph its exact image, badge, and title into a hero detail view.",
          interactionHint: "Switch Bento / Grid / List · Click any card to expand",
          supportsContinuous: false,
          minHeightClass: "min-h-[470px]",
          fileName: "SharedGalleryLayoutStudioDemo.tsx",
          controls: () => (
            <PillSelect
              value={galleryLayout}
              onChange={setGalleryLayout}
              options={[
                { value: "bento", label: "Bento Mosaic" },
                { value: "grid", label: "2×2 Studio Grid" },
                { value: "list", label: "Editorial List" },
              ]}
            />
          ),
          renderStage: () => (
            <SharedGalleryLayoutStudio
              layoutMode={galleryLayout}
              onLayoutModeChange={setGalleryLayout}
            />
          ),
          tsxCode: () => `// Selected Layout Arrangement: "${galleryLayout}"
import { SharedGalleryLayoutStudio } from "sero-ui/motion";

export function SharedGalleryLayoutStudioDemo() {
  return <SharedGalleryLayoutStudio layoutMode="${galleryLayout}" />;
}`,
          mdCode: () => `# SharedGalleryLayoutStudio — Sero UI Motion Skill

## Selected Configuration
- **Gallery Layout Arrangement:** \`layoutMode="${galleryLayout}"\`

## Motion Blueprint
- Uses scoped \`LayoutGroup\` and shared \`layoutId\` projections for zero-jump FLIP transitions across \`bento\`, \`grid\`, \`list\`, and expanded detail modal views.

## Usage
\`\`\`tsx
<SharedGalleryLayoutStudio layoutMode="${galleryLayout}" />
\`\`\``,
        },
        {
          id: "screen-transitions",
          badge: "Circular Portal · Curtain · 3D Flip",
          title: "Circular Screen Reveal, Multi-Curtain Wipe & 3D Page Flip",
          subtitle:
            "Click anywhere inside the viewport to launch an expanding circular clip-path portal from that exact coordinate, a dual-layer shutter wipe, or a 3D perspective page turn.",
          interactionHint: "Click anywhere on the screen stage to trigger transition",
          minHeightClass: "min-h-[440px]",
          fileName: "CinematicScreenTransitionsStageDemo.tsx",
          controls: () => (
            <PillSelect
              value={screenMode}
              onChange={setScreenMode}
              options={[
                { value: "circular", label: "Circular Portal" },
                { value: "curtain", label: "Layered Curtains" },
                { value: "flip3d", label: "3D Page Flip" },
              ]}
            />
          ),
          renderStage: ({ playing }) => (
            <CinematicScreenTransitionsStage mode={screenMode} playing={playing} />
          ),
          tsxCode: ({ playing }) => `// Selected Screen Transition Engine: "${screenMode}"
import { CinematicScreenTransitionsStage } from "sero-ui/motion";

export function CinematicScreenTransitionsStageDemo() {
  return (
    <CinematicScreenTransitionsStage
      mode="${screenMode}"
      playing={${playing}}
    />
  );
}`,
          mdCode: ({ playing }) => `# CinematicScreenTransitionsStage — Sero UI Motion Skill

## Selected Configuration
- **Transition Engine:** \`mode="${screenMode}"\` (${
            screenMode === "circular"
              ? "Click-origin `clip-path: circle(0% -> 150% at x y)` portal"
              : screenMode === "curtain"
                ? "Dual-layer staggered shutter wipe"
                : "3D `perspective: 1300px` `rotateY` page turn"
          })
- **Auto-Cycle Screens:** \`playing={${playing}}\`

## Usage
\`\`\`tsx
<CinematicScreenTransitionsStage mode="${screenMode}" playing={${playing}} />
\`\`\``,
        },
        {
          id: "expanding-nav-modal",
          badge: "Expanding Nav · Fluid Tabs · Depth Modal",
          title: "Expanding Mega-Navigation, Directional Tabs & Layered 3D Modal",
          subtitle:
            "Expand the top navigation island smoothly, switch tabs with index-aware directional momentum, and open a modal that pushes the workspace back in 3D depth.",
          interactionHint: "Expand Mega Menu · Switch tabs · Open Layered Modal",
          supportsContinuous: false,
          minHeightClass: "min-h-[450px]",
          fileName: "ExpandingNavModalStageDemo.tsx",
          controls: () => (
            <>
              <PillSelect
                value={navExpanded ? "open" : "closed"}
                onChange={(v) => setNavExpanded(v === "open")}
                options={[
                  { value: "closed", label: "Nav Compact" },
                  { value: "open", label: "Mega Nav Open" },
                ]}
              />
              <PillSelect
                value={fluidTab}
                onChange={setFluidTab}
                options={[
                  { value: "Architecture", label: "Architecture" },
                  { value: "Motion Physics", label: "Motion Physics" },
                  { value: "Localization", label: "Localization" },
                ]}
              />
            </>
          ),
          renderStage: () => (
            <ExpandingNavModalStage
              navExpanded={navExpanded}
              onNavExpandedChange={setNavExpanded}
              activeTab={fluidTab}
              onActiveTabChange={setFluidTab}
            />
          ),
          tsxCode: () => `// Selected: Mega Nav ${navExpanded ? "Expanded" : "Compact"} · Active Tab "${fluidTab}"
import { ExpandingNavModalStage } from "sero-ui/motion";

export function ExpandingNavModalStageDemo() {
  return (
    <ExpandingNavModalStage
      navExpanded={${navExpanded}}
      activeTab="${fluidTab}"
    />
  );
}`,
          mdCode: () => `# ExpandingNavModalStage — Sero UI Motion Skill

## Selected Configuration
- **Mega-Navigation Expanded:** \`navExpanded={${navExpanded}}\`
- **Active Directional Tab:** \`activeTab="${fluidTab}"\`

## Usage
\`\`\`tsx
<ExpandingNavModalStage navExpanded={${navExpanded}} activeTab="${fluidTab}" />
\`\`\``,
        },
      ],
    },

    /* ====================================================================== */
    /* F. 3D & INTERACTIVE                                                    */
    /* ====================================================================== */
    "3d-interactive": {
      slug: "3d-interactive",
      eyebrow: "Spatial Matrices & Territory Contours",
      title: "3D & Interactive",
      description:
        "Interactive geographic & spatial motion: type-to-animate Sri Lanka province, district, and global country contour maps with national flag or per-province flag fills, alongside 360° cylindrical 3D carousels, Fibonacci globes, exploded Z-layer artifacts, and extruded 3D typography.",
      highlights: ["Province & Country Contour Reveal", "Sri Lankan National & Province Flags", "360° Cylindrical Carousel"],
      propsList: [
        { name: "query", type: "string", defaultVal: '""', description: "Typed Sri Lanka province/district (e.g. 'Kandy', 'Colombo', 'Galle') or country ('USA', 'Europe', 'Japan') to reveal its contour animation." },
        { name: "lkFillMode", type: '"pastel" | "national-flag" | "province-flag"', defaultVal: '"pastel"', description: "Fill style for Sri Lankan provinces & districts: offset pastel bands, the Sri Lankan national flag, or each province's own flag. Countries always use their national flag." },
        { name: "provinceFlagImages", type: "Partial<Record<string, string>>", defaultVal: "undefined", description: "Optional real flag artwork URLs keyed by province code (WP, CP, SP, NP, EP, NW, NC, UP, SG) to override the stylized province flag artwork." },
        { name: "radius", type: "number", defaultVal: "265", description: "Cylinder radius in pixels for Interactive3DCarouselStage." },
        { name: "nodeCount / beaconSet", type: 'number / "global" | "sri-lanka"', defaultVal: '88 / "global"', description: "Fibonacci sphere density and city beacon markers." },
        { name: "exploded", type: "boolean", defaultVal: "true", description: "Separates Z-axis layers (-60px to +115px) in OrbitProductShowcase3D." },
      ],
      stages: [
        {
          id: "province-contour-explorer",
          badge: "SL Provinces · Districts · Countries",
          title: "Type-to-Animate Province, District & Country Contour Reveal",
          subtitle:
            "Type any Sri Lankan district or province (Kandy, Colombo, Galle, Jaffna, Central, Western…) or country (USA, Europe, Japan…), then switch LK fill between offset pastel print bands, the Sri Lankan national flag, or each province's own flag.",
          interactionHint: "Type Kandy, Colombo, Galle, USA… then switch LK fill: Pastel / Sri Lanka Flag / Province Flag",
          minHeightClass: "min-h-[480px]",
          fileName: "ProvinceContourExplorerDemo.tsx",
          renderStage: ({ playing, replayKey }) => (
            <ProvinceContourExplorer
              query={provinceQuery}
              onQueryChange={setProvinceQuery}
              lkFillMode={provinceLkFillMode}
              onLkFillModeChange={setProvinceLkFillMode}
              playing={playing}
              replayKey={replayKey}
            />
          ),
          tsxCode: ({ playing }) => {
            const matched = findGeoContour(provinceQuery);
            const surface = matched
              ? getGeoContourSurface(matched, provinceLkFillMode)
              : null;
            const fillDesc = matched
              ? `${matched.label} · ${surface?.badgeLabel ?? "Offset 3-Band Pastel Print Plates"}`
              : `Auto-Cycling SL Districts (Kandy, Colombo, Galle...) · LK fill: ${provinceLkFillMode}`;
            return `// Selected Query: ${provinceQuery ? `"${provinceQuery}"` : '""'} · ${fillDesc}
import { ProvinceContourExplorer } from "sero-ui/motion";

export function ProvinceContourExplorerDemo() {
  return (
    <ProvinceContourExplorer
      query="${provinceQuery.replace(/"/g, '\\"')}"
      lkFillMode="${provinceLkFillMode}"
      playing={${playing}}
    />
  );
}`;
          },
          mdCode: ({ playing }) => {
            const matched = findGeoContour(provinceQuery);
            const surface = matched
              ? getGeoContourSurface(matched, provinceLkFillMode)
              : getGeoContourSurface(
                  {
                    id: "district-LK-21",
                    label: "Kandy",
                    kind: "sl-district",
                    provinceCode: "CP",
                    lat: 7.29,
                    lon: 80.63,
                    paths: [],
                    aliases: [],
                  },
                  provinceLkFillMode,
                );
            const themeLine = `- **Visual Mode:** ${surface.badgeLabel} (canvas \`${surface.canvasBg}\`, stroke \`${surface.strokeColor}\`)`;
            return `# ProvinceContourExplorer — Sero UI Motion Skill

## Selected Configuration
- **Active Territory Query:** \`query="${provinceQuery.replace(/"/g, '\\"')}"\` (${matched ? `Matched: ${matched.label}` : "Auto-cycling Sri Lankan districts starting from Kandy"})
- **Sri Lanka Fill Mode:** \`lkFillMode="${provinceLkFillMode}"\` (Pastel 3-Band / Sri Lankan National Flag / Per-Province Flag)
${themeLine}
- **Continuous Motion:** \`playing={${playing}}\`

## Motion Blueprint
- **Sri Lanka Provinces & Districts (\`Kandy\`, \`Colombo\`, \`Galle\`…):** Renders an offset soft-rounded silhouette filled with 3 staggered diagonal pastel bands, the Sri Lankan national flag, or the matching province's flag emblem, topped with a self-drawing \`pathLength: 0 -> 1\` contour outline.
- **Province Flags (\`province-flag\`):** Uses stylized palettes + emblems per province code, and accepts official artwork via \`provinceFlagImages={{ WP: "/flags/western.png" }}\`.
- **Global Countries (\`USA\`, \`Europe\`, \`Japan\`, \`UK\`, \`India\`, \`Australia\`…):** Always uses that country's animated national flag artwork regardless of \`lkFillMode\`.

## Usage
\`\`\`tsx
<ProvinceContourExplorer query="${provinceQuery.replace(/"/g, '\\"')}" lkFillMode="${provinceLkFillMode}" playing={${playing}} />
\`\`\``;
          },
        },
        {
          id: "3d-ring-carousel",
          badge: "360° Cylinder · Drag Spin",
          title: "Interactive 3D Cylindrical Carousel",
          subtitle:
            "Eight spatial cards arranged around a 3D ring—auto-orbits continuously and responds immediately to horizontal pointer dragging or azimuth step buttons.",
          interactionHint: "Drag horizontally anywhere or click step arrows",
          minHeightClass: "min-h-[470px]",
          fileName: "Interactive3DCarouselStageDemo.tsx",
          controls: () => (
            <>
              <PillSelect
                value={carouselRadius}
                onChange={setCarouselRadius}
                options={[
                  { value: "225", label: "225px Tight" },
                  { value: "265", label: "265px Standard" },
                  { value: "305", label: "305px Wide" },
                ]}
              />
              <PillSelect
                value={carouselSpeed}
                onChange={setCarouselSpeed}
                options={[
                  { value: "0.6", label: "0.6×" },
                  { value: "1", label: "1×" },
                  { value: "1.8", label: "1.8×" },
                ]}
              />
            </>
          ),
          renderStage: ({ playing }) => (
            <Interactive3DCarouselStage
              radius={Number(carouselRadius)}
              speed={Number(carouselSpeed)}
              playing={playing}
            />
          ),
          tsxCode: ({ playing }) => `// Selected: Cylinder Radius ${carouselRadius}px · Orbit Speed ${carouselSpeed}x
import { Interactive3DCarouselStage } from "sero-ui/motion";

export function Interactive3DCarouselStageDemo() {
  return (
    <Interactive3DCarouselStage
      radius={${carouselRadius}}
      speed={${carouselSpeed}}
      playing={${playing}}
    />
  );
}`,
          mdCode: ({ playing }) => `# Interactive3DCarouselStage — Sero UI Motion Skill

## Selected Configuration
- **3D Cylinder Radius:** \`radius={${carouselRadius}}\` (${carouselRadius}px)
- **Auto-Orbit Speed:** \`speed={${carouselSpeed}}\`
- **Continuous Orbit:** \`playing={${playing}}\`

## Usage
\`\`\`tsx
<Interactive3DCarouselStage radius={${carouselRadius}} speed={${carouselSpeed}} playing={${playing}} />
\`\`\``,
        },
        {
          id: "3d-fibonacci-sphere",
          badge: "Illustrated 3D Globe · World Countries",
          title: "Interactive 3D Orbital Globe & Country Beacons",
          subtitle:
            "Illustrated cobalt-blue 3D world globe with crisp white coastlines, graphic continent patterns, 3D front/back dashed orbital trajectories, and saffron country badges pinned accurately to each country's landmass.",
          interactionHint: "Drag globe to rotate in 3D · Move cursor to steer spin",
          minHeightClass: "min-h-[480px]",
          fileName: "Interactive3DSphereStageDemo.tsx",
          controls: () => (
            <>
              <PillSelect
                value={globeRegion}
                onChange={setGlobeRegion}
                options={[
                  { value: "auto", label: "360° Auto Spin" },
                  { value: "americas", label: "Americas" },
                  { value: "emea", label: "Europe & Africa" },
                  { value: "apac", label: "Asia & Oceania" },
                ]}
              />
              <PillSelect
                value={sphereNodes}
                onChange={setSphereNodes}
                options={[
                  { value: "56", label: "0.6× Spin" },
                  { value: "88", label: "1× Spin" },
                  { value: "124", label: "1.8× Spin" },
                ]}
              />
            </>
          ),
          renderStage: ({ playing }) => {
            const speedMap = { "56": 0.6, "88": 1, "124": 1.8 } as const;
            return (
              <Interactive3DSphereStage
                orbitSpeed={speedMap[sphereNodes]}
                regionFocus={globeRegion}
                playing={playing}
              />
            );
          },
          tsxCode: ({ playing }) => {
            const speedVal = sphereNodes === "56" ? 0.6 : sphereNodes === "124" ? 1.8 : 1;
            return `// Selected: Region Focus "${globeRegion}" · Orbit Speed: ${speedVal}x
import { Interactive3DSphereStage } from "sero-ui/motion";

export function Interactive3DSphereStageDemo() {
  return (
    <Interactive3DSphereStage
      regionFocus="${globeRegion}"
      orbitSpeed={${speedVal}}
      playing={${playing}}
    />
  );
}`;
          },
          mdCode: ({ playing }) => {
            const speedVal = sphereNodes === "56" ? 0.6 : sphereNodes === "124" ? 1.8 : 1;
            return `# Interactive3DSphereStage — Sero UI Motion Skill

## Selected Configuration
- **Hemisphere / Region Focus:** \`regionFocus="${globeRegion}"\`
- **Orbital Spin Velocity:** \`orbitSpeed={${speedVal}}\`
- **Continuous Spin:** \`playing={${playing}}\`

## Motion Blueprint
- **Illustrated Cobalt 3D World Globe:** Orthographic 3D projection of cobalt-blue continents (\`#104296\`) with bold \`2px\` white coastlines, interior country borders, and clipped graphic patterns (USA stripes/stars, Brazil diamond, East Asia diagonal hatch, India chakra sunburst).
- **Accurate World Country Association:** All 16 country pins and \`#ffb703\` saffron callout badges (\`USA\`, \`CANADA\`, \`MEXICO\`, \`BRAZIL\`, \`ARGENTINA\`, \`UNITED KINGDOM\`, \`GERMANY\`, \`EGYPT\`, \`NIGERIA\`, \`SOUTH AFRICA\`, \`SAUDI ARABIA\`, \`RUSSIA\`, \`INDIA\`, \`CHINA\`, \`JAPAN\`, \`AUSTRALIA\`) are anchored strictly to their real geographic \`(lat, lon)\` centroids with collision-free label placement.
- **Depth-Split 3D Orbital Rings:** Four tilted 3D elliptical trajectories split along \`z < 0\` (behind sphere) and \`z >= 0\` (in front of sphere) with animated orbiting satellite dots.

## Usage
\`\`\`tsx
<Interactive3DSphereStage regionFocus="${globeRegion}" orbitSpeed={${speedVal}} playing={${playing}} />
\`\`\``;
          },
        },
        {
          id: "3d-exploded-orbit",
          badge: "Exploded Z-Stack · Planetary Orbit",
          title: "3D Exploded Artifact Showcase & Planetary Satellites",
          subtitle:
            "Four architectural layers separate along the Z-axis (-60px to +115px) inside a tilted planetary orbital ring while tracking your cursor angle.",
          interactionHint: "Move cursor to inspect 3D angles · Toggle Z-Layer explosion",
          minHeightClass: "min-h-[470px]",
          fileName: "OrbitProductShowcase3DDemo.tsx",
          controls: () => (
            <PillSelect
              value={orbitExploded ? "exploded" : "collapsed"}
              onChange={(v) => setOrbitExploded(v === "exploded")}
              options={[
                { value: "exploded", label: "Exploded Z-Stack" },
                { value: "collapsed", label: "Collapsed Stack" },
              ]}
            />
          ),
          renderStage: ({ playing }) => (
            <OrbitProductShowcase3D
              exploded={orbitExploded}
              onExplodedChange={setOrbitExploded}
              playing={playing}
            />
          ),
          tsxCode: ({ playing }) => `// Selected: Z-Layers ${orbitExploded ? "Exploded (-60px..+115px)" : "Collapsed"} · Planetary Orbit ${playing ? "Live" : "Paused"}
import { OrbitProductShowcase3D } from "sero-ui/motion";

export function OrbitProductShowcase3DDemo() {
  return (
    <OrbitProductShowcase3D
      exploded={${orbitExploded}}
      playing={${playing}}
    />
  );
}`,
          mdCode: ({ playing }) => `# OrbitProductShowcase3D — Sero UI Motion Skill

## Selected Configuration
- **Z-Axis Layer Explosion:** \`exploded={${orbitExploded}}\`
- **Planetary Satellite Orbit:** \`playing={${playing}}\`

## Usage
\`\`\`tsx
<OrbitProductShowcase3D exploded={${orbitExploded}} playing={${playing}} />
\`\`\``,
        },
        {
          id: "spatial-stack-grid",
          badge: "3D Card Stack · Extruded Type",
          title: "3D Z-Depth Card Queue, Extruded Type & Spatial Floor",
          subtitle:
            "Multi-layer Z-extruded 3D typography floats above a pointer-reactive horizon grid and a clickable 3D depth card queue.",
          interactionHint: "Move cursor to tilt 3D type & floor · Click card stack to cycle",
          supportsContinuous: false,
          minHeightClass: "min-h-[460px]",
          fileName: "SpatialDepthStackGridStageDemo.tsx",
          controls: () => (
            <>
              <PillSelect
                value={spatialHeadline}
                onChange={setSpatialHeadline}
                options={[
                  { value: "SPATIAL 3D", label: "SPATIAL 3D" },
                  { value: "SERO ENGINE", label: "SERO ENGINE" },
                  { value: "සෙරෝ 3D", label: "සෙරෝ 3D" },
                  { value: "செரோ 3D", label: "செரோ 3D" },
                ]}
              />
              <PillSelect
                value={extrusionDepth}
                onChange={setExtrusionDepth}
                options={[
                  { value: "4", label: "4 Z-Layers" },
                  { value: "6", label: "6 Z-Layers" },
                  { value: "9", label: "9 Z-Layers" },
                ]}
              />
              <PillSelect
                value={zStep}
                onChange={setZStep}
                options={[
                  { value: "40", label: "40px Step" },
                  { value: "55", label: "55px Step" },
                  { value: "70", label: "70px Step" },
                ]}
              />
            </>
          ),
          renderStage: () => (
            <SpatialDepthStackGridStage
              headline={spatialHeadline}
              extrusionDepth={Number(extrusionDepth) as 4 | 6 | 9}
              zStep={Number(zStep)}
            />
          ),
          tsxCode: () => `// Selected: Headline "${spatialHeadline}" · ${extrusionDepth} Extrusion Layers · ${zStep}px Card Z-Step
import { SpatialDepthStackGridStage } from "sero-ui/motion";

export function SpatialDepthStackGridStageDemo() {
  return (
    <SpatialDepthStackGridStage
      headline="${spatialHeadline}"
      extrusionDepth={${extrusionDepth}}
      zStep={${zStep}}
    />
  );
}`,
          mdCode: () => `# SpatialDepthStackGridStage — Sero UI Motion Skill

## Selected Configuration
- **3D Extruded Headline:** \`headline="${spatialHeadline}"\`
- **Z-Extrusion Slice Count:** \`extrusionDepth={${extrusionDepth}}\`
- **Card Queue Z-Axis Spacing:** \`zStep={${zStep}}\` (${zStep}px per card)

## Usage
\`\`\`tsx
<SpatialDepthStackGridStage headline="${spatialHeadline}" extrusionDepth={${extrusionDepth}} zStep={${zStep}} />
\`\`\``,
        },
      ],
    },

    /* ====================================================================== */
    /* G. NUMBER & DATA                                                       */
    /* ====================================================================== */
    "number-data": {
      slug: "number-data",
      eyebrow: "Live Telemetry",
      title: "Number & Data",
      description:
        "Live interactive telemetry dashboards: mechanical place-value rolling odometers, 3D split-flap counters, morphing Line / Bar / Scatter chart studios, concentric radial gauges, 12-spoke polar rose visualizations, and regional particle flow pipelines.",
      highlights: ["Mechanical Digit Odometer", "3D Split-Flap Cards", "Morphing Multi-View Charts"],
      propsList: [
        { name: "currencyPrefix", type: '"රු." | "ரூ." | "LKR " | "$"', defaultVal: '"රු."', description: "Currency symbol prefix for RollingFlipStatsWall." },
        { name: "view / dataset", type: '"line" | "bars" | "scatter" / "fintech" | "agents"', defaultVal: '"line" / "fintech"', description: "Controlled representation & dataset for MorphingDataChartStudio." },
        { name: "spokeCount / flowSpeed", type: "8 | 12 | 16 / number", defaultVal: "12 / 1", description: "Polar radar spokes and particle throughput speed." },
      ],
      stages: [
        {
          id: "rolling-flip-stats",
          badge: "Odometer · 3D Flip · Live Stream",
          title: "Rolling Digit Odometer, 3D Split-Flap & Live Statistics Wall",
          subtitle:
            "Individual 0–9 digit columns roll mechanically per place value alongside 3D split-flap session counters and live settlement telemetry.",
          interactionHint: "Watch live stream or click 'Inject LKR Spike'",
          minHeightClass: "min-h-[450px]",
          fileName: "RollingFlipStatsWallDemo.tsx",
          controls: () => (
            <>
              <PillSelect
                value={currencyPrefix}
                onChange={setCurrencyPrefix}
                options={[
                  { value: "රු.", label: "රු. (SI)" },
                  { value: "ரூ.", label: "ரூ. (TA)" },
                  { value: "LKR ", label: "LKR (EN)" },
                  { value: "$", label: "$ (USD)" },
                ]}
              />
              <PillSelect
                value={streamRate}
                onChange={setStreamRate}
                options={[
                  { value: "2600", label: "Calm 2.6s" },
                  { value: "1850", label: "Live 1.8s" },
                  { value: "950", label: "High-Freq 0.9s" },
                ]}
              />
            </>
          ),
          renderStage: ({ playing }) => (
            <RollingFlipStatsWall
              currencyPrefix={currencyPrefix}
              streamIntervalMs={Number(streamRate)}
              playing={playing}
            />
          ),
          tsxCode: ({ playing }) => `// Selected: Currency "${currencyPrefix}" · Stream Interval ${streamRate}ms
import { RollingFlipStatsWall } from "sero-ui/motion";

export function RollingFlipStatsWallDemo() {
  return (
    <RollingFlipStatsWall
      currencyPrefix="${currencyPrefix}"
      streamIntervalMs={${streamRate}}
      playing={${playing}}
    />
  );
}`,
          mdCode: ({ playing }) => `# RollingFlipStatsWall — Sero UI Motion Skill

## Selected Configuration
- **Currency Prefix:** \`currencyPrefix="${currencyPrefix}"\`
- **Telemetry Update Interval:** \`streamIntervalMs={${streamRate}}\` (${streamRate}ms)
- **Live Simulation:** \`playing={${playing}}\`

## Usage
\`\`\`tsx
<RollingFlipStatsWall currencyPrefix="${currencyPrefix}" streamIntervalMs={${streamRate}} playing={${playing}} />
\`\`\``,
        },
        {
          id: "morphing-charts",
          badge: "Flowing Line · Bars · Scatter Morph",
          title: "Morphing Multi-View Data Chart Studio",
          subtitle:
            "Transform live datasets smoothly between progressive self-drawing line/area graphs, spring-expanding bar charts, and pulse scatter matrices.",
          interactionHint: "Switch Flowing Line / Expanding Bars / Pulse Matrix · Scrub chart",
          minHeightClass: "min-h-[450px]",
          fileName: "MorphingDataChartStudioDemo.tsx",
          controls: () => (
            <>
              <PillSelect
                value={chartView}
                onChange={setChartView}
                options={[
                  { value: "line", label: "Flowing Line" },
                  { value: "bars", label: "Expanding Bars" },
                  { value: "scatter", label: "Pulse Matrix" },
                ]}
              />
              <PillSelect
                value={chartDataset}
                onChange={setChartDataset}
                options={[
                  { value: "fintech", label: "LKR Volume" },
                  { value: "agents", label: "AI Runs" },
                ]}
              />
            </>
          ),
          renderStage: ({ playing }) => (
            <MorphingDataChartStudio
              view={chartView}
              onViewChange={setChartView}
              dataset={chartDataset}
              onDatasetChange={setChartDataset}
              playing={playing}
            />
          ),
          tsxCode: ({ playing }) => `// Selected: Chart View "${chartView}" · Dataset "${chartDataset}"
import { MorphingDataChartStudio } from "sero-ui/motion";

export function MorphingDataChartStudioDemo() {
  return (
    <MorphingDataChartStudio
      view="${chartView}"
      dataset="${chartDataset}"
      playing={${playing}}
    />
  );
}`,
          mdCode: ({ playing }) => `# MorphingDataChartStudio — Sero UI Motion Skill

## Selected Configuration
- **Visual Chart Representation:** \`view="${chartView}"\`
- **Telemetry Dataset:** \`dataset="${chartDataset}"\`
- **Live Data Breathing:** \`playing={${playing}}\`

## Usage
\`\`\`tsx
<MorphingDataChartStudio view="${chartView}" dataset="${chartDataset}" playing={${playing}} />
\`\`\``,
        },
        {
          id: "radial-particle-telemetry",
          badge: "Circular · Radial Polar · Particle Flow",
          title: "Concentric Circular Gauges, Polar Rose & Particle Pipeline",
          subtitle:
            "Nested radial progress arcs and a multi-spoke polar chart breathe alongside a real-time regional particle ingest pipeline.",
          interactionHint: "Adjust polar spokes & particle flow speed",
          minHeightClass: "min-h-[450px]",
          fileName: "CircularRadialParticleTelemetryDemo.tsx",
          controls: () => (
            <>
              <PillSelect
                value={spokeCount}
                onChange={setSpokeCount}
                options={[
                  { value: "8", label: "8 Spokes" },
                  { value: "12", label: "12 Spokes" },
                  { value: "16", label: "16 Spokes" },
                ]}
              />
              <PillSelect
                value={flowSpeed}
                onChange={setFlowSpeed}
                options={[
                  { value: "0.7", label: "0.7× Flow" },
                  { value: "1", label: "1× Flow" },
                  { value: "1.7", label: "1.7× Surge" },
                ]}
              />
            </>
          ),
          renderStage: ({ playing }) => (
            <CircularRadialParticleTelemetry
              spokeCount={Number(spokeCount) as 8 | 12 | 16}
              flowSpeed={Number(flowSpeed)}
              playing={playing}
            />
          ),
          tsxCode: ({ playing }) => `// Selected: ${spokeCount} Polar Spokes · Particle Flow Speed ${flowSpeed}x
import { CircularRadialParticleTelemetry } from "sero-ui/motion";

export function CircularRadialParticleTelemetryDemo() {
  return (
    <CircularRadialParticleTelemetry
      spokeCount={${spokeCount}}
      flowSpeed={${flowSpeed}}
      playing={${playing}}
    />
  );
}`,
          mdCode: ({ playing }) => `# CircularRadialParticleTelemetry — Sero UI Motion Skill

## Selected Configuration
- **Polar Rose Spoke Count:** \`spokeCount={${spokeCount}}\`
- **Particle Ingest Speed:** \`flowSpeed={${flowSpeed}}\`
- **Continuous Telemetry:** \`playing={${playing}}\`

## Usage
\`\`\`tsx
<CircularRadialParticleTelemetry spokeCount={${spokeCount}} flowSpeed={${flowSpeed}} playing={${playing}} />
\`\`\``,
        },
      ],
    },

    /* ====================================================================== */
    /* H. MEDIA & LOADING                                                     */
    /* ====================================================================== */
    "media-loading": {
      slug: "media-loading",
      eyebrow: "Cinema & Preloaders",
      title: "Media & Loading",
      description:
        "Agency-grade media choreography and expressive loaders: 6-slat venetian shutter reveals, liquid mask apertures, SVG turbulence image displacement, 3D depth galleries, split-curtain 0–100% page preloaders, a 5-station loader observatory, and synchronized diagonal skeleton hydration.",
      highlights: ["Shutter, Liquid & Turbulence Media", "Split-Curtain Page Preloader", "5 Expressive Loaders"],
      propsList: [
        { name: "effect", type: '"shutter" | "liquid" | "displacement" | "depth3d"', defaultVal: '"shutter"', description: "Selects the media transition choreography." },
        { name: "splitAxis", type: '"vertical" | "horizontal"', defaultVal: '"vertical"', description: "Curtain parting axis for CinematicPagePreloaderStage." },
        { name: "focusSystem", type: '"all" | "orbital" | "morphing" | "liquid" | "particles" | "waveform"', defaultVal: '"all"', description: "Isolates one expressive loader or displays all five." },
        { name: "stateMode / shimmerAngle", type: '"auto" | "skeleton" | "hydrated" / 105 | 90', defaultVal: '"auto" / 105', description: "Skeleton hydration mode and light-wave sweep angle." },
      ],
      stages: [
        {
          id: "cinematic-media-studio",
          badge: "Shutter · Liquid · Displacement · 3D",
          title: "Cinematic Image Reveal & Liquid Displacement Studio",
          subtitle:
            "Large-format photography transitions through 6-slat alternating shutters, expanding liquid apertures, fractal turbulence warps, and 3D depth perspective.",
          interactionHint: "Click main frame or filmstrip · Switch transition engines",
          minHeightClass: "min-h-[460px]",
          fileName: "CinematicImageTransitionStudioDemo.tsx",
          controls: () => (
            <PillSelect
              value={mediaEffect}
              onChange={setMediaEffect}
              options={[
                { value: "shutter", label: "6-Slat Shutter" },
                { value: "liquid", label: "Liquid Aperture" },
                { value: "displacement", label: "Wave Displacement" },
                { value: "depth3d", label: "3D Depth Gallery" },
              ]}
            />
          ),
          renderStage: ({ playing }) => (
            <CinematicImageTransitionStudio
              effect={mediaEffect}
              playing={playing}
            />
          ),
          tsxCode: ({ playing }) => `// Selected Media Transition Engine: "${mediaEffect}"
import { CinematicImageTransitionStudio } from "sero-ui/motion";

export function CinematicImageTransitionStudioDemo() {
  return (
    <CinematicImageTransitionStudio
      effect="${mediaEffect}"
      playing={${playing}}
    />
  );
}`,
          mdCode: ({ playing }) => `# CinematicImageTransitionStudio — Sero UI Motion Skill

## Selected Configuration
- **Media Transition Engine:** \`effect="${mediaEffect}"\`
- **Auto-Advance Slideshow:** \`playing={${playing}}\`

## Usage
\`\`\`tsx
<CinematicImageTransitionStudio effect="${mediaEffect}" playing={${playing}} />
\`\`\``,
        },
        {
          id: "cinematic-page-preloader",
          badge: "000–100% · Split Curtain Reveal",
          title: "Cinematic Full-Stage Page Loader Sequence",
          subtitle:
            "High-impact agency preloader drives a giant tabular percentage counter and tension bar to 100% before parting curtains to unveil the interface.",
          interactionHint: "Switch Top/Bottom vs Left/Right curtains · Replay",
          minHeightClass: "min-h-[430px]",
          fileName: "CinematicPagePreloaderStageDemo.tsx",
          controls: () => (
            <PillSelect
              value={preloaderAxis}
              onChange={setPreloaderAxis}
              options={[
                { value: "vertical", label: "Top / Bottom Split" },
                { value: "horizontal", label: "Left / Right Split" },
              ]}
            />
          ),
          renderStage: ({ playing, replayKey }) => (
            <CinematicPagePreloaderStage
              splitAxis={preloaderAxis}
              playing={playing}
              replayKey={replayKey}
            />
          ),
          tsxCode: ({ playing }) => `// Selected Preloader Split Axis: "${preloaderAxis}"
import { CinematicPagePreloaderStage } from "sero-ui/motion";

export function CinematicPagePreloaderStageDemo() {
  return (
    <CinematicPagePreloaderStage
      splitAxis="${preloaderAxis}"
      playing={${playing}}
    />
  );
}`,
          mdCode: ({ playing }) => `# CinematicPagePreloaderStage — Sero UI Motion Skill

## Selected Configuration
- **Split-Curtain Reveal Axis:** \`splitAxis="${preloaderAxis}"\`
- **Continuous Loop Demo:** \`playing={${playing}}\`

## Usage
\`\`\`tsx
<CinematicPagePreloaderStage splitAxis="${preloaderAxis}" playing={${playing}} />
\`\`\``,
        },
        {
          id: "expressive-loaders",
          badge: "Orbital · Morph · Liquid · Swarm · Wave",
          title: "Expressive Loader Observatory (5 Motion Systems)",
          subtitle:
            "Five distinct motion-designed loaders replacing generic spinners: planetary orbits, spring polygon morphing, sloshing liquid vessels, particle swarm regrouping, and harmonic waveforms.",
          interactionHint: "Show all 5 systems or isolate a specific loader",
          minHeightClass: "min-h-[450px]",
          fileName: "ExpressiveLoadersObservatoryDemo.tsx",
          controls: () => (
            <PillSelect
              value={loaderFocus}
              onChange={setLoaderFocus}
              options={[
                { value: "all", label: "All 5 Systems" },
                { value: "orbital", label: "Orbital" },
                { value: "morphing", label: "Polygon Morph" },
                { value: "liquid", label: "Liquid Fill" },
                { value: "particles", label: "Particle Swarm" },
                { value: "waveform", label: "Waveform" },
              ]}
            />
          ),
          renderStage: ({ playing }) => (
            <ExpressiveLoadersObservatory
              focusSystem={loaderFocus}
              playing={playing}
            />
          ),
          tsxCode: ({ playing }) => `// Selected Loader System: "${loaderFocus}"
import { ExpressiveLoadersObservatory } from "sero-ui/motion";

export function ExpressiveLoadersObservatoryDemo() {
  return (
    <ExpressiveLoadersObservatory
      focusSystem="${loaderFocus}"
      playing={${playing}}
    />
  );
}`,
          mdCode: ({ playing }) => `# ExpressiveLoadersObservatory — Sero UI Motion Skill

## Selected Configuration
- **Focused Loader System:** \`focusSystem="${loaderFocus}"\`
- **Continuous Playback:** \`playing={${playing}}\`

## Usage
\`\`\`tsx
<ExpressiveLoadersObservatory focusSystem="${loaderFocus}" playing={${playing}} />
\`\`\``,
        },
        {
          id: "advanced-skeleton-shimmer",
          badge: "Directional Shimmer · UI Hydration",
          title: "Directional Skeleton Shimmer & Choreographed Hydration",
          subtitle:
            "A single synchronized light wave sweeps across multi-card skeleton placeholders before smoothly hydrating into live LKR commerce metrics.",
          interactionHint: "Switch Auto / Skeleton / Hydrated & Shimmer Angle",
          minHeightClass: "min-h-[420px]",
          fileName: "AdvancedSkeletonHydrationStageDemo.tsx",
          controls: () => (
            <>
              <PillSelect
                value={skeletonState}
                onChange={setSkeletonState}
                options={[
                  { value: "auto", label: "Auto Cycle" },
                  { value: "skeleton", label: "Skeleton Only" },
                  { value: "hydrated", label: "Hydrated UI" },
                ]}
              />
              <PillSelect
                value={shimmerAngle}
                onChange={setShimmerAngle}
                options={[
                  { value: "105", label: "105° Diagonal" },
                  { value: "90", label: "90° Horizontal" },
                ]}
              />
            </>
          ),
          renderStage: ({ playing }) => (
            <AdvancedSkeletonHydrationStage
              stateMode={skeletonState}
              onStateModeChange={setSkeletonState}
              shimmerAngle={Number(shimmerAngle) as 105 | 90}
              playing={playing}
            />
          ),
          tsxCode: ({ playing }) => `// Selected: State "${skeletonState}" · Shimmer Angle ${shimmerAngle}deg
import { AdvancedSkeletonHydrationStage } from "sero-ui/motion";

export function AdvancedSkeletonHydrationStageDemo() {
  return (
    <AdvancedSkeletonHydrationStage
      stateMode="${skeletonState}"
      shimmerAngle={${shimmerAngle}}
      playing={${playing}}
    />
  );
}`,
          mdCode: ({ playing }) => `# AdvancedSkeletonHydrationStage — Sero UI Motion Skill

## Selected Configuration
- **Hydration State Mode:** \`stateMode="${skeletonState}"\`
- **Specular Shimmer Angle:** \`shimmerAngle={${shimmerAngle}}\` (${shimmerAngle}°)
- **Continuous Sweep:** \`playing={${playing}}\`

## Usage
\`\`\`tsx
<AdvancedSkeletonHydrationStage stateMode="${skeletonState}" shimmerAngle={${shimmerAngle}} playing={${playing}} />
\`\`\``,
        },
      ],
    },
  };

  const config = catalog[slug];
  if (!config) return null;
  return <AnimationCategoryPage config={config} />;
}

export function AnimationsDocPageClient({ slug }: { slug: string }) {
  return <AnimationsPlaygroundInner slug={slug} />;
}
