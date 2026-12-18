"use client";

import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type ClipboardEvent,
  type DragEvent,
  type FormEvent,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { AnimatePresence, motion as fm } from "motion/react";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  FileText,
  Image as ImageIcon,
  LoaderCircle,
  LockKeyhole,
  Mail,
  RefreshCw,
  Smartphone,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import type { NavPropRow } from "./nav-doc-template";
import { NavDocTemplate } from "./nav-doc-template";

export type FormDocConfig = {
  title: string;
  description: string;
  fileName: string;
  mdName: string;
  tsxCode: (motion: boolean) => string;
  mdCode: (motion: boolean) => string;
  propsList: NavPropRow[];
  renderPreview: (motion: boolean) => ReactNode;
};

const inputClass =
  "w-full border-2 border-ink bg-white px-3 py-2 text-sm font-bold text-ink placeholder:font-medium placeholder:text-ink/35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink disabled:cursor-not-allowed disabled:bg-paper disabled:text-ink/45";

const labelClass = "block font-mono text-[10px] font-black uppercase tracking-wider text-ink/70";

function FieldError({ id, children }: { id: string; children: ReactNode }) {
  return (
    <p id={id} role="alert" className="flex items-center gap-1.5 text-xs font-bold text-red-700">
      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden />
      {children}
    </p>
  );
}

/* -------------------------------------------------------------------------- */
/*  Form                                                                      */
/* -------------------------------------------------------------------------- */

function FormPreview({ motion }: { motion: boolean }) {
  const [values, setValues] = useState({
    name: "Ceylon Tea Storefront",
    district: "Colombo",
    phone: "77 123 4567",
    updates: true,
  });
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: { name?: string; phone?: string } = {};
    if (!values.name.trim()) nextErrors.name = "Project name is required.";
    if (!/^7\d\s?\d{3}\s?\d{4}$/.test(values.phone.trim())) {
      nextErrors.phone = "Enter a valid Sri Lankan mobile number, for example 77 123 4567.";
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus("submitting");
    window.setTimeout(() => setStatus("success"), 900);
  }

  function reset() {
    setValues({
      name: "Ceylon Tea Storefront",
      district: "Colombo",
      phone: "77 123 4567",
      updates: true,
    });
    setErrors({});
    setStatus("idle");
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_15rem]">
      <div className="border-2 border-ink bg-white shadow-[4px_4px_0_0_#0a0a0a]">
        <div className="flex items-center justify-between border-b-2 border-ink bg-saffron px-4 py-2.5">
          <p className="font-mono text-[11px] font-black uppercase tracking-wider">
            New project
          </p>
          <span className="border border-ink bg-white px-1.5 py-0.5 font-mono text-[9px] font-black">
            STEP 1 OF 1
          </span>
        </div>

        <AnimatePresence mode="wait">
          {status === "success" ? (
            <fm.div
              key="success"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ type: "spring", stiffness: 360, damping: 24 }}
              className="space-y-4 p-6 text-center"
            >
              <fm.span
                initial={motion ? { scale: 0, rotate: -20 } : false}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 460, damping: 18, delay: 0.05 }}
                className="mx-auto grid h-14 w-14 place-items-center border-2 border-ink bg-emerald-300 shadow-[3px_3px_0_0_#0a0a0a]"
              >
                <Check className="h-7 w-7" aria-hidden />
              </fm.span>
              <div>
                <p className="text-lg font-black">Project created</p>
                <p className="mt-1 text-sm font-medium text-ink/65">
                  {values.name} is ready in {values.district}.
                </p>
              </div>
              <button
                type="button"
                onClick={reset}
                className="inline-flex items-center gap-1.5 border-2 border-ink bg-white px-3 py-1.5 font-mono text-[11px] font-black uppercase shadow-[2px_2px_0_0_#0a0a0a] transition active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden /> Run again
              </button>
            </fm.div>
          ) : (
            <fm.form
              key="form"
              noValidate
              onSubmit={handleSubmit}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-5 p-5"
            >
              <div className="space-y-1.5">
                <label htmlFor="sero-project-name" className={labelClass}>
                  Project name
                </label>
                <input
                  id="sero-project-name"
                  value={values.name}
                  onChange={(event) => {
                    setValues((current) => ({ ...current, name: event.target.value }));
                    setErrors((current) => ({ ...current, name: undefined }));
                  }}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "sero-project-name-error" : "sero-project-name-help"}
                  placeholder="e.g. Kandy Craft Market"
                  className={inputClass}
                />
                {errors.name ? (
                  <FieldError id="sero-project-name-error">{errors.name}</FieldError>
                ) : (
                  <p id="sero-project-name-help" className="text-xs font-medium text-ink/55">
                    Shown in the dashboard and generated metadata.
                  </p>
                )}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label htmlFor="sero-project-district" className={labelClass}>
                    District
                  </label>
                  <select
                    id="sero-project-district"
                    value={values.district}
                    onChange={(event) =>
                      setValues((current) => ({ ...current, district: event.target.value }))
                    }
                    className={`${inputClass} appearance-none`}
                  >
                    {["Colombo", "Kandy", "Galle", "Jaffna", "Matara"].map((district) => (
                      <option key={district}>{district}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="sero-project-phone" className={labelClass}>
                    Mobile number
                  </label>
                  <div className="flex">
                    <span className="grid shrink-0 place-items-center border-2 border-r-0 border-ink bg-paper px-3 font-mono text-xs font-black">
                      +94
                    </span>
                    <input
                      id="sero-project-phone"
                      inputMode="tel"
                      autoComplete="tel-national"
                      value={values.phone}
                      onChange={(event) => {
                        setValues((current) => ({ ...current, phone: event.target.value }));
                        setErrors((current) => ({ ...current, phone: undefined }));
                      }}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? "sero-project-phone-error" : undefined}
                      className={inputClass}
                    />
                  </div>
                  {errors.phone && (
                    <FieldError id="sero-project-phone-error">{errors.phone}</FieldError>
                  )}
                </div>
              </div>

              <label className="flex cursor-pointer items-start gap-2.5 border-2 border-ink/15 bg-paper p-3">
                <input
                  type="checkbox"
                  checked={values.updates}
                  onChange={(event) =>
                    setValues((current) => ({ ...current, updates: event.target.checked }))
                  }
                  className="mt-0.5 h-4 w-4 accent-[#0a0a0a]"
                />
                <span className="text-xs font-bold leading-relaxed text-ink/75">
                  Send me release notes and new component announcements.
                  <span className="block font-medium text-ink/50">No more than once a month.</span>
                </span>
              </label>

              <div className="flex flex-wrap items-center gap-3 border-t-2 border-ink/10 pt-4">
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="inline-flex items-center gap-2 border-2 border-ink bg-saffron px-4 py-2 text-xs font-black uppercase shadow-[3px_3px_0_0_#0a0a0a] transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0_0_#0a0a0a] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none disabled:cursor-wait disabled:opacity-70"
                >
                  {status === "submitting" && (
                    <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden />
                  )}
                  {status === "submitting" ? "Creating..." : "Create project"}
                </button>
                <button
                  type="button"
                  onClick={reset}
                  className="border-2 border-ink bg-white px-4 py-2 text-xs font-black uppercase transition hover:bg-paper"
                >
                  Clear
                </button>
                <span className="font-mono text-[10px] font-bold text-ink/45">
                  Try clearing the name or phone to see validation.
                </span>
              </div>
            </fm.form>
          )}
        </AnimatePresence>
      </div>

      <aside className="space-y-3">
        <div className="border-2 border-ink bg-sky-200 p-4 shadow-[4px_4px_0_0_#0a0a0a]">
          <p className="font-mono text-[10px] font-black uppercase tracking-wider">Form parts</p>
          <ul className="mt-3 space-y-2 text-xs font-bold text-ink/80">
            {["Form", "FormField", "FormLabel", "FormMessage", "FormActions"].map((part) => (
              <li key={part} className="flex items-center gap-2">
                <Check className="h-3.5 w-3.5" aria-hidden /> {part}
              </li>
            ))}
          </ul>
        </div>
        <div className="border-2 border-ink bg-emerald-200 p-4 shadow-[4px_4px_0_0_#0a0a0a]">
          <p className="font-mono text-[10px] font-black uppercase tracking-wider">Localized inputs</p>
          <p className="mt-2 text-xs font-bold leading-relaxed text-ink/75">
            Pair with NIC, +94 phone, and district field docs for Sri Lankan onboarding flows.
          </p>
        </div>
        <div className="border-2 border-dashed border-ink/40 p-4">
          <p className="font-mono text-[10px] font-black uppercase tracking-wider text-ink/50">
            Accessibility
          </p>
          <p className="mt-2 text-xs font-medium leading-relaxed text-ink/60">
            Every input has a label. Errors use role=&quot;alert&quot; and aria-describedby.
            Invalid fields set aria-invalid.
          </p>
        </div>
      </aside>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Textarea                                                                  */
/* -------------------------------------------------------------------------- */

function TextareaPreview({ motion }: { motion: boolean }) {
  const [note, setNote] = useState(
    "Deliver the cinnamon gift pack before Friday. Call Nimal at +94 77 123 4567."
  );
  const [bio, setBio] = useState("");
  const [error, setError] = useState(false);
  const areaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const element = areaRef.current;
    if (!element) return;
    element.style.height = "auto";
    element.style.height = `${Math.max(112, element.scrollHeight)}px`;
  }, [note]);

  return (
    <div className="grid gap-5 md:grid-cols-2">
      <div className="space-y-1.5">
        <div className="flex items-baseline justify-between gap-3">
          <label htmlFor="sero-delivery-note" className={labelClass}>
            Delivery note
          </label>
          <fm.span
            key={error ? "error" : note.length > 140 ? "warn" : "ok"}
            initial={motion ? { opacity: 0, y: -4, scale: 0.92 } : false}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: "spring", stiffness: 460, damping: 22, duration: motion ? undefined : 0 }}
            className={`font-mono text-[10px] font-bold ${
              error ? "text-red-700" : note.length > 140 ? "text-amber-700" : "text-ink/45"
            }`}
          >
            {note.length} / 140
          </fm.span>
        </div>
        <textarea
          ref={areaRef}
          id="sero-delivery-note"
          value={note}
          onChange={(event) => {
            setNote(event.target.value);
            setError(false);
          }}
          rows={3}
          aria-invalid={error}
          aria-describedby={error ? "sero-delivery-note-error" : "sero-delivery-note-help"}
          className={`${inputClass} resize-none overflow-hidden leading-relaxed ${
            error ? "border-red-700" : ""
          }`}
        />
        <AnimatePresence mode="wait" initial={false}>
          {error ? (
            <fm.div
              key="error"
              initial={motion ? { opacity: 0, y: -4, x: 0 } : false}
              animate={{ opacity: 1, y: 0, x: motion ? [0, -4, 4, -2, 0] : 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: motion ? 0.24 : 0 }}
            >
              <FieldError id="sero-delivery-note-error">
                Delivery notes must be 140 characters or fewer.
              </FieldError>
            </fm.div>
          ) : (
            <fm.p
              key="help"
              id="sero-delivery-note-help"
              initial={motion ? { opacity: 0, y: -4 } : false}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: motion ? 0.2 : 0 }}
              className="text-xs font-medium text-ink/55"
            >
              Auto-grows as you type. The counter turns amber over the limit.
            </fm.p>
          )}
        </AnimatePresence>
        <div className="flex flex-wrap gap-2 pt-1">
          <button
            type="button"
            onClick={() => setError(note.length > 140)}
            className="border-2 border-ink bg-white px-2.5 py-1 font-mono text-[10px] font-black uppercase shadow-[2px_2px_0_0_#0a0a0a] transition active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
          >
            Validate
          </button>
          <button
            type="button"
            onClick={() => {
              setNote(
                "Deliver the cinnamon gift pack before Friday. Call Nimal at +94 77 123 4567. Leave it with the front desk if nobody answers the door."
              );
              setError(false);
            }}
            className="border-2 border-ink bg-white px-2.5 py-1 font-mono text-[10px] font-black uppercase transition hover:bg-paper"
          >
            Fill long text
          </button>
          <button
            type="button"
            onClick={() => {
              setNote("");
              setError(false);
            }}
            className="border-2 border-ink bg-white px-2.5 py-1 font-mono text-[10px] font-black uppercase transition hover:bg-paper"
          >
            Clear
          </button>
        </div>
      </div>

      <div className="space-y-5">
        <div className="space-y-1.5">
          <label htmlFor="sero-bio" className={labelClass}>
            Short bio <span className="normal-case text-ink/40">(optional)</span>
          </label>
          <textarea
            id="sero-bio"
            value={bio}
            onChange={(event) => setBio(event.target.value)}
            rows={3}
            placeholder="Tell customers what you make in Colombo..."
            className={`${inputClass} resize-y leading-relaxed`}
          />
          <p className="text-xs font-medium text-ink/55">
            Fixed height with vertical resize. Placeholder uses muted ink.
          </p>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="sero-sinhala-note" className={labelClass}>
            Sinhala note
          </label>
          <textarea
            id="sero-sinhala-note"
            lang="si"
            rows={2}
            defaultValue="කොළඹ නගරයට ඇතුළත් කිරීම සඳහා භාණ්ඩය ලබන සිකුරාදාට පෙර බෙදාහැරිය යුතුය."
            className="w-full resize-y border-2 border-ink bg-white px-3 py-2 font-sinhala text-base font-medium leading-[1.8] text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          />
          <p className="text-xs font-medium text-ink/55">
            Sinhala text keeps relaxed line-height and is never uppercased.
          </p>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="sero-disabled-note" className={labelClass}>
            Archived note
          </label>
          <textarea
            id="sero-disabled-note"
            disabled
            rows={2}
            defaultValue="This note is locked because the order was delivered."
            className={`${inputClass} resize-none leading-relaxed`}
          />
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Checkbox                                                                  */
/* -------------------------------------------------------------------------- */

const channels = ["Product updates", "Security alerts", "Localization news"];

function CheckboxPreview({ motion }: { motion: boolean }) {
  const [channelsSelected, setChannelsSelected] = useState<string[]>([
    "Product updates",
    "Security alerts",
  ]);
  const [plan, setPlan] = useState("pro");
  const allRef = useRef<HTMLInputElement>(null);
  const allSelected = channelsSelected.length === channels.length;
  const someSelected = channelsSelected.length > 0 && !allSelected;

  useEffect(() => {
    if (allRef.current) allRef.current.indeterminate = someSelected;
  }, [someSelected]);

  function toggleChannel(name: string) {
    setChannelsSelected((current) =>
      current.includes(name) ? current.filter((item) => item !== name) : [...current, name]
    );
  }

  return (
    <div className="grid gap-5 md:grid-cols-2">
      <div className="border-2 border-ink bg-white p-4 shadow-[4px_4px_0_0_#0a0a0a]">
        <p className="font-mono text-[10px] font-black uppercase tracking-wider text-ink/60">
          Group with select-all
        </p>
        <label className="mt-3 flex cursor-pointer items-center gap-2.5 border-b-2 border-ink/10 pb-3 text-sm font-black">
          <input
            ref={allRef}
            type="checkbox"
            checked={allSelected}
            onChange={() =>
              setChannelsSelected(allSelected ? [] : [...channels])
            }
            className="h-4 w-4 accent-[#0a0a0a]"
          />
          Email notifications
          <fm.span
            key={channelsSelected.length}
            initial={motion ? { opacity: 0, scale: 0.7, y: -4 } : false}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 480, damping: 20, duration: motion ? undefined : 0 }}
            className="ml-auto font-mono text-[10px] font-bold text-ink/45"
          >
            {channelsSelected.length}/{channels.length}
          </fm.span>
        </label>
        <div className="mt-3 space-y-2.5 pl-1">
          {channels.map((channel) => {
            const checked = channelsSelected.includes(channel);
            return (
              <fm.label
                key={channel}
                animate={motion ? { x: checked ? 4 : 0 } : { x: 0 }}
                transition={{ type: "spring", stiffness: 400, damping: 26, duration: motion ? undefined : 0 }}
                className={`flex cursor-pointer items-center gap-2.5 text-sm font-bold ${
                  checked ? "text-ink" : "text-ink/55"
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleChannel(channel)}
                  className="h-4 w-4 accent-[#0a0a0a]"
                />
                {channel}
              </fm.label>
            );
          })}
        </div>
        <div className="mt-4 flex flex-wrap gap-4 border-t-2 border-ink/10 pt-3">
          <label className="flex cursor-default items-center gap-2 text-xs font-bold text-ink/40">
            <input type="checkbox" checked disabled className="h-4 w-4 accent-[#0a0a0a]" />
            Locked checked
          </label>
          <label className="flex cursor-default items-center gap-2 text-xs font-bold text-ink/40">
            <input type="checkbox" disabled className="h-4 w-4 accent-[#0a0a0a]" />
            Locked unchecked
          </label>
        </div>
      </div>

      <div className="space-y-4">
        <div className="border-2 border-ink bg-paper p-4 shadow-[4px_4px_0_0_#0a0a0a]">
          <p className="font-mono text-[10px] font-black uppercase tracking-wider text-ink/60">
            Card-style options
          </p>
          <div className="mt-3 space-y-2.5">
            {[
              { id: "starter", title: "Starter", desc: "One project, community support." },
              { id: "pro", title: "Pro", desc: "Unlimited projects, priority email support." },
            ].map((option) => {
              const checked = plan === option.id;
              return (
                <fm.label
                  key={option.id}
                  layout
                  animate={
                    motion
                      ? { scale: checked ? 1 : 0.98, y: checked ? -2 : 0 }
                      : { scale: 1, y: 0 }
                  }
                  whileTap={motion ? { scale: 0.97 } : undefined}
                  transition={{ type: "spring", stiffness: 420, damping: 24, duration: motion ? undefined : 0 }}
                  className={`flex cursor-pointer items-start gap-3 border-2 border-ink p-3 ${
                    checked ? "bg-saffron shadow-[3px_3px_0_0_#0a0a0a]" : "bg-white hover:bg-paper"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => setPlan(option.id)}
                    className="mt-0.5 h-4 w-4 accent-[#0a0a0a]"
                  />
                  <span>
                    <span className="block text-sm font-black">{option.title}</span>
                    <span className="mt-0.5 block text-xs font-medium text-ink/65">{option.desc}</span>
                  </span>
                </fm.label>
              );
            })}
          </div>
        </div>

        <div className="border-2 border-ink bg-sky-200 p-4 shadow-[4px_4px_0_0_#0a0a0a]">
          <p className="font-mono text-[10px] font-black uppercase tracking-wider">Native inputs</p>
          <p className="mt-2 text-xs font-bold leading-relaxed text-ink/75">
            Checkbox and CheckboxGroup wrap native inputs, so Space toggles, labels are clickable,
            and the indeterminate state is announced by the browser.
          </p>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  OTP Input                                                                 */
/* -------------------------------------------------------------------------- */

function OtpDemo({
  length,
  demoCode,
  allowMask = false,
  motion,
}: {
  length: number;
  demoCode: string;
  allowMask?: boolean;
  motion: boolean;
}) {
  const [digits, setDigits] = useState<string[]>(() => Array(length).fill(""));
  const [masked, setMasked] = useState(false);
  const [status, setStatus] = useState<"idle" | "verifying" | "verified" | "error">("idle");
  const inputs = useRef<Array<HTMLInputElement | null>>([]);

  const code = digits.join("");

  function setDigit(index: number, value: string) {
    setDigits((current) => {
      const next = [...current];
      next[index] = value;
      return next;
    });
    setStatus("idle");
  }

  function handleChange(index: number, event: ChangeEvent<HTMLInputElement>) {
    const value = event.target.value.replace(/\D/g, "").slice(-1);
    if (!value) {
      setDigit(index, "");
      return;
    }
    setDigit(index, value);
    if (index < length - 1) inputs.current[index + 1]?.focus();
  }

  function handleKeyDown(index: number, event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Backspace" && !digits[index] && index > 0) {
      event.preventDefault();
      setDigit(index - 1, "");
      inputs.current[index - 1]?.focus();
    }
    if (event.key === "ArrowLeft" && index > 0) {
      event.preventDefault();
      inputs.current[index - 1]?.focus();
    }
    if (event.key === "ArrowRight" && index < length - 1) {
      event.preventDefault();
      inputs.current[index + 1]?.focus();
    }
  }

  function handlePaste(event: ClipboardEvent<HTMLInputElement>) {
    event.preventDefault();
    const pasted = event.clipboardData.getData("text").replace(/\D/g, "").slice(0, length);
    if (!pasted) return;
    const next = Array(length).fill("");
    pasted.split("").forEach((char, index) => {
      next[index] = char;
    });
    setDigits(next);
    setStatus("idle");
    inputs.current[Math.min(pasted.length, length) - 1]?.focus();
  }

  function verify() {
    if (code.length < length) {
      setStatus("error");
      return;
    }
    setStatus("verifying");
    window.setTimeout(() => {
      setStatus(code === demoCode ? "verified" : "error");
    }, 650);
  }

  function reset() {
    setDigits(Array(length).fill(""));
    setStatus("idle");
    inputs.current[0]?.focus();
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <p className="font-mono text-[10px] font-black uppercase tracking-wider text-ink/60">
          {length}-digit code
        </p>
        {allowMask && (
          <button
            type="button"
            onClick={() => setMasked((value) => !value)}
            className="inline-flex items-center gap-1 border-2 border-ink bg-white px-2 py-0.5 font-mono text-[10px] font-black uppercase"
          >
            {masked ? <Eye className="h-3 w-3" aria-hidden /> : <EyeOff className="h-3 w-3" aria-hidden />}
            {masked ? "Show" : "Mask"}
          </button>
        )}
      </div>

      <fm.div
        key={status === "error" ? "otp-error" : "otp-normal"}
        className="flex flex-wrap gap-2"
        role="group"
        aria-label={`${length}-digit one-time code`}
        animate={
          motion && status === "error"
            ? { x: [0, -7, 7, -4, 4, 0] }
            : { x: 0 }
        }
        transition={{ duration: motion ? 0.36 : 0 }}
      >
        {digits.map((digit, index) => (
          <fm.input
            key={index}
            ref={(element) => {
              inputs.current[index] = element;
            }}
            value={digit}
            onChange={(event) => handleChange(index, event)}
            onKeyDown={(event) => handleKeyDown(index, event)}
            onPaste={handlePaste}
            type={masked ? "password" : "text"}
            inputMode="numeric"
            autoComplete={index === 0 ? "one-time-code" : "off"}
            aria-label={`Digit ${index + 1} of ${length}`}
            aria-invalid={status === "error"}
            maxLength={1}
            animate={
              motion
                ? {
                    scale: status === "verified" ? 1.06 : digit ? 1.03 : 1,
                    y: status === "verified" ? -2 : 0,
                  }
                : { scale: 1, y: 0 }
            }
            whileFocus={motion ? { scale: 1.08, y: -3 } : undefined}
            whileTap={motion ? { scale: 0.94 } : undefined}
            transition={{ type: "spring", stiffness: 460, damping: 22, duration: motion ? undefined : 0 }}
            className={`h-12 w-10 border-2 border-ink bg-white text-center font-mono text-lg font-black text-ink transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sm:h-14 sm:w-12 ${
              status === "error"
                ? "border-red-700 bg-rose-100"
                : status === "verified"
                  ? "bg-emerald-200"
                  : "focus:bg-saffron"
            }`}
          />
        ))}
      </fm.div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={verify}
          disabled={status === "verifying"}
          className="inline-flex items-center gap-1.5 border-2 border-ink bg-ink px-3 py-1.5 font-mono text-[11px] font-black uppercase text-paper shadow-[2px_2px_0_0_#ffb703] transition active:translate-x-[2px] active:translate-y-[2px] active:shadow-none disabled:opacity-70"
        >
          {status === "verifying" && <LoaderCircle className="h-3.5 w-3.5 animate-spin" aria-hidden />}
          {status === "verifying" ? "Verifying..." : "Verify code"}
        </button>
        <button
          type="button"
          onClick={reset}
          className="border-2 border-ink bg-white px-3 py-1.5 font-mono text-[11px] font-black uppercase transition hover:bg-paper"
        >
          Reset
        </button>
        <span className="font-mono text-[10px] font-bold text-ink/45">
          Demo code: {demoCode}
        </span>
      </div>

      <div aria-live="polite" className="min-h-5">
        <AnimatePresence mode="wait" initial={false}>
          <fm.p
            key={status}
            initial={motion ? { opacity: 0, y: 4 } : false}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: motion ? 0.18 : 0 }}
            className={`flex items-center gap-1.5 text-xs font-bold ${
              status === "error"
                ? "text-red-700"
                : status === "verified"
                  ? "text-emerald-700"
                  : "text-ink/50"
            }`}
          >
            {status === "error" && (
              <>
                <AlertCircle className="h-3.5 w-3.5" aria-hidden /> That code is incorrect. Try {demoCode}.
              </>
            )}
            {status === "verified" && (
              <>
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden /> Code verified. You can continue.
              </>
            )}
            {status === "idle" && "Paste a code anywhere in the group to fill it automatically."}
            {status === "verifying" && "Checking the code..."}
          </fm.p>
        </AnimatePresence>
      </div>
    </div>
  );
}

function OtpPreview({ motion }: { motion: boolean }) {
  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
      <div className="border-2 border-ink bg-white p-5 shadow-[4px_4px_0_0_#0a0a0a]">
        <div className="mb-4 flex items-center gap-2">
          <Smartphone className="h-5 w-5" aria-hidden />
          <div>
            <p className="text-sm font-black">Verify your mobile number</p>
            <p className="text-xs font-medium text-ink/55">Sent to +94 77 ••• 4567</p>
          </div>
        </div>
        <OtpDemo length={6} demoCode="123456" allowMask motion={motion} />
      </div>

      <div className="space-y-4">
        <div className="border-2 border-ink bg-amber-100 p-5 shadow-[4px_4px_0_0_#0a0a0a]">
          <OtpDemo length={4} demoCode="1234" motion={motion} />
        </div>
        <div className="border-2 border-ink bg-paper p-4">
          <p className="font-mono text-[10px] font-black uppercase tracking-wider text-ink/60">
            Built-in behavior
          </p>
          <ul className="mt-2 space-y-1.5 text-xs font-bold text-ink/75">
            <li className="flex items-center gap-2"><Check className="h-3.5 w-3.5" aria-hidden /> Auto-advance and backspace navigation</li>
            <li className="flex items-center gap-2"><Check className="h-3.5 w-3.5" aria-hidden /> Paste fills every box</li>
            <li className="flex items-center gap-2"><Check className="h-3.5 w-3.5" aria-hidden /> Numeric keyboard on mobile</li>
            <li className="flex items-center gap-2"><Check className="h-3.5 w-3.5" aria-hidden /> Optional masking and error state</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  File Drop Zone                                                            */
/* -------------------------------------------------------------------------- */

type DropFile = {
  id: string;
  name: string;
  size: number;
  status: "uploading" | "done" | "error";
  progress: number;
  error?: string;
};

const MAX_FILE_SIZE = 5 * 1024 * 1024;

function formatBytes(bytes: number) {
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  if (bytes >= 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${bytes} B`;
}

function FileDropZonePreview({ motion }: { motion: boolean }) {
  const [files, setFiles] = useState<DropFile[]>([
    { id: "sample-1", name: "brand-guide.pdf", size: 1_240_000, status: "done", progress: 100 },
  ]);
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const hasUploading = files.some((file) => file.status === "uploading");

  useEffect(() => {
    if (!hasUploading) return;
    const timer = window.setInterval(() => {
      setFiles((current) =>
        current.map((file) => {
          if (file.status !== "uploading") return file;
          const next = Math.min(100, file.progress + 14);
          return next >= 100
            ? { ...file, progress: 100, status: "done" }
            : { ...file, progress: next };
        })
      );
    }, 220);
    return () => window.clearInterval(timer);
  }, [hasUploading]);

  function addFiles(incoming: FileList | File[]) {
    const list = Array.from(incoming);
    if (!list.length) return;

    const nextFiles: DropFile[] = list.map((file) => {
      const tooLarge = file.size > MAX_FILE_SIZE;
      const badType = file.type && !["application/pdf", "image/png", "image/jpeg", "application/zip"].includes(file.type);
      if (tooLarge || badType) {
        return {
          id: `${file.name}-${file.size}-${Math.random()}`,
          name: file.name,
          size: file.size,
          status: "error",
          progress: 0,
          error: tooLarge ? "Exceeds the 5 MB limit." : "Unsupported file type.",
        };
      }
      return {
        id: `${file.name}-${file.size}-${Math.random()}`,
        name: file.name,
        size: file.size,
        status: "uploading",
        progress: 0,
      };
    });

    setFiles((current) => [...nextFiles, ...current]);
  }

  function handleDrop(event: DragEvent<HTMLButtonElement>) {
    event.preventDefault();
    setDragging(false);
    addFiles(event.dataTransfer.files);
  }

  function removeFile(id: string) {
    setFiles((current) => current.filter((file) => file.id !== id));
  }

  function simulateRejected() {
    setFiles((current) => [
      {
        id: `rejected-${Date.now()}`,
        name: "print-catalogue.pdf",
        size: 8_400_000,
        status: "error",
        progress: 0,
        error: "Exceeds the 5 MB limit.",
      },
      ...current,
    ]);
  }

  return (
    <div className="space-y-4">
      <input
        ref={inputRef}
        id="sero-file-drop"
        type="file"
        multiple
        accept=".pdf,.png,.jpg,.jpeg,.zip"
        className="sr-only"
        onChange={(event) => {
          if (event.target.files) addFiles(event.target.files);
          event.target.value = "";
        }}
      />
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        onDragEnter={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        className={`flex w-full flex-col items-center justify-center gap-2 border-2 border-dashed px-6 py-8 text-center transition ${
          dragging
            ? "border-ink bg-saffron shadow-[4px_4px_0_0_#0a0a0a]"
            : "border-ink/45 bg-paper hover:border-ink hover:bg-white"
        }`}
      >
        <fm.span
          animate={
            motion
              ? dragging
                ? { y: -6, scale: 1.12, rotate: -4 }
                : { y: 0, scale: 1, rotate: 0 }
              : { y: 0, scale: 1, rotate: 0 }
          }
          transition={{ type: "spring", stiffness: 420, damping: 18, duration: motion ? undefined : 0 }}
          className="grid h-12 w-12 place-items-center border-2 border-ink bg-white shadow-[3px_3px_0_0_#0a0a0a]"
        >
          <Upload className="h-5 w-5" aria-hidden />
        </fm.span>
        <span className="text-sm font-black">
          {dragging ? "Drop files to upload" : "Drag files here or click to browse"}
        </span>
        <span className="font-mono text-[10px] font-bold text-ink/50">
          PDF, PNG, JPG, or ZIP · up to 5 MB each
        </span>
      </button>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={simulateRejected}
          className="border-2 border-ink bg-white px-3 py-1.5 font-mono text-[10px] font-black uppercase shadow-[2px_2px_0_0_#0a0a0a] transition active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
        >
          Simulate oversized file
        </button>
        <span className="font-mono text-[10px] font-bold text-ink/45">
          Uploads are simulated locally. No file leaves this page.
        </span>
      </div>

      <ul className="space-y-2" aria-label="Selected files">
        <AnimatePresence initial={false}>
          {files.map((file) => (
            <fm.li
              key={file.id}
              layout
              initial={motion ? { opacity: 0, y: -10, scale: 0.98 } : false}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={motion ? { opacity: 0, x: 18, scale: 0.96 } : { opacity: 0 }}
              transition={{ type: "spring", stiffness: 420, damping: 28, duration: motion ? undefined : 0 }}
              className={`flex items-center gap-3 border-2 border-ink p-3 ${
                file.status === "error" ? "bg-rose-100" : "bg-white"
              }`}
            >
              <span className="grid h-9 w-9 shrink-0 place-items-center border-2 border-ink bg-paper">
                {file.status === "error" ? (
                  <AlertCircle className="h-4 w-4 text-red-700" aria-hidden />
                ) : file.status === "done" ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-700" aria-hidden />
                ) : (
                  <FileText className="h-4 w-4" aria-hidden />
                )}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="truncate text-xs font-black">{file.name}</p>
                  <span className="font-mono text-[10px] font-bold text-ink/50">
                    {formatBytes(file.size)}
                  </span>
                </div>
                {file.status === "uploading" && (
                  <div className="mt-1.5 h-2 w-full overflow-hidden border border-ink bg-paper">
                    <fm.div
                      animate={{ width: `${file.progress}%` }}
                      transition={{ duration: motion ? 0.24 : 0 }}
                      className="h-full bg-sky-400"
                    />
                  </div>
                )}
                {file.status === "done" && (
                  <p className="mt-0.5 font-mono text-[10px] font-bold text-emerald-700">Uploaded</p>
                )}
                {file.status === "error" && (
                  <p className="mt-0.5 text-[11px] font-bold text-red-700">{file.error}</p>
                )}
              </div>
              <button
                type="button"
                onClick={() => removeFile(file.id)}
                aria-label={`Remove ${file.name}`}
                className="grid h-7 w-7 shrink-0 place-items-center border-2 border-ink bg-white transition hover:bg-rose-200"
              >
                <X className="h-3.5 w-3.5" aria-hidden />
              </button>
            </fm.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Image Upload                                                              */
/* -------------------------------------------------------------------------- */

type UploadImage = {
  id: string;
  name: string;
  url: string;
  isBlob: boolean;
};

function sampleImage(label: string, from: string, to: string, accent: string) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="400" viewBox="0 0 640 400">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="${from}"/>
        <stop offset="1" stop-color="${to}"/>
      </linearGradient>
    </defs>
    <rect width="640" height="400" fill="url(#g)"/>
    <circle cx="520" cy="80" r="110" fill="${accent}" opacity="0.75"/>
    <path d="M0 320 Q160 220 320 300 T640 260 V400 H0 Z" fill="#0a0a0a" opacity="0.14"/>
    <rect x="36" y="36" width="260" height="56" fill="#fffdf5" stroke="#0a0a0a" stroke-width="4"/>
    <text x="56" y="74" font-family="monospace" font-size="24" font-weight="700" fill="#0a0a0a">${label}</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

const sampleAvatar = sampleImage("KP", "#ffb703", "#ff8fab", "#fffdf5");
const sampleCover = sampleImage("CEYLON / 2026", "#38bdf8", "#04a3a0", "#c9f24a");
const sampleGallery = [
  { id: "g1", name: "tea-pack.svg", url: sampleImage("TEA PACK", "#fde68a", "#fb923c", "#ff5e5b"), isBlob: false },
  { id: "g2", name: "cinnamon.svg", url: sampleImage("CINNAMON", "#bbf7d0", "#34d399", "#ffb703"), isBlob: false },
  { id: "g3", name: "spice-box.svg", url: sampleImage("SPICE BOX", "#ddd6fe", "#a78bfa", "#ff5e5b"), isBlob: false },
];

function ImageUploadPreview({ motion }: { motion: boolean }) {
  const [avatar, setAvatar] = useState<string>(sampleAvatar);
  const [avatarBusy, setAvatarBusy] = useState(false);
  const [cover, setCover] = useState<string>(sampleCover);
  const [gallery, setGallery] = useState<UploadImage[]>(sampleGallery);
  const [error, setError] = useState<string | null>(null);
  const avatarInput = useRef<HTMLInputElement>(null);
  const coverInput = useRef<HTMLInputElement>(null);
  const galleryInput = useRef<HTMLInputElement>(null);
  const blobUrls = useRef<Set<string>>(new Set());

  useEffect(() => {
    const urls = blobUrls.current;
    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, []);

  function selectImage(event: ChangeEvent<HTMLInputElement>, target: "avatar" | "cover" | "gallery") {
    const files = Array.from(event.target.files ?? []);
    event.target.value = "";
    if (!files.length) return;
    setError(null);

    if (target === "gallery") {
      const valid = files.filter((file) => file.type.startsWith("image/") && file.size <= 4 * 1024 * 1024);
      if (valid.length !== files.length) {
        setError("Only images up to 4 MB can be added. Other files were skipped.");
      }
      const added = valid.map((file) => {
        const url = URL.createObjectURL(file);
        blobUrls.current.add(url);
        return { id: `${file.name}-${Date.now()}-${Math.random()}`, name: file.name, url, isBlob: true };
      });
      setGallery((current) => [...current, ...added]);
      return;
    }

    const file = files[0];
    if (!file.type.startsWith("image/") || file.size > 4 * 1024 * 1024) {
      setError("Choose an image under 4 MB.");
      return;
    }
    const url = URL.createObjectURL(file);
    blobUrls.current.add(url);
    if (target === "avatar") {
      setAvatarBusy(true);
      window.setTimeout(() => {
        setAvatar(url);
        setAvatarBusy(false);
      }, 500);
    } else {
      setCover(url);
    }
  }

  function removeGalleryImage(id: string) {
    setGallery((current) => {
      const target = current.find((image) => image.id === id);
      if (target?.isBlob) {
        URL.revokeObjectURL(target.url);
        blobUrls.current.delete(target.url);
      }
      return current.filter((image) => image.id !== id);
    });
  }

  return (
    <div className="space-y-5">
      <input
        ref={avatarInput}
        type="file"
        accept="image/*"
        className="sr-only"
        onChange={(event) => selectImage(event, "avatar")}
      />
      <input
        ref={coverInput}
        type="file"
        accept="image/*"
        className="sr-only"
        onChange={(event) => selectImage(event, "cover")}
      />
      <input
        ref={galleryInput}
        type="file"
        accept="image/*"
        multiple
        className="sr-only"
        onChange={(event) => selectImage(event, "gallery")}
      />

      <div className="grid gap-5 md:grid-cols-[15rem_minmax(0,1fr)]">
        <div className="border-2 border-ink bg-white p-4 shadow-[4px_4px_0_0_#0a0a0a]">
          <p className="font-mono text-[10px] font-black uppercase tracking-wider text-ink/60">
            Avatar upload
          </p>
          <div className="mt-4 flex flex-col items-center gap-3">
            <div className="relative">
              <fm.div
                key={avatar}
                role="img"
                aria-label="Avatar preview"
                initial={motion ? { opacity: 0.35, scale: 0.9, rotate: -3 } : false}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 320, damping: 24, duration: motion ? undefined : 0 }}
                className="h-28 w-28 rounded-full border-2 border-ink bg-cover bg-center shadow-[4px_4px_0_0_#0a0a0a]"
                style={{ backgroundImage: `url("${avatar}")` }}
              />
              <AnimatePresence>
                {avatarBusy && (
                  <fm.span
                    initial={motion ? { opacity: 0, scale: 0.85 } : false}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.85 }}
                    transition={{ duration: motion ? 0.18 : 0 }}
                    className="absolute inset-0 grid place-items-center rounded-full bg-ink/60"
                  >
                    <LoaderCircle className="h-6 w-6 animate-spin text-paper" aria-hidden />
                  </fm.span>
                )}
              </AnimatePresence>
            </div>
            <div className="flex flex-wrap justify-center gap-2">
              <button
                type="button"
                onClick={() => avatarInput.current?.click()}
                className="border-2 border-ink bg-saffron px-2.5 py-1 font-mono text-[10px] font-black uppercase shadow-[2px_2px_0_0_#0a0a0a] transition active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
              >
                {avatarBusy ? "Uploading..." : "Change photo"}
              </button>
              <button
                type="button"
                onClick={() => setAvatar(sampleAvatar)}
                className="border-2 border-ink bg-white px-2.5 py-1 font-mono text-[10px] font-black uppercase transition hover:bg-paper"
              >
                Reset
              </button>
            </div>
            <p className="text-center text-[11px] font-medium text-ink/55">
              Square image, at least 256 × 256 px.
            </p>
          </div>
        </div>

        <div className="border-2 border-ink bg-white p-4 shadow-[4px_4px_0_0_#0a0a0a]">
          <div className="flex items-center justify-between gap-3">
            <p className="font-mono text-[10px] font-black uppercase tracking-wider text-ink/60">
              Cover image
            </p>
            <button
              type="button"
              onClick={() => coverInput.current?.click()}
              className="inline-flex items-center gap-1.5 border-2 border-ink bg-white px-2.5 py-1 font-mono text-[10px] font-black uppercase shadow-[2px_2px_0_0_#0a0a0a] transition hover:bg-sky-200 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
            >
              <Upload className="h-3 w-3" aria-hidden /> Replace
            </button>
          </div>
          <fm.div
            key={cover}
            role="img"
            aria-label="Cover image preview"
            initial={motion ? { opacity: 0.35, scale: 0.97 } : false}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 320, damping: 26, duration: motion ? undefined : 0 }}
            className="mt-3 aspect-[16/9] w-full border-2 border-ink bg-cover bg-center"
            style={{ backgroundImage: `url("${cover}")` }}
          />
          <p className="mt-2 text-[11px] font-medium text-ink/55">
            Recommended 1600 × 900 px. Shown at 16:9 and cropped from the centre.
          </p>
        </div>
      </div>

      <AnimatePresence>
        {error && (
          <fm.p
            role="alert"
            initial={motion ? { opacity: 0, y: -6, height: 0 } : false}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -6, height: 0 }}
            transition={{ duration: motion ? 0.2 : 0 }}
            className="flex items-center gap-1.5 overflow-hidden border-2 border-ink bg-rose-100 px-3 py-2 text-xs font-bold text-red-800"
          >
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden /> {error}
          </fm.p>
        )}
      </AnimatePresence>

      <div className="border-2 border-ink bg-paper p-4 shadow-[4px_4px_0_0_#0a0a0a]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-mono text-[10px] font-black uppercase tracking-wider text-ink/60">
              Gallery upload
            </p>
            <p className="text-xs font-medium text-ink/55">
              {gallery.length} image{gallery.length === 1 ? "" : "s"} · remove or add more locally
            </p>
          </div>
          <button
            type="button"
            onClick={() => galleryInput.current?.click()}
            className="inline-flex items-center gap-1.5 border-2 border-ink bg-white px-3 py-1.5 font-mono text-[10px] font-black uppercase shadow-[2px_2px_0_0_#0a0a0a] transition hover:bg-lime active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
          >
            <ImageIcon className="h-3.5 w-3.5" aria-hidden /> Add images
          </button>
        </div>

        <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
          <AnimatePresence initial={false}>
            {gallery.map((image) => (
              <fm.li
                key={image.id}
                layout
                initial={motion ? { opacity: 0, scale: 0.9, y: 10 } : false}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={motion ? { opacity: 0, scale: 0.85 } : { opacity: 0 }}
                transition={{ type: "spring", stiffness: 380, damping: 26, duration: motion ? undefined : 0 }}
                className="group relative overflow-hidden border-2 border-ink bg-white shadow-[3px_3px_0_0_#0a0a0a]"
              >
                <div
                  role="img"
                  aria-label={image.name}
                  className="aspect-[4/3] w-full bg-cover bg-center"
                  style={{ backgroundImage: `url("${image.url}")` }}
                />
                <div className="flex items-center justify-between gap-2 border-t-2 border-ink px-2 py-1.5">
                  <span className="truncate font-mono text-[9px] font-bold text-ink/60">
                    {image.name}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeGalleryImage(image.id)}
                    aria-label={`Remove ${image.name}`}
                    className="grid h-5 w-5 shrink-0 place-items-center border border-ink bg-white transition hover:bg-rose-200"
                  >
                    <Trash2 className="h-3 w-3" aria-hidden />
                  </button>
                </div>
              </fm.li>
            ))}
          </AnimatePresence>
          <fm.li layout className="list-none">
            <button
              type="button"
              onClick={() => galleryInput.current?.click()}
              className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-1.5 border-2 border-dashed border-ink/50 bg-white/60 text-ink/60 transition hover:border-ink hover:bg-white hover:text-ink"
            >
              <ImageIcon className="h-5 w-5" aria-hidden />
              <span className="font-mono text-[10px] font-black uppercase">Add image</span>
            </button>
          </fm.li>
        </ul>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Sign In Form                                                              */
/* -------------------------------------------------------------------------- */

const DEMO_EMAIL = "demo@seroui.dev";
const DEMO_PASSWORD = "sero1234";

type SignInTone = "error" | "success" | "info";
type SignInStatus = "idle" | "submitting" | "success" | "error";

type SignInAlert = {
  id: number;
  tone: SignInTone;
  title: string;
  message: string;
};

function SignInFormPreview({ motion }: { motion: boolean }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [status, setStatus] = useState<SignInStatus>("idle");
  const [alert, setAlert] = useState<SignInAlert | null>(null);
  const alertSeq = useRef(0);
  const timeoutRef = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current);
    },
    []
  );

  function nextAlert(tone: SignInTone, title: string, message: string) {
    alertSeq.current += 1;
    setAlert({ id: alertSeq.current, tone, title, message });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;

    const nextErrors: { email?: string; password?: string } = {};
    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      nextErrors.email = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = "Enter a valid email address, for example demo@seroui.dev.";
    }
    if (!password) {
      nextErrors.password = "Password is required.";
    } else if (password.length < 8) {
      nextErrors.password = "Password must be at least 8 characters.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus("error");
      nextAlert(
        "error",
        "Check the highlighted fields",
        "Fix the validation errors above, then try signing in again."
      );
      return;
    }

    setStatus("submitting");
    setAlert(null);
    timeoutRef.current = window.setTimeout(() => {
      if (trimmedEmail.toLowerCase() === DEMO_EMAIL && password === DEMO_PASSWORD) {
        setStatus("success");
        nextAlert(
          "success",
          "Signed in successfully",
          `Welcome back, ${trimmedEmail}. This demo does not create a session or store credentials.`
        );
      } else {
        setStatus("error");
        nextAlert(
          "error",
          "Sign in failed",
          "Incorrect email or password. Use the demo credentials or reset the fields and try again."
        );
      }
    }, 1100);
  }

  function handleForgotPassword() {
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setStatus("error");
      setErrors((current) => ({
        ...current,
        email: "Enter a valid email address before requesting a reset link.",
      }));
      nextAlert(
        "error",
        "Email needed for reset",
        "Type your email address first so we know where a reset link would go."
      );
      return;
    }
    nextAlert(
      "info",
      "Password reset requested",
      `If an account exists for ${trimmedEmail}, a reset link would be sent. No email is sent from this demo.`
    );
  }

  function fillDemoCredentials() {
    if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current);
    setEmail(DEMO_EMAIL);
    setPassword(DEMO_PASSWORD);
    setErrors({});
    setStatus("idle");
    nextAlert(
      "info",
      "Demo credentials filled",
      "Submit the form to see the loading state and success alert."
    );
  }

  function resetToSignIn() {
    if (timeoutRef.current !== null) window.clearTimeout(timeoutRef.current);
    setEmail("");
    setPassword("");
    setErrors({});
    setAlert(null);
    setStatus("idle");
    setShowPassword(false);
  }

  const alertToneClass =
    alert?.tone === "success"
      ? "border-emerald-900 bg-emerald-100 text-emerald-950"
      : alert?.tone === "error"
        ? "border-red-900 bg-rose-100 text-red-950"
        : "border-sky-900 bg-sky-100 text-sky-950";

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_16rem]">
      <div className="border-2 border-ink bg-white shadow-[4px_4px_0_0_#0a0a0a]">
        <div className="flex items-center justify-between border-b-2 border-ink bg-saffron px-4 py-2.5">
          <p className="flex items-center gap-1.5 font-mono text-[11px] font-black uppercase tracking-wider">
            <LockKeyhole className="h-3.5 w-3.5" aria-hidden /> Account access
          </p>
          <span className="border border-ink bg-white px-1.5 py-0.5 font-mono text-[9px] font-black">
            DEMO ONLY
          </span>
        </div>

        <AnimatePresence mode="wait">
          {status === "success" ? (
            <fm.div
              key="signin-success"
              initial={motion ? { opacity: 0, scale: 0.96 } : false}
              animate={{ opacity: 1, scale: 1 }}
              exit={motion ? { opacity: 0, scale: 0.96 } : { opacity: 0 }}
              transition={{ type: "spring", stiffness: 360, damping: 24, duration: motion ? undefined : 0 }}
              className="space-y-4 p-6 text-center"
            >
              <fm.span
                initial={motion ? { scale: 0, rotate: -20 } : false}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 460, damping: 18, delay: motion ? 0.05 : 0 }}
                className="mx-auto grid h-14 w-14 place-items-center border-2 border-ink bg-emerald-300 shadow-[3px_3px_0_0_#0a0a0a]"
              >
                <Check className="h-7 w-7" aria-hidden />
              </fm.span>
              <div>
                <p className="text-lg font-black">You&apos;re signed in</p>
                <p className="mt-1 text-sm font-medium text-ink/65">
                  Signed in as {email.trim()}. No session or credentials are stored by this demo.
                </p>
              </div>
              <button
                type="button"
                onClick={resetToSignIn}
                className="inline-flex items-center gap-1.5 border-2 border-ink bg-white px-3 py-1.5 font-mono text-[11px] font-black uppercase shadow-[2px_2px_0_0_#0a0a0a] transition hover:bg-saffron active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden /> Back to sign in
              </button>
            </fm.div>
          ) : (
            <fm.form
              key="signin-form"
              noValidate
              onSubmit={handleSubmit}
              initial={motion ? { opacity: 0 } : false}
              animate={{ opacity: 1 }}
              exit={motion ? { opacity: 0 } : { opacity: 0 }}
              transition={{ duration: motion ? 0.2 : 0 }}
              className="space-y-4 p-5"
            >
              <AnimatePresence initial={false}>
                {alert && (
                  <fm.div
                    key={alert.id}
                    role={alert.tone === "error" ? "alert" : "status"}
                    aria-live={alert.tone === "error" ? "assertive" : "polite"}
                    initial={motion ? { opacity: 0, y: -8, x: 0 } : false}
                    animate={{
                      opacity: 1,
                      y: 0,
                      x: motion && alert.tone === "error" ? [0, -6, 6, -4, 4, 0] : 0,
                    }}
                    exit={motion ? { opacity: 0, y: -6 } : { opacity: 0 }}
                    transition={{ duration: motion ? 0.28 : 0, ease: "easeOut" }}
                    className={`flex items-start gap-2 border-2 px-3 py-2.5 text-xs font-bold ${alertToneClass}`}
                  >
                    {alert.tone === "success" ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                    ) : (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                    )}
                    <span>
                      <span className="block font-black">{alert.title}</span>
                      <span className="mt-0.5 block font-medium opacity-80">{alert.message}</span>
                    </span>
                  </fm.div>
                )}
              </AnimatePresence>

              <div className="space-y-1.5">
                <label htmlFor="sero-signin-email" className={labelClass}>
                  Email address
                </label>
                <div className="relative">
                  <Mail
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/45"
                    aria-hidden
                  />
                  <input
                    id="sero-signin-email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value);
                      setErrors((current) => ({ ...current, email: undefined }));
                    }}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "sero-signin-email-error" : "sero-signin-email-help"}
                    placeholder="you@example.com"
                    className={`${inputClass} pl-9`}
                  />
                </div>
                {errors.email ? (
                  <FieldError id="sero-signin-email-error">{errors.email}</FieldError>
                ) : (
                  <p id="sero-signin-email-help" className="text-xs font-medium text-ink/55">
                    Use the demo email to preview a successful sign in.
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label htmlFor="sero-signin-password" className={labelClass}>
                  Password
                </label>
                <div className="relative">
                  <input
                    id="sero-signin-password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    value={password}
                    onChange={(event) => {
                      setPassword(event.target.value);
                      setErrors((current) => ({ ...current, password: undefined }));
                    }}
                    aria-invalid={Boolean(errors.password)}
                    aria-describedby={
                      errors.password ? "sero-signin-password-error" : "sero-signin-password-help"
                    }
                    placeholder="At least 8 characters"
                    className={`${inputClass} pr-11`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((value) => !value)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    aria-pressed={showPassword}
                    className="absolute right-1.5 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center border-2 border-ink bg-paper text-ink transition hover:bg-saffron"
                  >
                    <fm.span
                      key={showPassword ? "hide" : "show"}
                      initial={motion ? { scale: 0.6, opacity: 0 } : false}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: motion ? 0.16 : 0 }}
                      className="grid place-items-center"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" aria-hidden />
                      ) : (
                        <Eye className="h-4 w-4" aria-hidden />
                      )}
                    </fm.span>
                  </button>
                </div>
                {errors.password ? (
                  <FieldError id="sero-signin-password-error">{errors.password}</FieldError>
                ) : (
                  <p id="sero-signin-password-help" className="text-xs font-medium text-ink/55">
                    Passwords stay in local component state only.
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="flex cursor-pointer items-center gap-2 text-xs font-bold text-ink/75">
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(event) => setRemember(event.target.checked)}
                    className="h-4 w-4 accent-[#0a0a0a]"
                  />
                  Remember me
                </label>
                <button
                  type="button"
                  onClick={handleForgotPassword}
                  className="font-mono text-[10px] font-black uppercase tracking-wider text-ink/65 underline decoration-2 underline-offset-2 transition hover:text-ink"
                >
                  Forgot password?
                </button>
              </div>

              <div className="space-y-2 border-t-2 border-ink/10 pt-4">
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="inline-flex w-full items-center justify-center gap-2 border-2 border-ink bg-saffron px-4 py-2.5 text-xs font-black uppercase shadow-[3px_3px_0_0_#0a0a0a] transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[5px_5px_0_0_#0a0a0a] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none disabled:cursor-wait disabled:opacity-70"
                >
                  {status === "submitting" && (
                    <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden />
                  )}
                  {status === "submitting" ? "Signing in..." : "Sign in"}
                </button>
                <button
                  type="button"
                  onClick={fillDemoCredentials}
                  className="inline-flex w-full items-center justify-center gap-1.5 border-2 border-ink bg-white px-4 py-2 font-mono text-[10px] font-black uppercase tracking-wider transition hover:bg-paper"
                >
                  <RefreshCw className="h-3.5 w-3.5" aria-hidden /> Fill demo credentials
                </button>
              </div>
            </fm.form>
          )}
        </AnimatePresence>
      </div>

      <aside className="space-y-3">
        <div className="border-2 border-ink bg-sky-200 p-4 shadow-[4px_4px_0_0_#0a0a0a]">
          <p className="font-mono text-[10px] font-black uppercase tracking-wider">Demo credentials</p>
          <dl className="mt-3 space-y-2 text-xs font-bold">
            <div>
              <dt className="font-mono text-[9px] uppercase tracking-wider text-ink/55">Email</dt>
              <dd className="mt-0.5 select-all font-mono">{DEMO_EMAIL}</dd>
            </div>
            <div>
              <dt className="font-mono text-[9px] uppercase tracking-wider text-ink/55">Password</dt>
              <dd className="mt-0.5 select-all font-mono">{DEMO_PASSWORD}</dd>
            </div>
          </dl>
          <p className="mt-3 text-[11px] font-medium leading-relaxed text-ink/70">
            Wrong credentials trigger the error alert. Invalid fields show inline messages first.
          </p>
        </div>
        <div className="border-2 border-ink bg-emerald-200 p-4 shadow-[4px_4px_0_0_#0a0a0a]">
          <p className="font-mono text-[10px] font-black uppercase tracking-wider">Alert states</p>
          <ul className="mt-2 space-y-1.5 text-xs font-bold text-ink/80">
            <li>Error — role=&quot;alert&quot;</li>
            <li>Success — role=&quot;status&quot;</li>
            <li>Info — role=&quot;status&quot;</li>
          </ul>
        </div>
        <div className="border-2 border-dashed border-ink/40 p-4">
          <p className="font-mono text-[10px] font-black uppercase tracking-wider text-ink/50">
            Frontend demo
          </p>
          <p className="mt-2 text-xs font-medium leading-relaxed text-ink/60">
            No network request is made. Real authentication needs a server, secure password
            hashing, and HttpOnly session cookies.
          </p>
        </div>
      </aside>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Configs                                                                   */
/* -------------------------------------------------------------------------- */

export const formsCatalog: Record<string, FormDocConfig> = {
  form: {
    title: "Form",
    description:
      "Composable form fields with labels, helper text, validation messages, loading submit state, and success feedback.",
    fileName: "FormDemo.tsx",
    mdName: "form.md",
    tsxCode: () => `import { Form, FormField, FormActions } from "@sero-ui/react";
import { Button, Input, Select } from "@sero-ui/react";

export function FormDemo() {
  return (
    <Form onSubmit={(values) => console.log(values)}>
      <FormField name="name" label="Project name" required>
        <Input placeholder="Kandy Craft Market" />
      </FormField>

      <FormField name="district" label="District">
        <Select
          options={["Colombo", "Kandy", "Galle", "Jaffna"]}
          defaultValue="Colombo"
        />
      </FormField>

      <FormField
        name="phone"
        label="Mobile number"
        prefix="+94"
        helper="Use a 9-digit Sri Lankan mobile number."
      >
        <Input inputMode="tel" autoComplete="tel-national" />
      </FormField>

      <FormActions>
        <Button type="submit" loading={isSubmitting}>Create project</Button>
        <Button type="button" variant="secondary">Clear</Button>
      </FormActions>
    </Form>
  );
}`,
    mdCode: () => `# Form - Sero UI Skill

## Parts
- Form: owns submit, pending, and success state.
- FormField: connects label, helper text, error text, and aria-describedby.
- FormLabel, FormMessage, FormActions: consistent structure for every control.

## Rules
- Always use a real <form> and a submit button.
- Set aria-invalid on invalid controls and role="alert" on error text.
- Keep validation messages specific. Example: "Enter a valid Sri Lankan mobile number".
- During submit, lock the submit button and show a spinner; announce success in a live region.`,
    propsList: [
      { name: "onSubmit", type: "(values: FormValues) => void | Promise<void>", defaultVal: "-", description: "Called with parsed values when validation passes." },
      { name: "status", type: '"idle" | "submitting" | "success" | "error"', defaultVal: '"idle"', description: "Controlled form state for loading and success UI." },
      { name: "validate", type: "(values) => FormErrors", defaultVal: "-", description: "Optional synchronous validation function." },
      { name: "noValidate", type: "boolean", defaultVal: "true", description: "Uses custom inline validation instead of browser bubbles." },
      { name: "className", type: "string", defaultVal: "-", description: "Optional Tailwind classes." },
    ],
    renderPreview: (motion) => <FormPreview motion={motion} />,
  },

  textarea: {
    title: "Textarea",
    description:
      "Auto-growing and fixed textareas with counters, validation, placeholder, disabled state, and Sinhala line-height handling.",
    fileName: "TextareaDemo.tsx",
    mdName: "textarea.md",
    tsxCode: () => `import { Textarea } from "@sero-ui/react";

export function TextareaDemo() {
  return (
    <div className="space-y-4">
      <Textarea
        label="Delivery note"
        autoResize
        maxLength={140}
        showCount
        helper="Auto-grows as you type."
        placeholder="Deliver before Friday..."
      />
      <Textarea
        label="Short bio"
        rows={3}
        resize="vertical"
        placeholder="Tell customers what you make..."
      />
    </div>
  );
}`,
    mdCode: () => `# Textarea - Sero UI Skill

## Features
- Auto-resize mode measures scrollHeight and never shows an inner scrollbar.
- Optional character counter; show over-limit state before submission.
- Fixed-height mode keeps resize-y for long-form content.
- Disabled and read-only states keep labels visible.

## Accessibility
- Always pair with a visible label.
- Connect helper or error text with aria-describedby.
- Set aria-invalid on error and use a meaningful, specific message.
- For Sinhala and Tamil copy, keep line-height around 1.75-1.8.`,
    propsList: [
      { name: "label", type: "string", defaultVal: "-", description: "Visible field label." },
      { name: "autoResize", type: "boolean", defaultVal: "false", description: "Grows with content instead of scrolling internally." },
      { name: "rows", type: "number", defaultVal: "3", description: "Initial visible rows." },
      { name: "maxLength", type: "number", defaultVal: "-", description: "Optional limit used by the character counter." },
      { name: "showCount", type: "boolean", defaultVal: "false", description: "Shows a live character count." },
      { name: "error", type: "string", defaultVal: "-", description: "Inline validation message." },
      { name: "resize", type: '"none" | "vertical" | "auto"', defaultVal: '"vertical"', description: "Resize behaviour when autoResize is off." },
    ],
    renderPreview: (motion) => (
      <fm.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 360, damping: 24, duration: motion ? undefined : 0 }}
      >
        <TextareaPreview motion={motion} />
      </fm.div>
    ),
  },

  checkbox: {
    title: "Checkbox",
    description:
      "Single checkboxes, select-all groups with indeterminate state, disabled rows, and card-style options.",
    fileName: "CheckboxDemo.tsx",
    mdName: "checkbox.md",
    tsxCode: () => `import { Checkbox, CheckboxGroup } from "@sero-ui/react";

export function CheckboxDemo() {
  return (
    <div className="space-y-4">
      <Checkbox
        label="Email notifications"
        description="Release notes and new component announcements."
        defaultChecked
      />
      <Checkbox label="Locked checked" defaultChecked disabled />

      <CheckboxGroup
        label="Notification channels"
        options={[
          { value: "product", label: "Product updates" },
          { value: "security", label: "Security alerts" },
          { value: "l10n", label: "Localization news" },
        ]}
        defaultValue={["product", "security"]}
        selectAll
      />
    </div>
  );
}`,
    mdCode: () => `# Checkbox - Sero UI Skill

## Variants
- Single checkbox with optional description.
- Checkbox group with select-all parent and indeterminate state.
- Disabled checked and unchecked rows that remain readable.
- Card-style options for plan or preference selection.

## Accessibility
- Use a native input or accessible primitive; never a clickable div.
- The whole label is clickable; keep a visible focus ring.
- For select-all, set input.indeterminate when only some children are checked.
- Use a fieldset and legend for grouped controls.`,
    propsList: [
      { name: "label", type: "ReactNode", defaultVal: "-", description: "Primary label text." },
      { name: "description", type: "string", defaultVal: "-", description: "Optional helper line under the label." },
      { name: "checked", type: "boolean", defaultVal: "-", description: "Controlled checked state." },
      { name: "defaultChecked", type: "boolean", defaultVal: "false", description: "Initial value when uncontrolled." },
      { name: "indeterminate", type: "boolean", defaultVal: "false", description: "Mixed state, usually for a select-all parent." },
      { name: "disabled", type: "boolean", defaultVal: "false", description: "Prevents interaction and dims the control." },
      { name: "onCheckedChange", type: "(checked: boolean) => void", defaultVal: "-", description: "Called when the state changes." },
    ],
    renderPreview: (motion) => (
      <fm.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 360, damping: 24, duration: motion ? undefined : 0 }}
      >
        <CheckboxPreview motion={motion} />
      </fm.div>
    ),
  },

  "otp-input": {
    title: "OTP Input",
    description:
      "One-time code input with auto-advance, paste-to-fill, backspace navigation, masking, resend flow, and verification states.",
    fileName: "OtpInputDemo.tsx",
    mdName: "otp-input.md",
    tsxCode: () => `import { OtpInput } from "@sero-ui/react";

export function OtpInputDemo() {
  return (
    <OtpInput
      length={6}
      label="Verification code"
      description="Sent to +94 77 ••• 4567"
      autoComplete="one-time-code"
      onComplete={(code) => console.log(code)}
    />
  );
}`,
    mdCode: () => `# OtpInput - Sero UI Skill

## Behavior
- One box per digit; typing advances, Backspace moves back.
- Arrow Left / Right moves between boxes.
- Pasting a code fills the group from the first box.
- Supports 4-digit and 6-digit codes, optional masking, and a resend action.
- States: idle, verifying, verified, error, expired.

## Accessibility
- Use inputMode="numeric" and autoComplete="one-time-code" on the first input.
- Give each box an aria-label like "Digit 1 of 6".
- Announce verification errors and success with aria-live="polite".
- Never use the OTP field for passwords or long-lived secrets.`,
    propsList: [
      { name: "length", type: "number", defaultVal: "6", description: "Number of code boxes." },
      { name: "label", type: "string", defaultVal: "-", description: "Group label above the inputs." },
      { name: "description", type: "string", defaultVal: "-", description: "Helper text, such as the masked destination." },
      { name: "masked", type: "boolean", defaultVal: "false", description: "Masks digits while typing." },
      { name: "status", type: '"idle" | "verifying" | "verified" | "error"', defaultVal: '"idle"', description: "Controlled verification state." },
      { name: "onComplete", type: "(code: string) => void", defaultVal: "-", description: "Called when every digit is filled." },
      { name: "onResend", type: "() => void", defaultVal: "-", description: "Resend code action." },
    ],
    renderPreview: (motion) => (
      <fm.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 360, damping: 24, duration: motion ? undefined : 0 }}
      >
        <OtpPreview motion={motion} />
      </fm.div>
    ),
  },

  "file-drop-zone": {
    title: "File Drop Zone",
    description:
      "Drag-and-drop upload area with file list, progress, size and type validation, rejection messages, and remove actions.",
    fileName: "FileDropZoneDemo.tsx",
    mdName: "file-drop-zone.md",
    tsxCode: () => `import { FileDropZone } from "@sero-ui/react";

export function FileDropZoneDemo() {
  return (
    <FileDropZone
      accept=".pdf,.png,.jpg,.jpeg,.zip"
      maxSize={5 * 1024 * 1024}
      multiple
      onFiles={(files) => console.log(files)}
      onReject={(file, reason) => console.warn(file.name, reason)}
    />
  );
}`,
    mdCode: () => `# FileDropZone - Sero UI Skill

## States
- Idle, drag-over, uploading, complete, and rejected files.
- Rejected rows explain the reason: unsupported type or size limit exceeded.
- Show upload progress per file; keep remove controls reachable by keyboard.

## Behavior
- The drop target is a real button that opens a hidden file input.
- Validate type and size before uploading.
- Do not auto-upload to a third-party service without consent.
- Simulated progress is fine for docs, but production uploads need error and retry handling.`,
    propsList: [
      { name: "accept", type: "string", defaultVal: "-", description: "Comma-separated extensions or MIME types." },
      { name: "maxSize", type: "number", defaultVal: "5242880", description: "Maximum bytes per file." },
      { name: "multiple", type: "boolean", defaultVal: "true", description: "Allows selecting more than one file." },
      { name: "onFiles", type: "(files: File[]) => void", defaultVal: "-", description: "Called with accepted files." },
      { name: "onReject", type: "(file: File, reason: string) => void", defaultVal: "-", description: "Called for invalid files." },
      { name: "disabled", type: "boolean", defaultVal: "false", description: "Disables browsing and dropping." },
    ],
    renderPreview: (motion) => (
      <fm.div
        initial={motion ? { opacity: 0, y: 10 } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 360, damping: 24, duration: motion ? undefined : 0 }}
      >
        <FileDropZonePreview key={motion ? "motion" : "static"} motion={motion} />
      </fm.div>
    ),
  },

  "image-upload": {
    title: "Image Upload",
    description:
      "Avatar, cover image, and multi-image gallery uploads with local previews, remove actions, validation, and upload feedback.",
    fileName: "ImageUploadDemo.tsx",
    mdName: "image-upload.md",
    tsxCode: () => `import { ImageUpload, ImageGallery } from "@sero-ui/react";

export function ImageUploadDemo() {
  return (
    <div className="space-y-4">
      <ImageUpload
        shape="avatar"
        label="Profile photo"
        maxSize={4 * 1024 * 1024}
        onUpload={(file) => console.log(file)}
      />
      <ImageUpload
        shape="cover"
        label="Cover image"
        aspectRatio="16/9"
      />
      <ImageGallery
        label="Product gallery"
        maxFiles={6}
        onChange={(files) => console.log(files)}
      />
    </div>
  );
}`,
    mdCode: () => `# ImageUpload - Sero UI Skill

## Variants
- Avatar: circular preview, replace and reset actions.
- Cover: 16:9 preview with centre crop.
- Gallery: multiple images with add and remove, max file count.

## Rules
- Validate MIME type and size before creating a preview.
- Use URL.createObjectURL for local previews and revoke the URL when removed or on unmount.
- Accept only image/*. Do not trust file extensions alone.
- Show upload progress or a busy state; keep alt text meaningful.`,
    propsList: [
      { name: "shape", type: '"avatar" | "cover" | "gallery"', defaultVal: '"avatar"', description: "Preview layout and aspect ratio." },
      { name: "label", type: "string", defaultVal: "-", description: "Field label." },
      { name: "maxSize", type: "number", defaultVal: "4194304", description: "Maximum bytes per image." },
      { name: "maxFiles", type: "number", defaultVal: "1", description: "Maximum images; gallery defaults to 6." },
      { name: "aspectRatio", type: '"1/1" | "16/9" | "4/3"', defaultVal: '"16/9"', description: "Cover preview ratio." },
      { name: "onUpload", type: "(file: File) => void", defaultVal: "-", description: "Called with the selected image." },
      { name: "onRemove", type: "(id: string) => void", defaultVal: "-", description: "Called when an image is removed." },
    ],
    renderPreview: (motion) => (
      <fm.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 360, damping: 24, duration: motion ? undefined : 0 }}
      >
        <ImageUploadPreview motion={motion} />
      </fm.div>
    ),
  },

  "sign-in-form": {
    title: "Sign In Form",
    description:
      "Email and password sign-in with show/hide password, remember me, inline validation, loading state, and animated error, info, and success alerts.",
    fileName: "SignInFormDemo.tsx",
    mdName: "sign-in-form.md",
    tsxCode: () => `import { SignInForm } from "@sero-ui/react";

export function SignInFormDemo() {
  return (
    <SignInForm
      defaultEmail=""
      showRememberMe
      showForgotPassword
      onForgotPassword={() => console.log("Reset requested")}
      onSubmit={async ({ email, password, remember }) => {
        await new Promise((resolve) => setTimeout(resolve, 900));
        if (email === "demo@seroui.dev" && password === "sero1234") {
          return { ok: true };
        }
        return { ok: false, message: "Incorrect email or password." };
      }}
    />
  );
}`,
    mdCode: () => `# SignInForm - Sero UI Skill

## Parts
- Email field with type="email", autoComplete="email", and inline validation.
- Password field with show/hide toggle and autoComplete="current-password".
- Remember me checkbox and optional Forgot password action.
- Submit button with loading spinner; disabled while submitting.
- Form-level alert for error, success, and info messages.

## Alerts
- Error alerts use role="alert" and shake/fade in on failure.
- Success and info alerts use role="status" so they are announced politely.
- Explain what happened and how to recover; do not blame the user.
- Inline field errors use aria-describedby and aria-invalid on the input.

## Motion
- Respect the Motion On / Off toggle; when off, show final states instantly.
- Keep animations short (150-300ms) so error feedback stays immediate.

## Security
- Demo only: no request is sent, no credentials are stored, no session is created.
- Never log passwords. Real auth requires a server, password hashing, rate limiting, and HttpOnly cookies.`,
    propsList: [
      { name: "onSubmit", type: "(credentials: { email: string; password: string; remember: boolean }) => Promise<{ ok: boolean; message?: string }> | void", defaultVal: "-", description: "Called with the credentials on submit; controls success or error state." },
      { name: "defaultEmail", type: "string", defaultVal: '""', description: "Initial email value." },
      { name: "status", type: '"idle" | "submitting" | "success" | "error"', defaultVal: '"idle"', description: "Controlled form state for loading and result UI." },
      { name: "alert", type: "{ tone: 'error' | 'success' | 'info'; title: string; message: string } | null", defaultVal: "null", description: "Form-level alert content announced to assistive tech." },
      { name: "showRememberMe", type: "boolean", defaultVal: "true", description: "Shows the remember me checkbox." },
      { name: "showForgotPassword", type: "boolean", defaultVal: "true", description: "Shows the forgot password action." },
      { name: "onForgotPassword", type: "() => void", defaultVal: "-", description: "Called when the forgot password action is triggered." },
    ],
    renderPreview: (motion) => (
      <fm.div
        initial={motion ? { opacity: 0, y: 10 } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 360, damping: 24, duration: motion ? undefined : 0 }}
      >
        <SignInFormPreview motion={motion} />
      </fm.div>
    ),
  },
};

export function FormsDocPageClient({ slug }: { slug: string }) {
  const config = formsCatalog[slug];
  if (!config) return null;
  return <NavDocTemplate {...config} category="Forms & Inputs" />;
}
