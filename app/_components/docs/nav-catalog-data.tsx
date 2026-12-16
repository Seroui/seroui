"use client";

import { useState, type ReactNode } from "react";
import { AnimatePresence, motion as fm } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Bell,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Command,
  Compass,
  Folder,
  Globe,
  Home,
  LayoutGrid,
  Menu,
  Moon,
  Search,
  Settings,
  Sun,
  User,
  X,
} from "lucide-react";
import type { NavPropRow } from "./nav-doc-template";
import { NavDocTemplate } from "./nav-doc-template";

export type NavDocConfig = {
  title: string;
  description: string;
  fileName: string;
  mdName: string;
  tsxCode: (motion: boolean) => string;
  mdCode: (motion: boolean) => string;
  propsList: NavPropRow[];
  renderPreview: (motion: boolean) => ReactNode;
};

function MegaMenuPreview({ motion }: { motion: boolean }) {
  const [open, setOpen] = useState(true);
  return (
    <div className="space-y-3">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={`inline-flex items-center gap-2 border-2 border-ink bg-saffron px-4 py-2 text-sm font-bold shadow-[3px_3px_0_0_#0a0a0a] ${motion ? "transition" : ""}`}
      >
        Products
        <ChevronDown className={`h-4 w-4 ${open ? "rotate-180" : ""}`} />
      </button>
      <AnimatePresence>
        {open && (
          <fm.div
            initial={{ opacity: 0, y: -8, rotateX: -12 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            exit={{ opacity: 0, y: -8, rotateX: -12 }}
            transition={{ type: "spring", stiffness: 360, damping: 24 }}
            className="grid gap-4 border-2 border-ink bg-paper p-4 shadow-[4px_4px_0_0_#0a0a0a] sm:grid-cols-3"
          >
            {[
              { name: "UI Kit", bg: "bg-sky-200", desc: "40+ brutalist React blocks." },
              { name: "CLI Scaffolder", bg: "bg-rose-200", desc: "Zero-config setup in seconds." },
              { name: "AI Skills", bg: "bg-violet-200", desc: "Ready-to-paste agent specs." },
            ].map((col, idx) => (
              <fm.div
                key={col.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05, type: "spring", stiffness: 380, damping: 22 }}
                whileHover={{ y: -4 }}
                className={`border-2 border-ink ${col.bg} p-3 shadow-[3px_3px_0_0_#0a0a0a]`}
              >
                <p className="font-mono text-xs font-black uppercase">{col.name}</p>
                <p className="mt-1 text-xs font-medium text-ink/80">{col.desc}</p>
              </fm.div>
            ))}
          </fm.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function MobileMenuPreview({ motion }: { motion: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="max-w-xs border-2 border-ink bg-paper p-3 shadow-[3px_3px_0_0_#0a0a0a]">
      <div className="flex items-center justify-between">
        <span className="font-black">Sero UI</span>
        <button
          type="button"
          aria-label="Toggle mobile menu"
          onClick={() => setOpen((o) => !o)}
          className={`grid h-9 w-9 place-items-center border-2 border-ink bg-saffron ${motion ? "transition" : ""}`}
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>
      {open && (
        <div className="mt-3 space-y-1.5 border-t-2 border-ink pt-2">
          {["Docs", "Components", "Pricing", "Contact"].map((item) => (
            <div key={item} className="border border-ink bg-white px-3 py-1.5 text-xs font-bold">
              {item}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function DrawerNavPreview({ motion }: { motion: boolean }) {
  const [open, setOpen] = useState(true);
  return (
    <div className="space-y-3">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="border-2 border-ink bg-sky-300 px-3 py-1.5 text-xs font-bold shadow-[2px_2px_0_0_#0a0a0a]"
      >
        {open ? "Close Drawer" : "Open Drawer"}
      </button>
      <div className="relative h-36 overflow-hidden border-2 border-ink bg-paper">
        {open && (
          <aside
            className={`h-full w-48 border-r-2 border-ink bg-white p-3 ${motion ? "transition-transform" : ""}`}
          >
            <p className="font-mono text-xs font-black uppercase">Menu</p>
            <div className="mt-2 space-y-1 text-xs font-bold">
              <div className="bg-saffron px-2 py-1">Dashboard</div>
              <div className="px-2 py-1">Orders</div>
              <div className="px-2 py-1">Settings</div>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}

function SidebarPreview() {
  const [mini, setMini] = useState(false);
  return (
    <div className="flex items-start gap-4">
      <aside
        className={`border-2 border-ink bg-paper p-2 shadow-[3px_3px_0_0_#0a0a0a] ${
          mini ? "w-14" : "w-48"
        }`}
      >
        <button
          type="button"
          onClick={() => setMini((m) => !m)}
          className="mb-2 w-full border-2 border-ink bg-saffron py-1 font-mono text-[10px] font-bold uppercase"
        >
          {mini ? "→" : "Collapse"}
        </button>
        {[
          { label: "Home", icon: <Home className="h-4 w-4" /> },
          { label: "Explore", icon: <Compass className="h-4 w-4" /> },
          { label: "Projects", icon: <Folder className="h-4 w-4" /> },
        ].map((item) => (
          <div
            key={item.label}
            className="flex items-center gap-2 px-2 py-1.5 text-xs font-bold hover:bg-white"
          >
            {item.icon}
            {!mini && <span>{item.label}</span>}
          </div>
        ))}
      </aside>
    </div>
  );
}

function PaginationPreview() {
  const [page, setPage] = useState(2);
  return (
    <nav aria-label="Pagination" className="inline-flex divide-x-2 divide-ink border-2 border-ink bg-white shadow-[3px_3px_0_0_#0a0a0a]">
      <button
        type="button"
        aria-label="Previous"
        onClick={() => setPage((p) => Math.max(1, p - 1))}
        className="px-3 py-2 hover:bg-paper"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>
      {[1, 2, 3, 4].map((n) => (
        <button
          key={n}
          type="button"
          aria-current={page === n ? "page" : undefined}
          onClick={() => setPage(n)}
          className={`px-3.5 py-2 font-mono text-sm font-bold ${
            page === n ? "bg-saffron text-ink" : "hover:bg-paper"
          }`}
        >
          {n}
        </button>
      ))}
      <button
        type="button"
        aria-label="Next"
        onClick={() => setPage((p) => Math.min(4, p + 1))}
        className="px-3 py-2 hover:bg-paper"
      >
        <ChevronRight className="h-4 w-4" />
      </button>
    </nav>
  );
}

function StepperPreview() {
  const [step, setStep] = useState(2);
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        {["Account", "Shipping", "Payment"].map((label, idx) => {
          const num = idx + 1;
          const done = num < step;
          const current = num === step;
          return (
            <button
              key={label}
              type="button"
              onClick={() => setStep(num)}
              className={`inline-flex items-center gap-2 border-2 border-ink px-3 py-1.5 text-xs font-bold ${
                current
                  ? "bg-saffron text-ink shadow-[2px_2px_0_0_#0a0a0a]"
                  : done
                    ? "bg-emerald-300 text-ink"
                    : "bg-white text-ink/60"
              }`}
            >
              <span>{done ? <Check className="h-3.5 w-3.5" /> : num}</span>
              {label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function CommandPalettePreview() {
  const [q, setQ] = useState("");
  const items = ["Introduction", "Buttons", "Navbar", "Dropdown Menu"].filter((i) =>
    i.toLowerCase().includes(q.toLowerCase()),
  );
  return (
    <div className="max-w-md border-2 border-ink bg-white shadow-[4px_4px_0_0_#0a0a0a]">
      <div className="flex items-center gap-2 border-b-2 border-ink px-3 py-2">
        <Command className="h-4 w-4 text-ink/60" />
        <input
          type="text"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Type a command or search..."
          className="w-full text-xs font-bold outline-none"
        />
        <span className="border border-ink bg-paper px-1.5 py-0.5 font-mono text-[10px] font-bold">
          Ctrl+K
        </span>
      </div>
      <div className="divide-y divide-ink/10 p-1">
        {items.map((item) => (
          <div key={item} className="px-3 py-2 text-xs font-bold hover:bg-saffron">
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}

function LangSwitcherPreview() {
  const [lang, setLang] = useState<"සිං" | "த" | "EN">("EN");
  return (
    <div role="radiogroup" aria-label="Language" className="inline-flex divide-x-2 divide-ink border-2 border-ink bg-white shadow-[3px_3px_0_0_#0a0a0a]">
      {(["සිං", "த", "EN"] as const).map((l) => (
        <button
          key={l}
          type="button"
          role="radio"
          aria-checked={lang === l}
          onClick={() => setLang(l)}
          className={`px-4 py-2 text-sm font-bold ${
            lang === l ? "bg-emerald-300 text-ink" : "hover:bg-paper"
          }`}
        >
          {l}
        </button>
      ))}
    </div>
  );
}

function ThemeSwitcherPreview() {
  const [mode, setMode] = useState<"Light" | "Dark" | "System">("Light");
  return (
    <div role="radiogroup" aria-label="Theme" className="inline-flex divide-x-2 divide-ink border-2 border-ink bg-white shadow-[3px_3px_0_0_#0a0a0a]">
      {[
        { id: "Light" as const, icon: <Sun className="h-4 w-4" /> },
        { id: "Dark" as const, icon: <Moon className="h-4 w-4" /> },
        { id: "System" as const, icon: <Settings className="h-4 w-4" /> },
      ].map((m) => (
        <button
          key={m.id}
          type="button"
          role="radio"
          aria-checked={mode === m.id}
          onClick={() => setMode(m.id)}
          className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold ${
            mode === m.id ? "bg-saffron text-ink" : "hover:bg-paper"
          }`}
        >
          {m.icon}
          {m.id}
        </button>
      ))}
    </div>
  );
}

function AnnouncementPreview() {
  const [visible, setVisible] = useState(true);
  if (!visible) {
    return (
      <button
        type="button"
        onClick={() => setVisible(true)}
        className="border-2 border-ink bg-paper px-3 py-1.5 font-mono text-xs font-bold"
      >
        Show Announcement
      </button>
    );
  }
  return (
    <div className="flex items-center justify-between gap-4 border-2 border-ink bg-saffron px-4 py-2.5 text-xs font-bold shadow-[3px_3px_0_0_#0a0a0a]">
      <span>Sero UI v0.1.0 is out — Brutalist React components!</span>
      <button
        type="button"
        aria-label="Dismiss"
        onClick={() => setVisible(false)}
        className="border border-ink bg-white px-1.5 py-0.5 font-black"
      >
        ✕
      </button>
    </div>
  );
}

const simpleConfig = (
  title: string,
  description: string,
  compName: string,
  preview: (motion: boolean) => ReactNode,
): NavDocConfig => ({
  title,
  description,
  fileName: `${compName}Demo.tsx`,
  mdName: `${compName.toLowerCase()}.md`,
  tsxCode: (motion) =>
    `import { ${compName} } from "@sero-ui/react";\n\nexport function ${compName}Demo() {\n  return <${compName}${motion ? "" : " motion={false}"} />;\n}`,
  mdCode: (motion) =>
    `# ${compName} — Sero UI Skill\n\n## Defaults\n- Motion: \`${motion ? "on" : "off"}\`\n- Aesthetic: Lanka Brutal (2px ink border + hard shadow)`,
  propsList: [
    { name: "motion", type: "boolean", defaultVal: "true", description: "Enables hover and transition animations." },
    { name: "className", type: "string", defaultVal: "—", description: "Optional Tailwind classes." },
  ],
  renderPreview: preview,
});

export const navCatalog: Record<string, NavDocConfig> = {
  "mega-menu": simpleConfig("Mega Menu", "Multi-column dropdown navigation with featured cards and descriptions.", "MegaMenu", (m) => <MegaMenuPreview motion={m} />),
  "mobile-menu": simpleConfig("Mobile Menu", "Hamburger-to-X mobile navigation drawer.", "MobileMenu", (m) => <MobileMenuPreview motion={m} />),
  "drawer-navigation": simpleConfig("Drawer Navigation", "Slide-in left or right navigation panel.", "DrawerNav", (m) => <DrawerNavPreview motion={m} />),
  sidebar: simpleConfig("Sidebar", "Collapsible grouped sidebar with mini icon mode.", "Sidebar", () => <SidebarPreview />),
  "route-tabs": simpleConfig("Route Tabs", "URL-synced navigation tabs for sub-pages.", "RouteTabs", () => (
    <div className="flex flex-wrap gap-2 border-b-2 border-ink pb-2.5 text-xs font-bold">
      <span className="border-2 border-ink bg-saffron px-3.5 py-1.5 shadow-[2px_2px_0_0_#0a0a0a]">General</span>
      <span className="border-2 border-ink bg-sky-200 px-3.5 py-1.5">Security</span>
      <span className="border-2 border-ink bg-rose-200 px-3.5 py-1.5">Billing</span>
    </div>
  )),
  pagination: simpleConfig("Pagination", "Numbered page navigation with previous and next controls.", "Pagination", () => <PaginationPreview />),
  stepper: simpleConfig("Stepper / Wizard", "Multi-step progress indicator for forms and checkout.", "Stepper", () => <StepperPreview />),
  "progress-nav": simpleConfig("Progress Nav", "Visual scroll or step progress bar.", "ProgressNav", () => (
    <div className="space-y-2">
      <p className="font-mono text-xs font-bold">Step 2 of 4 (50%)</p>
      <div className="h-3 w-full border-2 border-ink bg-paper">
        <div className="h-full w-1/2 bg-saffron" />
      </div>
    </div>
  )),
  "table-of-contents": simpleConfig("Table of Contents", "Sticky scroll-spy outline for documentation pages.", "TableOfContents", () => (
    <div className="w-48 border-l-2 border-ink/20 pl-3 text-xs font-bold space-y-1.5">
      <div className="text-ink">Preview</div>
      <div className="text-ink/50">Usage</div>
      <div className="text-ink/50">Props</div>
    </div>
  )),
  "command-palette": simpleConfig("Command Palette", "Ctrl+K keyboard-first search and action palette.", "CommandPalette", () => <CommandPalettePreview />),
  "search-bar": simpleConfig("Search Bar", "Search input with instant suggestions.", "SearchBar", () => (
    <div className="flex max-w-sm items-center gap-2 border-2 border-ink bg-white px-3 py-2 shadow-[3px_3px_0_0_#0a0a0a]">
      <Search className="h-4 w-4 text-ink/60" />
      <input type="text" placeholder="Search components..." className="w-full text-xs font-bold outline-none" />
    </div>
  )),
  "bottom-navigation": simpleConfig("Bottom Navigation", "Mobile tab bar with icons and badges.", "BottomNav", () => (
    <div className="flex max-w-xs justify-around border-2 border-ink bg-paper p-2 shadow-[4px_4px_0_0_#0a0a0a]">
      <span className="grid h-10 w-10 place-items-center border-2 border-ink bg-saffron shadow-[2px_2px_0_0_#0a0a0a]"><Home className="h-5 w-5" /></span>
      <span className="grid h-10 w-10 place-items-center border-2 border-ink bg-sky-200"><LayoutGrid className="h-5 w-5" /></span>
      <span className="relative grid h-10 w-10 place-items-center border-2 border-ink bg-rose-200">
        <Bell className="h-5 w-5" />
        <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full border border-ink bg-lime" />
      </span>
      <span className="grid h-10 w-10 place-items-center border-2 border-ink bg-violet-200"><User className="h-5 w-5" /></span>
    </div>
  )),
  dock: simpleConfig("Dock", "Icon bar with spring hover magnification.", "Dock", () => (
    <div className="inline-flex gap-2.5 border-2 border-ink bg-paper p-2.5 shadow-[4px_4px_0_0_#0a0a0a]">
      {[
        { ic: <Home className="h-4 w-4" />, bg: "bg-sky-300" },
        { ic: <Search className="h-4 w-4" />, bg: "bg-saffron" },
        { ic: <Compass className="h-4 w-4" />, bg: "bg-emerald-300" },
        { ic: <Settings className="h-4 w-4" />, bg: "bg-violet-300" },
      ].map((item, i) => (
        <fm.button
          key={i}
          type="button"
          whileHover={{ scale: 1.28, y: -8 }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: "spring", stiffness: 450, damping: 18 }}
          className={`grid h-11 w-11 place-items-center border-2 border-ink ${item.bg} shadow-[2px_2px_0_0_#0a0a0a]`}
        >
          {item.ic}
        </fm.button>
      ))}
    </div>
  )),
  footer: simpleConfig("Footer", "Multi-column site footer with links and copyright.", "Footer", () => (
    <footer className="flex flex-wrap justify-between gap-4 border-2 border-ink bg-paper p-4 text-xs font-bold">
      <span>© 2026 Sero UI</span>
      <div className="flex gap-4"><span>Docs</span><span>GitHub</span><span>MIT</span></div>
    </footer>
  )),
  "skip-link": simpleConfig("Skip Link", "First focusable link to jump straight to main content.", "SkipLink", () => (
    <a href="#usage" className="inline-block border-2 border-ink bg-lime px-3 py-1.5 font-mono text-xs font-bold shadow-[2px_2px_0_0_#0a0a0a]">
      Skip to content
    </a>
  )),
  "back-next-links": simpleConfig("Back / Next Links", "Previous and next page cards for documentation.", "BackNextLinks", () => (
    <div className="grid gap-3 sm:grid-cols-2">
      <div className="flex items-center gap-2 border-2 border-ink bg-white p-3 text-xs font-bold shadow-[2px_2px_0_0_#0a0a0a]">
        <ArrowLeft className="h-4 w-4" /> Previous: Navbar
      </div>
      <div className="flex items-center justify-end gap-2 border-2 border-ink bg-saffron p-3 text-xs font-bold shadow-[2px_2px_0_0_#0a0a0a]">
        Next: Tabs <ArrowRight className="h-4 w-4" />
      </div>
    </div>
  )),
  "nav-link": simpleConfig("Nav Link", "Navigation link with active state and badge.", "NavLink", () => (
    <div className="flex gap-3 text-xs font-bold">
      <span className="border-2 border-ink bg-saffron px-3 py-1.5">Active</span>
      <span className="px-3 py-1.5 text-ink/70">Default</span>
    </div>
  )),
  "language-switcher": simpleConfig("Language Switcher", "Tri-lingual switcher for Sinhala, Tamil, and English.", "LanguageSwitcher", () => <LangSwitcherPreview />),
  "theme-switcher": simpleConfig("Theme Switcher", "3-way Light, Dark, and System theme switcher.", "ThemeSwitcher", () => <ThemeSwitcherPreview />),
  "user-menu": simpleConfig("User Menu", "Avatar trigger with profile, billing, and logout actions.", "UserMenu", () => (
    <div className="inline-flex items-center gap-2 border-2 border-ink bg-sky-300 px-3 py-1.5 text-xs font-bold shadow-[2px_2px_0_0_#0a0a0a]">
      <span className="grid h-5 w-5 place-items-center border border-ink bg-white text-[10px]">K</span>
      Kasun ▾
    </div>
  )),
  "announcement-bar": simpleConfig("Announcement Bar", "Dismissible top banner for releases and notices.", "AnnouncementBar", () => <AnnouncementPreview />),
};

export function NavDocPageClient({ slug }: { slug: string }) {
  const config = navCatalog[slug];
  if (!config) return null;
  return <NavDocTemplate {...config} />;
}
