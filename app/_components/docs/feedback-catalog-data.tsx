"use client";

import { useState, type ReactNode } from "react";
import { AnimatePresence, motion as fm } from "motion/react";
import {
  AlertTriangle,
  Bell,
  Check,
  CheckCircle2,
  Cookie,
  Info,
  LoaderCircle,
  Sparkles,
  Star,
  ThumbsDown,
  ThumbsUp,
  WifiOff,
  Wrench,
  X,
} from "lucide-react";
import type { NavPropRow } from "./nav-doc-template";
import { NavDocTemplate } from "./nav-doc-template";

export type FeedbackDocConfig = {
  title: string;
  description: string;
  fileName: string;
  mdName: string;
  tsxCode: (motion: boolean) => string;
  mdCode: (motion: boolean) => string;
  propsList: NavPropRow[];
  renderPreview: (motion: boolean) => ReactNode;
};

function ToastPreview() {
  const [visible, setVisible] = useState(true);
  return (
    <div className="space-y-4">
      <button
        type="button"
        onClick={() => setVisible((v) => !v)}
        className="border-2 border-ink bg-saffron px-3 py-1.5 font-mono text-xs font-black shadow-[2px_2px_0_0_#0a0a0a]"
      >
        {visible ? "Dismiss Toasts" : "Trigger Toasts"}
      </button>
      <AnimatePresence>
        {visible && (
          <div className="grid gap-3 md:grid-cols-2">
            {/* Brutal Toast */}
            <fm.div
              initial={{ opacity: 0, x: 24, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 24 }}
              transition={{ type: "spring", stiffness: 380, damping: 24 }}
              className="flex items-center justify-between border-2 border-ink bg-emerald-300 p-3 shadow-[4px_4px_0_0_#0a0a0a]"
            >
              <div className="flex items-center gap-2 text-xs font-black">
                <CheckCircle2 className="h-4 w-4" /> Order #1042 confirmed!
              </div>
              <button type="button" onClick={() => setVisible(false)} className="border border-ink bg-white px-1.5 text-[10px] font-black">✕</button>
            </fm.div>

            {/* Split Action Toast */}
            <fm.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              className="flex items-center justify-between divide-x-2 divide-ink border-2 border-ink bg-white shadow-[3px_3px_0_0_#0a0a0a]"
            >
              <span className="px-3 py-2 text-xs font-bold">Item archived</span>
              <button type="button" className="bg-sky-200 px-3 py-2 font-mono text-xs font-black hover:bg-sky-300">
                UNDO
              </button>
            </fm.div>

            {/* Pill Compact Toast */}
            <fm.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-amber-200 px-4 py-1.5 text-xs font-black"
            >
              <Info className="h-3.5 w-3.5" /> Draft saved automatically
            </fm.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ModalPreview() {
  const [open, setOpen] = useState(false);
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-3">
        <fm.button
          type="button"
          whileTap={{ scale: 0.95 }}
          onClick={() => setOpen(true)}
          className="border-2 border-ink bg-sky-300 px-4 py-2 text-xs font-black shadow-[3px_3px_0_0_#0a0a0a]"
        >
          Open Brutal Modal
        </fm.button>
      </div>
      <AnimatePresence>
        {open && (
          <fm.div
            initial={{ opacity: 0, scale: 0.92, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 10 }}
            transition={{ type: "spring", stiffness: 400, damping: 24 }}
            className="max-w-md border-2 border-ink bg-white shadow-[6px_6px_0_0_#0a0a0a]"
          >
            <div className="flex items-center justify-between border-b-2 border-ink bg-saffron px-4 py-2.5">
              <span className="font-mono text-xs font-black uppercase">Publish Changes?</span>
              <button type="button" onClick={() => setOpen(false)} className="border border-ink bg-white px-1.5 text-xs font-black">✕</button>
            </div>
            <div className="p-4 text-xs font-bold text-ink/80">
              Your updates will go live immediately for all users in Colombo &amp; worldwide.
            </div>
            <div className="flex justify-end gap-2 border-t-2 border-ink/15 bg-paper px-4 py-2.5">
              <button type="button" onClick={() => setOpen(false)} className="border-2 border-ink bg-white px-3 py-1 text-xs font-bold">Cancel</button>
              <button type="button" onClick={() => setOpen(false)} className="border-2 border-ink bg-emerald-300 px-3 py-1 text-xs font-black">Publish</button>
            </div>
          </fm.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ProgressBarPreview() {
  const [val, setVal] = useState(65);
  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        {[25, 65, 100].map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => setVal(n)}
            className={`border-2 border-ink px-2.5 py-1 font-mono text-xs font-black ${
              val === n ? "bg-sky-300" : "bg-white"
            }`}
          >
            {n}%
          </button>
        ))}
      </div>
      {/* Brutal bar */}
      <div className="h-5 w-full overflow-hidden border-2 border-ink bg-paper shadow-[3px_3px_0_0_#0a0a0a]">
        <fm.div
          animate={{ width: `${val}%` }}
          transition={{ type: "spring", stiffness: 260, damping: 24 }}
          className="h-full bg-emerald-300"
        />
      </div>
      {/* Segmented bar */}
      <div className="grid grid-cols-4 gap-1.5">
        {[25, 50, 75, 100].map((step) => (
          <div
            key={step}
            className={`h-3 border-2 border-ink ${val >= step ? "bg-violet-300" : "bg-white"}`}
          />
        ))}
      </div>
    </div>
  );
}

function RatingPreview() {
  const [stars, setStars] = useState(4);
  const [vote, setVote] = useState<"up" | "down" | null>("up");
  return (
    <div className="flex flex-wrap items-center gap-6">
      <div className="flex items-center gap-1 border-2 border-ink bg-paper p-2 shadow-[3px_3px_0_0_#0a0a0a]">
        {[1, 2, 3, 4, 5].map((n) => (
          <fm.button
            key={n}
            type="button"
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setStars(n)}
            aria-label={`Rate ${n} stars`}
          >
            <Star className={`h-5 w-5 ${n <= stars ? "fill-amber-400 text-ink" : "text-ink/30"}`} />
          </fm.button>
        ))}
      </div>

      <div className="inline-flex divide-x-2 divide-ink border-2 border-ink bg-white shadow-[3px_3px_0_0_#0a0a0a]">
        <button
          type="button"
          onClick={() => setVote("up")}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-black ${vote === "up" ? "bg-emerald-300" : "bg-white"}`}
        >
          <ThumbsUp className="h-3.5 w-3.5" /> Helpful
        </button>
        <button
          type="button"
          onClick={() => setVote("down")}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-black ${vote === "down" ? "bg-rose-300" : "bg-white"}`}
        >
          <ThumbsDown className="h-3.5 w-3.5" /> No
        </button>
      </div>
    </div>
  );
}

function ConfettiPreview() {
  const [burst, setBurst] = useState(0);
  return (
    <div className="space-y-3">
      <fm.button
        type="button"
        whileTap={{ scale: 0.92 }}
        onClick={() => setBurst((b) => b + 1)}
        className="inline-flex items-center gap-2 border-2 border-ink bg-saffron px-4 py-2 text-xs font-black shadow-[3px_3px_0_0_#0a0a0a]"
      >
        <Sparkles className="h-4 w-4" /> Celebrate! ({burst})
      </fm.button>
      {burst > 0 && (
        <div key={burst} className="flex gap-2">
          {["bg-sky-300", "bg-rose-300", "bg-emerald-300", "bg-violet-300", "bg-amber-300"].map((bg, i) => (
            <fm.span
              key={i}
              initial={{ opacity: 1, y: 0, scale: 0.5, rotate: 0 }}
              animate={{ opacity: 0, y: -28, scale: 1.3, rotate: i % 2 === 0 ? 45 : -45 }}
              transition={{ duration: 0.7, delay: i * 0.04 }}
              className={`inline-block h-4 w-4 border-2 border-ink ${bg}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

const makeFbConfig = (
  title: string,
  description: string,
  compName: string,
  preview: (motion: boolean) => ReactNode,
): FeedbackDocConfig => ({
  title,
  description,
  fileName: `${compName}Demo.tsx`,
  mdName: `${compName.toLowerCase()}.md`,
  tsxCode: () =>
    `import { ${compName} } from "@sero-ui/react";\n\nexport function ${compName}Demo() {\n  return <${compName} />;\n}`,
  mdCode: () =>
    `# ${compName} — Sero UI Skill\n\n## Variations\n- Brutal, Outline, Tinted, and Minimal formats\n- Spring entrance & exit animations via motion/react`,
  propsList: [
    { name: "variant", type: '"brutal" | "tinted" | "outline" | "minimal"', defaultVal: '"brutal"', description: "Visual style format." },
    { name: "className", type: "string", defaultVal: "—", description: "Optional Tailwind classes." },
  ],
  renderPreview: (motion) => (
    <fm.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 360, damping: 24 }}
    >
      {preview(motion)}
    </fm.div>
  ),
});

export const feedbackCatalog: Record<string, FeedbackDocConfig> = {
  toast: makeFbConfig("Toast", "Multi-format toasts: Brutal card, Split-action undo, and Compact pill.", "Toast", () => <ToastPreview />),
  "alert-banner": makeFbConfig("Alert / Banner", "Brutal strip, soft callout, and minimal inline rule alerts.", "AlertBanner", () => (
    <div className="space-y-3">
      <fm.div whileHover={{ x: 4 }} transition={{ type: "spring", stiffness: 400, damping: 22 }} className="flex items-center gap-2 border-2 border-ink bg-amber-200 p-3 text-xs font-black shadow-[3px_3px_0_0_#0a0a0a]">
        <fm.span animate={{ rotate: [0, -10, 10, 0] }} transition={{ repeat: Infinity, duration: 2.5, repeatDelay: 1 }}>
          <AlertTriangle className="h-4 w-4 shrink-0" />
        </fm.span>
        Brutal Strip: Scheduled maintenance at 2:00 AM IST.
      </fm.div>
      <fm.div whileHover={{ x: 4 }} className="border-l-4 border-sky-500 bg-sky-100 p-3 text-xs font-bold">
        Inline Rule: Your Sinhala font pack is ready.
      </fm.div>
    </div>
  )),
  "modal-dialog": makeFbConfig("Modal / Dialog", "Spring-animated brutalist and clean dialog boxes.", "ModalDialog", () => <ModalPreview />),
  "drawer-bottom-sheet": makeFbConfig("Drawer / Bottom Sheet", "Slide-in side panel and mobile bottom sheet with drag handle.", "BottomSheet", () => (
    <div className="grid gap-4 sm:grid-cols-2">
      <fm.div whileHover={{ y: -6 }} transition={{ type: "spring", stiffness: 380, damping: 20 }} className="cursor-pointer border-2 border-ink bg-paper p-3 shadow-[3px_3px_0_0_#0a0a0a]">
        <div className="mx-auto mb-2 h-1.5 w-10 rounded-full bg-ink/40" />
        <p className="text-center font-mono text-xs font-black">Bottom Sheet</p>
      </fm.div>
      <fm.div whileHover={{ x: 6 }} transition={{ type: "spring", stiffness: 380, damping: 20 }} className="cursor-pointer border-l-4 border-ink bg-sky-100 p-3 font-mono text-xs font-black">
        Side Drawer Panel
      </fm.div>
    </div>
  )),
  popover: makeFbConfig("Popover", "Floating brutalist and outlined content popovers.", "Popover", () => (
    <fm.div whileHover={{ scale: 1.04, y: -3 }} transition={{ type: "spring", stiffness: 420, damping: 20 }} className="inline-block cursor-pointer border-2 border-ink bg-white p-3 text-xs font-bold shadow-[4px_4px_0_0_#0a0a0a]">
      <p className="font-mono text-[10px] font-black uppercase text-ink/60">Quick Info</p>
      <p className="mt-1">Click outside or press Esc to close.</p>
    </fm.div>
  )),
  tooltip: makeFbConfig("Tooltip", "High-contrast brutalist and pill hover tooltips.", "Tooltip", () => (
    <div className="flex flex-wrap gap-3">
      <fm.span whileHover={{ y: -4, scale: 1.06 }} transition={{ type: "spring", stiffness: 450, damping: 18 }} className="cursor-pointer border-2 border-ink bg-ink px-2.5 py-1 font-mono text-xs font-bold text-paper shadow-[2px_2px_0_0_#ffb703]">
        Copy (Ctrl+C)
      </fm.span>
      <fm.span whileHover={{ y: -4, scale: 1.06 }} transition={{ type: "spring", stiffness: 450, damping: 18 }} className="cursor-pointer rounded-full border-2 border-ink bg-sky-200 px-3 py-1 font-mono text-xs font-bold">
        Hover hint
      </fm.span>
    </div>
  )),
  "hover-card": makeFbConfig("Hover Card", "Rich preview card on hover for users and links.", "HoverCard", () => (
    <fm.div whileHover={{ y: -3 }} className="max-w-xs border-2 border-ink bg-rose-100 p-3 text-xs font-bold shadow-[4px_4px_0_0_#0a0a0a]">
      <p className="font-black">@sero-ui/react</p>
      <p className="mt-1 text-ink/75">MIT-licensed Lanka Brutal React library.</p>
    </fm.div>
  )),
  spinner: makeFbConfig("Spinner", "Ring, button, and brutalist block loading spinners.", "Spinner", () => (
    <div className="flex items-center gap-5">
      <LoaderCircle className="h-6 w-6 animate-spin text-ink" />
      <span className="inline-flex items-center gap-2 border-2 border-ink bg-saffron px-3 py-1.5 text-xs font-black">
        <LoaderCircle className="h-3.5 w-3.5 animate-spin" /> Loading...
      </span>
    </div>
  )),
  "progress-bar": makeFbConfig("Progress Bar", "Spring-animated determinate and segmented progress bars.", "ProgressBar", () => <ProgressBarPreview />),
  skeleton: makeFbConfig("Skeleton", "Animated text, avatar, and card loading placeholders.", "Skeleton", () => (
    <div className="flex max-w-sm items-center gap-3 border-2 border-ink bg-white p-4">
      <div className="h-10 w-10 animate-pulse rounded-full bg-ink/15" />
      <div className="flex-1 space-y-2">
        <div className="h-3 w-3/4 animate-pulse bg-ink/15" />
        <div className="h-2.5 w-1/2 animate-pulse bg-ink/10" />
      </div>
    </div>
  )),
  "empty-state": makeFbConfig("Empty State", "Brutalist empty state with icon, message, and primary CTA.", "EmptyState", () => (
    <div className="border-2 border-dashed border-ink bg-paper p-6 text-center">
      <p className="font-black">No orders yet</p>
      <p className="mt-1 text-xs font-bold text-ink/60">Create your first order to see it here.</p>
      <button type="button" className="mt-3 border-2 border-ink bg-saffron px-3 py-1.5 text-xs font-black shadow-[2px_2px_0_0_#0a0a0a]">New Order</button>
    </div>
  )),
  "error-state": makeFbConfig("Error State", "404 / 500 error card with retry button.", "ErrorState", () => (
    <div className="border-2 border-ink bg-rose-200 p-4 shadow-[4px_4px_0_0_#0a0a0a]">
      <p className="font-mono text-xs font-black uppercase">500 · Server Error</p>
      <p className="mt-1 text-xs font-bold">Could not load data. Please try again.</p>
      <button type="button" className="mt-2 border-2 border-ink bg-white px-3 py-1 text-xs font-black">Retry</button>
    </div>
  )),
  "success-state": makeFbConfig("Success State", "Order placed confirmation with animated check.", "SuccessState", () => (
    <div className="flex items-center gap-3 border-2 border-ink bg-emerald-200 p-4 shadow-[4px_4px_0_0_#0a0a0a]">
      <CheckCircle2 className="h-6 w-6 shrink-0" />
      <div className="text-xs font-bold">
        <p className="font-black">Payment Successful!</p>
        <p className="text-ink/75">Receipt sent to your email.</p>
      </div>
    </div>
  )),
  confirmation: makeFbConfig("Confirmation", "Destructive confirmation prompt with Cancel / Confirm.", "Confirmation", () => (
    <div className="flex flex-wrap items-center justify-between gap-3 border-2 border-ink bg-rose-100 p-3 text-xs font-bold shadow-[3px_3px_0_0_#0a0a0a]">
      <span>Delete this project permanently?</span>
      <div className="flex gap-2">
        <button type="button" className="border-2 border-ink bg-white px-2.5 py-1 font-bold">Cancel</button>
        <button type="button" className="border-2 border-ink bg-red-400 px-2.5 py-1 font-black">Delete</button>
      </div>
    </div>
  )),
  "form-validation-message": makeFbConfig("Form Validation Message", "Inline error, helper text, and field-level success messages.", "FormValidation", () => (
    <div className="space-y-2 text-xs font-bold">
      <p className="flex items-center gap-1.5 text-red-600"><X className="h-3.5 w-3.5" /> Please enter a valid Sri Lankan NIC.</p>
      <p className="flex items-center gap-1.5 text-emerald-700"><Check className="h-3.5 w-3.5" /> Phone number verified (+94 77 123 4567).</p>
    </div>
  )),
  "status-badge": makeFbConfig("Status Badge", "Live dot and solid status pills.", "StatusBadge", () => (
    <div className="flex flex-wrap gap-2 font-mono text-xs font-black">
      <fm.span whileHover={{ y: -2, scale: 1.05 }} className="inline-flex cursor-pointer items-center gap-1.5 border-2 border-ink bg-emerald-300 px-2.5 py-1">
        <fm.span animate={{ scale: [1, 1.5, 1], opacity: [1, 0.4, 1] }} transition={{ repeat: Infinity, duration: 1.4 }} className="h-2 w-2 rounded-full bg-ink" /> ONLINE
      </fm.span>
      <fm.span whileHover={{ y: -2, scale: 1.05 }} className="inline-flex cursor-pointer items-center gap-1.5 border-2 border-ink bg-amber-300 px-2.5 py-1">PENDING</fm.span>
      <fm.span whileHover={{ y: -2, scale: 1.05 }} className="inline-flex cursor-pointer items-center gap-1.5 border-2 border-ink bg-rose-300 px-2.5 py-1">CLOSED</fm.span>
    </div>
  )),
  "notification-list": makeFbConfig("Notification List", "Unread alert rows with timestamps.", "NotificationList", () => (
    <div className="max-w-sm divide-y-2 divide-ink border-2 border-ink bg-white text-xs font-bold shadow-[3px_3px_0_0_#0a0a0a]">
      <fm.div whileHover={{ x: 4 }} className="flex cursor-pointer items-center gap-2 bg-sky-100 p-3"><Bell className="h-4 w-4" /> New order received · 2m ago</fm.div>
      <fm.div whileHover={{ x: 4 }} className="cursor-pointer p-3 text-ink/70">Weekly report is ready · 1h ago</fm.div>
    </div>
  )),
  "cookie-consent": makeFbConfig("Cookie Consent", "Brutalist cookie bar with Accept & Preferences.", "CookieConsent", () => (
    <fm.div whileHover={{ y: -2 }} className="flex flex-wrap items-center justify-between gap-3 border-2 border-ink bg-amber-100 p-3 text-xs font-bold shadow-[4px_4px_0_0_#0a0a0a]">
      <span className="flex items-center gap-2"><Cookie className="h-4 w-4" /> We use essential cookies only.</span>
      <div className="flex gap-2">
        <fm.button type="button" whileTap={{ scale: 0.94 }} className="border-2 border-ink bg-white px-2.5 py-1">Settings</fm.button>
        <fm.button type="button" whileTap={{ scale: 0.94 }} className="border-2 border-ink bg-emerald-300 px-2.5 py-1 font-black">Accept</fm.button>
      </div>
    </fm.div>
  )),
  "rating-feedback": makeFbConfig("Rating / Feedback", "Interactive 5-star rating and thumbs up/down widget.", "RatingFeedback", () => <RatingPreview />),
  "survey-nps-prompt": makeFbConfig("Survey / NPS Prompt", "0–10 Net Promoter Score brutalist strip.", "NpsPrompt", () => (
    <div className="space-y-2">
      <p className="text-xs font-black">How likely are you to recommend Sero UI?</p>
      <div className="flex flex-wrap gap-1">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
          <fm.button key={n} type="button" whileHover={{ y: -3, scale: 1.1 }} whileTap={{ scale: 0.9 }} className="h-8 w-8 border-2 border-ink bg-white font-mono text-xs font-black hover:bg-saffron">{n}</fm.button>
        ))}
      </div>
    </div>
  )),
  "loading-overlay": makeFbConfig("Loading Overlay", "Section blocking overlay with centered spinner.", "LoadingOverlay", () => (
    <div className="relative grid h-24 place-items-center border-2 border-ink bg-paper">
      <div className="inline-flex items-center gap-2 border-2 border-ink bg-white px-3 py-1.5 text-xs font-black shadow-[2px_2px_0_0_#0a0a0a]">
        <LoaderCircle className="h-4 w-4 animate-spin" /> Syncing data...
      </div>
    </div>
  )),
  "offline-banner": makeFbConfig("Offline Banner", "High-contrast connection lost warning strip.", "OfflineBanner", () => (
    <div className="flex items-center gap-2 border-2 border-ink bg-rose-300 px-4 py-2 text-xs font-black shadow-[3px_3px_0_0_#0a0a0a]">
      <WifiOff className="h-4 w-4" /> You&apos;re offline. Changes will sync when reconnected.
    </div>
  )),
  "maintenance-notice": makeFbConfig("Maintenance Notice", "Site-wide scheduled maintenance banner.", "MaintenanceNotice", () => (
    <div className="flex items-center gap-2 border-2 border-ink bg-amber-300 px-4 py-2 text-xs font-black shadow-[3px_3px_0_0_#0a0a0a]">
      <Wrench className="h-4 w-4" /> Scheduled maintenance: Sunday 02:00–03:00 IST.
    </div>
  )),
  "confetti-celebration": makeFbConfig("Confetti / Celebration", "Spring geometric confetti burst on success.", "Confetti", () => <ConfettiPreview />),
  "inline-status": makeFbConfig("Inline Status", "Compact Saving… / Saved ✓ status indicator.", "InlineStatus", () => (
    <div className="flex gap-4 font-mono text-xs font-bold">
      <span className="inline-flex items-center gap-1.5 text-ink/70"><LoaderCircle className="h-3.5 w-3.5 animate-spin" /> Saving…</span>
      <span className="inline-flex items-center gap-1.5 text-emerald-700"><Check className="h-3.5 w-3.5" /> Saved ✓</span>
    </div>
  )),
};

export function FeedbackDocPageClient({ slug }: { slug: string }) {
  const config = feedbackCatalog[slug];
  if (!config) return null;
  return <NavDocTemplate {...config} />;
}
