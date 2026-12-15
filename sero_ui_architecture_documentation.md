# Sero UI (`@sero-ui/react`)

**AI-Agent Native, Animated React & Tailwind CSS Component Library with Sri Lankan Localization**

> **Core Mission:** **Sero UI** (`@sero-ui/react`) is an open-source, MIT-licensed animated React and Tailwind CSS component library built for **AI-assisted, AI-customizable development**. Agents install the package and build with it instead of copying source code into your project. It ships with dual aesthetic modes (**Bold / Lanka Brutal** & **Clean**), native AI coding agent integration, and first-class Sinhala script safety.

---

## 01. Project Overview & Core Philosophy

Sero UI breaks away from generic component clones by uniting three foundational engineering pillars:

1. **AI-Agent Native Architecture:** Designed so coding agents (Claude Code, OpenCode, Cursor, GitHub Copilot) instantly understand, reference, and construct layouts using `npx sero-ui init` generated `.claude/skills` and `SKILL.md` specifications rather than relying on manual copy-pasting.
2. **High-Impact Motion & Micro-interactions:** Smooth, intentional physics-driven animations via Motion (Framer Motion) that bring interfaces to life while respecting `prefers-reduced-motion` and dark mode out of the box.
3. **Sri Lankan First (Localization & Sinhala):** First-of-its-kind native components tailored for Sri Lankan businesses—built safely with `Intl.Segmenter` to prevent character corruption on complex Sinhala conjuncts (බැඳි අකුරු).

---

## 02. GitHub Organization & Monorepo Structure

To keep public open-source code cleanly isolated from private repositories while welcoming community contributors, Sero UI is structured under a dedicated GitHub Organization (`github.com/sero-ui`):

```text
sero-ui/ (GitHub Organization)
├── .github/                 # Org-level profile, community templates & health files
├── sero-ui/                 # Monorepo (pnpm workspaces + tsup build pipeline)
│   ├── packages/
│   │   ├── react/           # Component source code (@sero-ui/react)
│   │   ├── cli/             # CLI installer & agent scaffolder (npx sero-ui init)
│   │   └── core/            # Shared utilities, Intl.Segmenter helpers, theme tokens
│   ├── apps/
│   │   └── docs/            # Fumadocs / Next.js documentation portal (sero-ui.dev)
│   ├── skills/              # Agent skill templates (SKILL.md, llms.txt)
│   └── package.json
└── brand/                   # Official logo, visual assets, and style guidelines
```

---

## 03. Installation & Agent Environment Setup

### Step 1: Install Core Packages

```bash
npm install @sero-ui/react motion clsx tailwind-merge
# or using pnpm
pnpm add @sero-ui/react motion clsx tailwind-merge
```

### Step 2: Initialize Themes & AI Agent Context

Running the initialization CLI automatically wires up CSS variables and injects structured knowledge files so AI agents can scaffold interfaces immediately:

```bash
npx sero-ui init
```

* Configures Tailwind CSS v4 `@source` directives and CSS custom properties for `data-theme="bold"` (Lanka Brutal) and `data-theme="clean"`.
* Copies the component specification into `.claude/skills/sero-ui/SKILL.md` (compatible with both Claude Code and OpenCode) and updates `CLAUDE.md` / `AGENTS.md`.
* Generates `llms.txt` at the project root for automated LLM crawler and tool discovery.

---

## 04. Ecosystem Architecture

```text
                        ┌───────────────────────────────────┐
                        │         CLI & Initialization      │
                        │        `npx sero-ui init`         │
                        └─────────────────┬─────────────────┘
                                          │
                  ┌───────────────────────┴───────────────────────┐
                  ▼                                               ▼
┌───────────────────────────────────┐           ┌───────────────────────────────────┐
│          AI Agent Skills          │           │       Next.js & Tailwind CSS      │
│     (SKILL.md & llms.txt)         │           │          App Framework            │
└─────────────────┬─────────────────┘           └─────────────────┬─────────────────┘
                  │                                               │
                  └───────────────────────┬───────────────────────┘
                                          ▼
                        ┌───────────────────────────────────┐
                        │         @sero-ui/react            │
                        │      Core Engine & Compiler       │
                        └─────────────────┬─────────────────┘
                                          │
                  ┌───────────────────────┴───────────────────────┐
                  ▼                                               ▼
┌───────────────────────────────────┐           ┌───────────────────────────────────┐
│        Bold / Lanka Brutal        │           │               Clean               │
│  Warm Saffron • High Contrast     │           │  Vibrant Cyan Teal • Minimalist   │
│          • Raw Geometry           │           │             • Fluid               │
└─────────────────┬─────────────────┘           └─────────────────┬─────────────────┘
                  │                                               │
                  └───────────────────────┬───────────────────────┘
                                          │
                  ┌───────────────────────┴───────────────────────┐
                  ▼                                               ▼
┌───────────────────────────────────┐           ┌───────────────────────────────────┐
│         Animated Core UI          │           │        Sri Lankan Suite           │
│ • Button      • BentoGrid         │           │ • SinhalaTextReveal               │
│ • Dock        • TextReveal        │           │ • SinglishInput                   │
│                                   │           │ • NICValidator  • LKRFormatter    │
└───────────────────────────────────┘           └───────────────────────────────────┘
```

*End-to-end Sero UI workflow bridging the `npx sero-ui init` CLI scaffolder, AI agent skill files, dual-theme CSS variables, and core English/Sinhala component modules.*

---

## 05. Component Inventory (v1 Release Scope)

Version 1 focuses on a curated, high-polish suite of core animated primitives alongside specialized Sri Lankan business components:

### Group A: Basics & Navigation

| Component | Key Features | Animation & Micro-interaction |
| :--- | :--- | :--- |
| `Button` | Elastic hover, brutalist click depression, loading transitions | Spring physics, magnetic draw, bounce |
| `Navbar` | Floating blur, sticky glass header, slide-out mobile drawer | Scroll blur interpolation, staggered links |
| `Dock` | macOS-style floating navigation dock with dynamic scaling | Distance-based spring magnification |
| `Tabs` | Sliding pill indicator with shared layout transition | Motion `layoutId` active pill |

### Group B: Data Display, Cards & Feedback

| Component | Key Features | Animation & Micro-interaction |
| :--- | :--- | :--- |
| `Card` | Interactive spotlight hover effect, brutalist shadow shift | Cursor-tracking radial spotlight gradient |
| `BentoGrid` | Responsive feature mosaic, interactive grid card reveals | Subtle 3D tilt, staggered viewport reveal |
| `TextReveal` | Scroll-driven text highlight and word/character reveals | Opacity and translate-Y scroll timeline |
| `Marquee` | Seamless infinite ticker with pause-on-hover support | Hardware-accelerated continuous loop |
| `Modal / Drawer` | Springy sheet dialog with mobile drag-to-dismiss | Scale-up spring and pan gesture physics |
| `Toast` | Stacked alert notifications with swipe-to-dismiss | Spring enter/exit, cumulative stack offset |

### Group C: Sri Lankan & Sinhala Suite (Core Differentiator)

| Component | Purpose & Business Utility | Critical Engineering Detail |
| :--- | :--- | :--- |
| `SinhalaTextReveal` | Animates Sinhala headings and paragraphs word-by-word or grapheme-by-grapheme | Uses `Intl.Segmenter` to keep vowel signs and conjuncts (`ක්‍ර`, `ශ්‍රී`) intact—never uses `.split("")`. |
| `SinglishInput` | Transliterates phonetic Singlish typing into Sinhala Unicode in real time | Built-in phonetic engine (e.g., typing `"ayubowan"` outputs `"ආයුබෝවන්"`). |
| `NICValidator` | Validates legacy (9 digits + V/X) and modern (12 digits) Sri Lankan NICs | Extracts birth year, gender, and formatting states automatically; pairs with `+94` phone & district inputs. |
| `LKRFormatter` | Formats Sri Lankan Rupee currency and localized Sinhala/English dates | Outputs `රු. 1,500.00` or `LKR 1,500.00` with optional animated counter transitions. |
| `LangSwitcher` | Accessible tri-lingual toggle for `සිං` / `த` / `EN` | Smooth layout pill transition that updates locale context and Noto Sans Sinhala line-height rules. |

---

## 06. AI Agent Skill Specification (`SKILL.md`)

Generated automatically from source code by `npx sero-ui init` so agent instructions never drift out of sync with component props:

```markdown
# Sero UI Coding Skill (v1.0.0)
You are an expert frontend agent proficient in Sero UI (@sero-ui/react).

## Core Rules
1. Use Tailwind CSS and Motion. Toggle themes via `data-theme="bold"` or `data-theme="clean"`.
2. NEVER split Sinhala strings with `.split("")`. Always use `<SinhalaTextReveal>` or `Intl.Segmenter`.

## Component Signatures
- Button: import { Button } from "@sero-ui/react"
  Props: variant ("primary" | "secondary" | "brutalist" | "ghost"), size ("sm" | "md" | "lg"), loading (boolean)
- SinhalaTextReveal: import { SinhalaTextReveal } from "@sero-ui/react"
  Props: text (string), variant ("fade" | "spring-up"), delay (number)
- SinglishInput: import { SinglishInput } from "@sero-ui/react"
  Props: label (string), onValueChange ((val: string) => void), placeholder (string)

## Sample Agent Prompt
"Build a Sri Lankan restaurant landing hero using Sero UI. Include an animated Sinhala title,
a Singlish search input, a primary brutalist button, and a feature BentoGrid."
```

---

## 07. Documentation Site Taxonomy (`sero-ui.dev`)

Built on Next.js with Fumadocs (featuring `Ctrl+K` search, live theme/dark/සිං toggles, and one-click "Copy prompt for agent" buttons on every component page):

| Sidebar Section | Included Pages & Interactive Views |
| :--- | :--- |
| **Getting Started** | Introduction (MIT license, mission), Installation (npm & CSS `@source`), CLI (`init` options), Changelog |
| **AI Agents** | Agent Setup (Claude Code & OpenCode walkthrough), Skill File (`SKILL.md` download), `llms.txt` spec |
| **Theming & Motion** | Colors (Saffron, Teal, Slate tokens), Typography (English + Noto Sans Sinhala), Bold / Clean comparison, Dark Mode, Motion |
| **Components** | Actions (Button, Dropdown), Forms (Input, Select, Switch), Display (Card, BentoGrid, Badge), Navigation (Navbar, Dock, Tabs), Feedback (Modal, Drawer, Toast), Animated (TextReveal, Marquee) |
| **Sinhala & L10n** | Sinhala Text Effects, Singlish Input, NIC / `+94` Phone / District Select, LKR & Date Format, Language Switcher |
| **Community** | GitHub Repository, Contributing Guidelines, MIT License |

---

## 08. Development & Release Roadmap

| Phase | Key Engineering Deliverables | Target Milestone |
| :--- | :--- | :--- |
| **Phase 1** | Monorepo scaffolding, `tsup` TypeScript build pipeline, npm packaging, and `npx sero-ui init` CLI script. | Working `@sero-ui/react` v0.1.0 published on npm. |
| **Phase 2** | Build 10 core animated components and 5 Sinhala/Sri Lankan localization components with `Intl.Segmenter` tests. | Complete v1 component suite with Bold & Clean themes. |
| **Phase 3** | Launch Next.js docs portal (`sero-ui.dev`) with live theme/language playgrounds and "Copy Agent Prompt" utilities. | Public documentation site and interactive sandbox. |
| **Phase 4** | Open-source release under `github.com/sero-ui` and end-to-end validation with Claude Code & OpenCode agents. | Production-ready v1.0 release and community onboarding. |