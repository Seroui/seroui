# What Makes a Great, Star-Worthy UI/UX Component Library
### Engineering & Design Research for **Sero UI (Vertexcore AI)** — Sri Lanka–First (Sinhala, Tamil & English) Modern Neo-Brutalism

> [!IMPORTANT]
> The open-source UI libraries that earn 10k–100k+ GitHub stars today (**shadcn/ui**, **Radix UI**, **Base UI**, **React Aria**, **Magic UI**, **Motion Primitives**, **neobrutalism.dev**) don't win because they have the most components. They win because they combine **bulletproof accessibility**, **obsessive visual & geometric craft**, **tasteful physics-driven motion**, **zero-friction developer/AI experience**, and **an unmistakable niche**.

---

## 1. The Architecture of a Modern Star-Worthy UI Library

In 2025–2026, developers reject heavy, rigid "black-box" UI monoliths that fight Tailwind CSS or lock styling behind internal overrides. The most admired libraries separate concerns into four disciplined layers:

```mermaid
flowchart TD
    A["Layer 1: Headless Behavior & A11y Primitives\n(Base UI / Radix / React Aria — keyboard, ARIA, focus trapping)"] --> B["Layer 2: Perceptual Tokens & Exact Geometry\n(OKLCH + APCA colors, 4px/8px grid, concentric radii, Indic vertical metrics)"]
    B --> C["Layer 3: Signature Aesthetic & Micro-Motion\n(Lanka Brutal + Clean themes, tactile spring physics, grapheme-safe reveals)"]
    C --> D["Layer 4: Distribution, Blocks & AI-Native DX\n(CLI / shadcn-style Registry, Sri Lankan Templates, SKILL.md, llms.txt, MCP)"]
```

### Why Developers Star (and Actually Use) a Library

| Star Driver | What Top Libraries Do | How Sero UI Can Win |
| :--- | :--- | :--- |
| **Clear Positioning / Niche** | *Magic UI* owns flashy landing blocks; *neobrutalism.dev* owns raw brutalism; *Base UI* owns unstyled reliability. | Own **"Sri Lanka & South Asian–first modern UI"** (Sinhala + Tamil + English typography & local inputs) + **"Refined Neo-Brutalism with a Clean escape hatch"**. Nobody owns this at production quality. |
| **Zero-Friction Ownership & DX** | CLI adds clean TypeScript + Tailwind v4 code (`npx ... add button`) or lightweight tree-shakeable packages with zero CSS specificity wars. | Support both `@sero-ui/react` **and** a JSON registry (`npx sero-ui add ...`) so teams can either install or eject/customize freely. |
| **AI-Agent Native Distribution** | Official `llms.txt`, `SKILL.md`, and **MCP server** so Claude Code, Cursor, and Windsurf generate bug-free UI on the first try. | Double down on `npx sero-ui init` + MCP registry + strict rules preventing AI agents from breaking Sinhala/Tamil conjuncts. |
| **Blocks & Templates (Not Just Atoms)** | Developers star repos that let them ship a full feature in 2 minutes (Auth, Pricing, Checkout, Dashboards). | Ship complete **Sri Lankan production blocks**: Tri-lingual Navbar (`සිං / த / EN`), LKR Pricing & Checkout, NIC + `+94` + District forms, Sinhala/Tamil Hero sections. |
| **Interactive Docs as the Product** | Live playgrounds, instant copy, zero dead links, instant visual proof within 3 seconds of landing on the page. | Live toggles on every page for **Script (`EN / සිං / த`)**, **Theme (`Bold / Clean / Dark`)**, and **Motion (`On / Off`)**. |

---

## 2. Color Theory & Perceptual Theming

Amateur UI libraries pick hex codes that "look nice on a MacBook screen." World-class design systems engineer color mathematically using **perceptual color spaces** and **polarity-aware contrast**.

### 2.1 Move From Hex/HSL to OKLCH

In legacy HSL, pure yellow (`hsl(60, 100%, 50%)`) appears drastically brighter than pure blue (`hsl(240, 100%, 50%)`) despite having the exact same `50%` lightness.

**OKLCH** (`oklch(L C H)` — Lightness, Chroma, Hue) models human vision:
- **Predictable contrast across hues:** Any two accent colors with the same `L` (Lightness) have virtually identical perceived brightness. Swapping a brand hue from Saffron (`H ≈ 80`) to Teal (`H ≈ 190`) or Crimson (`H ≈ 25`) does not break button legibility.
- **Wide-gamut P3 vibrancy:** Tailwind CSS v4 natively uses OKLCH, letting modern screens display richer saffron, lime, and coral tones while gracefully clamping on older sRGB displays.
- **Systematic hover/active states:** Instead of guessing hover hexes, compute states predictably (e.g., shift `L` by `-0.05` on hover, `-0.09` on active).

### 2.2 The 2-Tier Token Architecture & 60-30-10 Rule

Great libraries separate **Primitive scales** (12 perceptual steps per hue, inspired by *Radix Colors* and *Evil Martians Harmony*) from **Semantic tokens**:

```css
/* Tier 1: Primitives (OKLCH ramps, 1 = canvas, 9 = accent fill, 12 = high-contrast ink) */
--saffron-9: oklch(0.81 0.17 82);
--teal-9:    oklch(0.62 0.12 192);
--teal-10:   oklch(0.53 0.12 192); /* Safe for white text (≥ 4.5:1) */

/* Tier 2: Semantic roles (what components actually consume) */
--bg-canvas:     var(--paper);
--bg-surface:    #ffffff;
--fg-primary:    var(--ink);
--fg-muted:      var(--muted);
--border-strong: var(--ink);
--accent-primary: var(--saffron-9);
--accent-primary-fg: var(--ink);
```

**Neo-Brutalism's 60-30-10 Discipline:**
- **60% Calm Ground** — Warm editorial paper (`#fff8e7`) and clean white (`#ffffff`) cards. Warm off-white eliminates the harsh ocular glare ("halation") of pure `#000` on `#fff`.
- **30% Structural Ink & Neutrals** — Deep near-black (`#0a0a0a`) for typography, borders, and crisp shadows, paired with warm muted neutrals (`#5b5445`).
- **10% High-Chroma Signal Accents** — Saffron, teal, lime, rose reserved for primary actions, status signals, and focal highlights. If every card is neon, nothing has hierarchy.

### 2.3 APCA vs. WCAG 2.2 Contrast (Why Polarity Matters)

Traditional WCAG 2.x luminance math treats light-on-dark and dark-on-light symmetrically, which fails human perception (especially on bright yellows, cyans, and oranges). **APCA** (Accessible Perceptual Contrast Algorithm, candidate for WCAG 3) accounts for:
1. **Polarity:** Dark text on bright fills is far easier to read than white text on the exact same fill.
2. **Spatial frequency (Font Size & Weight):** Thin `12px` text needs dramatically higher contrast (`Lc ≥ 75–90`) than bold `24px` headings (`Lc ≥ 45–60`).

> [!TIP]
> **Rule of thumb for Neo-Brutalist fills:** On saturated mid-to-high-lightness fills (Saffron, Lime, Sky, Rose, Amber, Emerald), **always default foreground text to `#0a0a0a` ink**, never `#ffffff`. Reserve white text strictly for dark fills (`L ≤ 0.52` in OKLCH, such as `#0a0a0a` ink, deep indigo, or darkened teal).

### 2.4 Live WCAG Contrast Audit of Sero UI's Current Palette

We computed the exact WCAG 2.2 luminance contrast ratios for the tokens currently defined in [app/globals.css](app/globals.css) and used in [app/_components/docs/theme-preview.tsx](app/_components/docs/theme-preview.tsx) / [app/_components/docs/button-showcase.tsx](app/_components/docs/button-showcase.tsx):

| Foreground → Background | Hex Pair | Contrast Ratio | WCAG 2.2 Verdict | Action / Note |
| :--- | :--- | :---: | :--- | :--- |
| `ink` on `paper` | `#0a0a0a` on `#fff8e7` | **18.70:1** | **AAA** | Ideal high-contrast ground without pure-white glare. |
| `muted` on `paper` | `#5b5445` on `#fff8e7` | **7.09:1** | **AAA** | Excellent warm neutral—keeps secondary copy ultra-readable. |
| `ink` on `saffron` | `#0a0a0a` on `#ffb703` | **11.34:1** | **AAA** | Signature CTA pairing. Never swap to white (`1.75:1` FAIL). |
| `ink` on `lime` | `#0a0a0a` on `#c9f24a` | **15.35:1** | **AAA** | Great highlight badge pairing. |
| `ink` on `sky-400` / `rose-300` / `violet-400` | `#0a0a0a` on fills | **7.27–10.47:1** | **AAA** | All current `button-showcase` fills pass AAA with ink text. |
| `ink` on `pink` | `#0a0a0a` on `#ff5e5b` | **6.60:1** | **AA** | Safe for body/button text with ink foreground. |
| `ink` on `teal` | `#0a0a0a` on `#04a3a0` | **6.37:1** | **AA** | Safe with dark ink text. |
| `white` on `teal` *(used in Clean `ThemePreview`)* | `#ffffff` on `#04a3a0` | **3.11:1** | **FAIL (AA normal text)** | Fails `4.5:1` for `14px` button text. Darken Clean teal to `#037e7b` (`4.95:1` AA) or use `ink` text. |
| `teal` on `paper` | `#04a3a0` on `#fff8e7` | **2.94:1** | **FAIL (even UI 3:1)** | Do not use `--color-teal` directly for text, icons, or borders on `paper`—use a darker `--color-teal-ink` token. |
| `pink` on `paper` | `#ff5e5b` on `#fff8e7` | **2.83:1** | **FAIL (even UI 3:1)** | Same: needs a deeper coral/crimson token for text/errors on `paper`. |

### 2.5 Solving Neo-Brutalism's Dark Mode Paradox

Standard dark mode destroys Neo-Brutalism because pitch-black borders (`#000`) and hard black shadows vanish against `#121212`, while inverting them to stark `#fff` turns the brand into generic neon cyberpunk.

**How elite Neo-Brutalist systems solve Dark Mode:**
1. **Curated dark ground, not pure black:** Use a warm charcoal or deep slate-ink (`#141311` or `#18171c`) so surfaces can still step up (`#1f1e1b` cards) and retain dark shadow contrast, OR shift shadows to muted solid tone (`#000000` shadows remain subtly visible against `#22201d` cards with a crisp `#e8dec8` warm-paper border!).
2. **Desaturate & lower chroma slightly in dark mode:** Neon accents vibrate on OLED dark screens; reduce OKLCH Chroma (`C`) by ~15–20% in dark mode.
3. **Never invert automatically:** Treat `bold-dark` and `clean-dark` as intentionally designed token maps.

---

## 3. Exact Geometry & Optical Craft

What makes components from Linear, Vercel, Radix, or Stripe *feel* unmistakably expensive—even when minimalist—is **geometric consistency** paired with **optical correction**.

### 3.1 The 4px / 8px Spatial Rhythm

Lock every spacing, height, gap, and offset to a disciplined `4px` base grid (`4, 8, 12, 16, 20, 24, 32, 40, 48, 64px`), reserving `2px` exclusively for hairline/micro adjustments (e.g., border widths, icon optical nudges):
- **Control height ladder:** `sm = 32px`, `md = 40px`, `lg = 48px` (all `≥ 24px` WCAG AA target; `md/lg` comfortable for touch).
- **Icon-to-text gap:** `6px` (`gap-1.5`) for `sm`, `8px` (`gap-2`) for `md/lg`.
- **Padding ratio:** Horizontal padding should be roughly **$1.75\times$ to $2\times$** vertical padding on pill/rectangular buttons (`px-4 py-2`, `px-5 py-2.5`) so text feels balanced rather than cramped horizontally.

### 3.2 Concentric Border Radius Formula

In your **Clean** theme—and if you use subtle rounding (`rounded-md` / `rounded-xl`) in a modernized Neo-Brutalist spin—nested elements must **never** share the exact same radius. Equal radii pinch awkwardly at the corners.

Always enforce concentricity:

$$R_{\text{outer}} = R_{\text{inner}} + P_{\text{padding}}$$

- Example: If a Card has `padding: 16px` (`p-4`) and an inner button/callout has `border-radius: 8px` (`rounded-lg`), the outer Card should have `border-radius: 24px` (`rounded-3xl`)—or for compact `8px` padding (`p-2`) around a `6px` inner tab pill, the outer track gets `14px`.
- In CSS, you can even bind this via tokens (`--radius-outer: calc(var(--radius-inner) + var(--space-pad))`).

### 3.3 Neo-Brutalist Border & Shadow Geometry

To avoid the "messy boxes everywhere" trap that hurts many Neo-Brutalist libraries:
1. **Strict Border Weight Hierarchy:**
   - `border-2` (`2px`): All interactive controls (buttons, inputs, tabs, badges, standard cards).
   - `border-[3px]` or `border-4`: Hero showcases, modals, drawers, sidebar dividers only.
   - `border` (`1px`) or `border-ink/15`: Internal table rows, dashed dividers, subtle separators inside cards.
2. **Shadow-to-Press Equivalence:**
   - If a resting button has `shadow-[4px_4px_0_0_#0a0a0a]`, its `:active` depression should translate by the **exact same vector** (`translate-x-[4px] translate-y-[4px] shadow-none`) so the element physically seats onto its shadow footprint like a mechanical keycap!
   - If hover lifts it by `(-2px, -2px)`, increase the shadow by the exact same `(+2px, +2px)` (`shadow-[6px_6px_0_0_#0a0a0a]`) so the shadow edge stays anchored in space while the button rises toward the user.
3. **Reserve Shadow Clearance:** Hard shadows sit outside the CSS box model. Inside `overflow-hidden` wrappers (carousels, accordions, tabs), always add trailing padding equal to the shadow offset (`pb-1.5 pr-1.5`) so shadows never slice off.

### 3.4 Optical vs. Mathematical Alignment

Computers center bounding boxes; human eyes center **visual mass**:
- **Asymmetric icons:** A right-pointing play triangle (`▶`) centered mathematically looks shifted left; nudge it `+1px` to `+2px` right.
- **Icon + text buttons:** Reduce padding slightly (`2–4px`) on the side holding an icon compared to the text-only side so visual weight stays balanced.
- **Dynamic numbers:** Always apply `font-variant-numeric: tabular-nums` (`tabular-nums` in Tailwind) on prices (`රු. 1,500.00`), counters, timers, and pagination so digits never jitter horizontally while animating.

### 3.5 Exact Geometry for Sinhala & Tamil Typography (Sero UI's Core Differentiator)

Sinhala and Tamil are **abugidas** (alphasyllabaries) with deep descenders, tall upper vowel signs (*ispilla*, *kombu*, *pulli*, *pāpilla*), and multi-codepoint conjuncts (`ක්‍ර`, `ශ්‍රී`, `ඳ`, `கூ`, `க்ஷ`, `ஸ்ரீ`). Standard Latin UI geometry silently breaks them.

| Geometric Property | Standard Latin Rule | **Mandatory Sinhala (`si`) & Tamil (`ta`) Rule** |
| :--- | :--- | :--- |
| **Line Height (`leading`)** | `1.35–1.5` | **`1.65–1.85` for body**, **`≥ 1.35` for headings**. Tight `leading-none` / `leading-tight` collides upper & lower vowel diacritics between lines. |
| **Container Heights** | Fixed `h-9` / `h-10` + `overflow-hidden` | **Never fix height + `overflow-hidden` on text.** Use `min-h-10 h-fit py-2` so tall diacritics (`ශ්‍රී`, `கூ`, `ඳ`) never clip. |
| **Case & Letter Spacing** | `uppercase tracking-widest` | **Never apply `uppercase` or custom `letter-spacing` to Sinhala/Tamil.** Both are unicameral (no uppercase), and positive/negative tracking can split connected OpenType ligatures & vowel signs. Scope `uppercase tracking-widest` strictly to Latin/mono micro-labels. |
| **Minimum Font Size** | `11px–12px` badges/captions | **Minimum `14px` (`0.875rem`) for UI labels, `16px` for reading copy.** Complex inner counters and loops plug up below `13px`. |
| **String Splitting / Truncation** | `.split("")`, `.slice(0, n)` | **Always use `Intl.Segmenter(locale, { granularity: "grapheme" })`** + Sinhala ZWJ (`\u200D`) cluster merging so conjuncts never shatter mid-animation or mid-ellipsis. |
| **Language Attribute & Fonts** | `lang="en"`, Latin font | Set explicit `lang="si"` / `lang="ta"` attributes and load real script fonts: **Noto Sans Sinhala / Noto Serif Sinhala / Gemunu Libre** + **Noto Sans Tamil / Noto Serif Tamil / Baloo Thambi 2** (with matching fallback metrics via CSS `size-adjust` so switching languages doesn't cause jarring layout shifts!). |

---

## 4. WCAG 2.2 Compliance & Headless Accessibility

Accessibility is the single biggest differentiator between a "cool Dribbble/Twitter demo" and a component library that companies actually adopt in production (and star/sponsor on GitHub).

### 4.1 WCAG 2.2 Engineering Matrix for Component Libraries

| Success Criterion | Level | Exact Requirement | Component Library Implementation |
| :--- | :---: | :--- | :--- |
| **1.4.3 Contrast (Minimum)** | AA | `≥ 4.5:1` normal text; `≥ 3:1` large text (`≥ 24px` or `≥ 18.66px` bold). | Enforce via semantic foreground/background token pairs; test in CI. |
| **1.4.11 Non-Text Contrast** | AA | `≥ 3:1` for interactive UI boundaries (input borders, checkbox outlines, switch tracks, meaningful icons). | Never use faint borders like `border-ink/15` on resting inputs; use `border-ink` (`≥ 18:1`) or `≥ 3:1` neutral in Clean mode. |
| **2.5.8 Target Size (Minimum)** | AA | Interactive hit targets `≥ 24 × 24 CSS px` (or 24px spacing circle). Aim for **`44 × 44px`** (AAA) on mobile/touch. | Even for compact `20px` visual icons (close buttons, tags), expand the clickable hit area with padding or an invisible `::after` hit-target pseudo-element. |
| **2.4.13 Focus Appearance** | AAA *(Target)* | Focus indicator area `≥ 2px` perimeter thick AND `≥ 3:1` contrast change vs. unfocused state. | **Critical Neo-Brutalism fix:** Because controls already have a `2px` black border, a default black/blue ring disappears! Use a **dual-ring focus indicator**: `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink` paired with a contrasting `ring-2 ring-paper` or high-contrast accent outline—and **never disable focus rings when `motion={false}`** (currently a bug in [app/_components/docs/button-showcase.tsx](app/_components/docs/button-showcase.tsx#L86-L88)!). |
| **2.4.11 Focus Not Obscured** | AA | Focused elements must never be fully covered by sticky navbars, floating docks, or banners. | Set `scroll-padding-top` matching sticky header height; manage z-index layers cleanly. |
| **2.3.3 Motion & `forced-colors`** | AAA / Best Practice | Respect `prefers-reduced-motion: reduce` and Windows High Contrast (`forced-colors: active`). | Wrap Motion components in `<MotionConfig reducedMotion="user">`. Remember `box-shadow` is stripped in `forced-colors` mode—keep `border` for structural clarity. |

### 4.2 Don't Hand-Roll Complex ARIA Logic

Building a truly compliant `DropdownMenu`, `Dialog`, `Tabs`, `Combobox`, `Tooltip`, or `Toast` from scratch requires handling:
- Focus trapping & restoring focus to the exact trigger on close
- Roving `tabindex` & Home/End/Arrow/Typeahead keyboard navigation
- Portal layering, outside-click dismissal, Escape key stacking (closing a dropdown inside a modal shouldn't close the modal)
- Screen-reader `aria-live` polite/assertive announcements & `aria-controls` / `aria-activedescendant` wiring

> [!TIP]
> **Industry Standard:** Build Sero UI's actual `@sero-ui/react` interactive components on top of **Base UI** (`@base-ui/react`) or **Radix UI** primitives (or **React Aria**). You inherit years of battle-tested WCAG/WAI-ARIA keyboard & screen-reader engineering, leaving 100% of your energy for **theme craft, motion, and Sri Lankan localization**.

---

## 5. Subtle Animations & Micro-Interaction Science

What separates "annoying gimmicky animations" from the subtle polish of Emil Kowalski (*Sonner*, *Vaul*), Rauno Freiberg (*cmdk*, *Radix*), and *Motion Primitives*?

### 5.1 The Five Laws of High-Craft UI Motion

1. **Speed & Duration Budgets (Respect Repeat Use):**
   - **Micro-feedback** (button press, toggle flip, hover lift, copy icon morph): `100ms–180ms`.
   - **Small UI overlays** (dropdowns, popovers, tooltips, tab pills): `150ms–240ms`.
   - **Large surfaces** (modals, drawers, sidebars): `220ms–350ms`.
   - **Editorial/Marketing reveals** (hero text, bento stagger): `400ms–650ms` (once per viewport entry).
   - *Rule:* Anything a user triggers 20 times a day (menus, tabs, buttons) should feel **instant and crisp**, never floaty or slow.

2. **Springs for Physics, `ease-out` for Entrances:**
   - Never use `linear` (robotic) or `ease-in` (feels sluggish on start) for UI entrances.
   - CSS transitions: `cubic-bezier(0.22, 1, 0.36, 1)` (fast start, silky deceleration).
   - Motion springs: Use **snappy, low-overshoot springs** for everyday controls (`stiffness: 420–500, damping: 28–34, mass: 0.8`) and slightly bouncier springs (`stiffness: 350, damping: 18–22`) only for playful signature moments (Dock magnification, Magnetic CTA, FAB expand).

3. **Interruptibility:**
   - If a user hovers, clicks, or toggles rapidly mid-animation, the element must reverse smoothly from its current position and velocity. Spring animations do this automatically; keyframe animations snap awkwardly.

4. **Animate Only GPU-Composited Properties:**
   - Stick strictly to `transform` (`translate`, `scale`, `rotate`), `opacity`, and `clip-path`.
   - Avoid animating `width`, `height`, `padding`, or `margin` directly (triggers layout thrash); use Motion's `layout` / `layoutId` (FLIP technique) or CSS Grid `grid-template-rows: 0fr → 1fr` (already used nicely in [app/_components/sidebar.tsx](app/_components/sidebar.tsx#L176-L180)!).

5. **State Continuity (Morphing Instead of Teleporting):**
   - **Copy Button:** Crossfade + scale morph (`scale: 0.5 → 1, blur(2px) → 0`) between Copy icon and Checkmark.
   - **Tabs / Language Switcher (`සිං / த / EN`):** Shared `layoutId` sliding background pill so the eye tracks state transfer effortlessly.
   - **Loading / Async Button:** Smooth width transition + subtle slide-in spinner rather than abrupt layout jumping.

### 5.2 Sero UI's Signature Motion Identity ("Tactile Print-Press")

Rather than copying Apple's soft blurs or Aceternity's glowing space gradients, give Sero UI a **signature physical metaphor** that fits your Neo-Brutalist spin:
- **Mechanical Press & Stamp:** Crisp zero-blur shadow collapse on press (`translate(x, y)` matching exact shadow offset), slight detent spring on release.
- **Editorial Ink Reveal:** Grapheme-cluster staggered rises for Sinhala & Tamil headlines (keeping conjuncts intact).
- **Theme-Aware Motion Personality:**
  - `data-theme="bold"` → Snappier, slightly punchier spring detent + physical offset translation.
  - `data-theme="clean"` → Critically damped (zero overshoot), subtle `scale(0.98)` press + smooth opacity/elevation shift.

---

## 6. How Vertexcore AI Can Give Neo-Brutalism Its Own Spin (Standing Out from `neobrutalism.dev`)

Most Neo-Brutalist libraries look identical: raw `#ffffff` background, harsh `#000000` everywhere, electric lavender/yellow defaults, zero soft theme option, English-only. Here is how **Sero UI** breaks out of that mold:

1. **"Refined / Editorial Tropical Brutalism" ("Lanka Brutal"):**
   - Warm Ceylon parchment/paper canvas (`#fff8e7`) + rich charcoal ink (`#0a0a0a`) + culturally resonant yet modern accents (Saffron `#ffb703`, Ocean Teal `#037e7b`, Coral `#e84845`, Palm Lime `#c9f24a`).
   - Selective borders and refined whitespace—editorial magazine energy instead of chaotic box clutter.
2. **Dual-Mode Escape Hatch (`data-theme="bold"` ↔ `data-theme="clean"`):**
   - Many teams love Neo-Brutalism for marketing/landing pages but need a calmer UI for dense SaaS dashboards. Offering **one API with two curated themes** removes the biggest objection to adopting a stylized library.
3. **True Tri-Lingual South Asian First-Class Engineering (Sinhala + Tamil + English):**
   - Load and pair **Sinhala + Tamil + Latin** font families with matched vertical metrics & `lang`-scoped line-height guards.
   - Ship practical Sri Lankan business components nobody else has:
     - `IndicTextReveal` (grapheme-safe for both Sinhala & Tamil, not just Sinhala!)
     - `SinglishInput` & `TanglishInput` (real-time phonetic transliteration)
     - `NICInput` (old 9-digit V/X + new 12-digit validation, DOB & gender extraction)
     - `SLPhoneInput` (`+94` / `07X` carrier-aware formatting)
     - `SLDistrictSelect` (all 25 districts / 9 provinces in EN / සිං / த)
     - `LKRDisplay` (`රු.` / `ரூ.` / `LKR` with `tabular-nums` + optional animated counter)
     - `LangSwitcher` (`EN / සිං / த`) with shared `layoutId` pill and automatic `<html lang>` + typography scaling.
4. **AI-Native + Registry-First Open Source Strategy:**
   - Publish a **shadcn-compatible component registry** (`npx sero-ui add ...`) AND an npm package (`@sero-ui/react`).
   - Ship an official **Sero UI MCP Server** alongside `SKILL.md` and `llms.txt` so AI coding agents can search, preview props, and install Sero UI components natively.
   - Add **5–8 production Page Blocks** (Sri Lankan e-commerce checkout, Tri-lingual SaaS header/hero, Pricing in LKR/USD toggle, NIC KYC onboarding form) — blocks drive far more GitHub stars than raw atomic components alone.

---

## 7. Quick-Win Fixes Found in the Current Repo

Based on auditing your current codebase, these concrete upgrades will immediately raise the craft bar:

1. **Fix failing WCAG contrast pairs:**
   - Darken Clean-mode `teal` from `#04a3a0` to **`#037e7b`** (or `#027a78`) so white button text jumps from `3.11:1` (FAIL) to **`≥ 4.95:1` (AA)**.
   - Add dedicated ink-safe semantic tokens (e.g., `--color-teal-text`, `--color-danger-text`) for text/borders on `paper` (`#fff8e7`).
2. **Decouple `focus-visible` from the `motion` prop:**
   - In [app/_components/docs/button-showcase.tsx](app/_components/docs/button-showcase.tsx#L86-L88), `focus-visible:outline-2 ...` is inside the `motion ? ... : "transition-none"` branch, which removes keyboard focus rings when motion is turned off. Always apply a high-contrast dual focus ring unconditionally.
3. **Wire up real Tamil support alongside Sinhala:**
   - Add `Noto_Sans_Tamil` and `Noto_Serif_Tamil` in [app/layout.tsx](app/layout.tsx), define `--font-tamil` / `--font-tamil-serif` in [app/globals.css](app/globals.css), and add `lang="si"` / `lang="ta"` typography rules (safe `line-height: 1.75`, no `uppercase` on Indic text).
4. **Respect `motion={false}` and `prefers-reduced-motion` consistently:**
   - Several Motion previews in [app/_components/docs/nav-catalog-data.tsx](app/_components/docs/nav-catalog-data.tsx) animate unconditionally even when the page's Motion toggle is `Off` or OS reduced-motion is enabled. Wrap previews in `<MotionConfig reducedMotion={motion ? "user" : "always"}>`.
5. **Unify the `Bold` / `Clean` theme story across all docs:**
   - Introduction highlights "Two themes, one API" (`bold` and `clean`), while the newer Actions/Navigation pages currently showcase only Bold. Bringing back a shared global or per-preview `Bold / Clean` + `EN / සිං / த` switcher makes the docs feel cohesive and immediately demonstrates Sero UI's core value.
