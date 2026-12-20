import { Star } from "lucide-react";
import { legalInfo } from "../_lib/legal";

export function GithubMark({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
      className={className}
    >
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11.03 11.03 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

export function GithubStarButton({
  className = "",
}: {
  className?: string;
}) {
  return (
    <a
      href={legalInfo.repository}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Star Sero UI on GitHub"
      title="Star Sero UI on GitHub"
      style={{
        backgroundColor: "var(--sero-bg-surface, #ffffff)",
        color: "var(--sero-fg-primary, #14110f)",
        borderColor: "var(--sero-border-color, #14110f)",
        borderWidth: "var(--sero-border-width, 2px)",
        borderRadius: "var(--sero-radius-control, 0px)",
        boxShadow: "var(--sero-shadow-control, 3px 3px 0 0 #0a0a0a)",
      }}
      className={`group relative inline-flex h-9 shrink-0 items-stretch border transition hover:brightness-95 ${className}`}
    >
      <span className="flex w-9 items-center justify-center">
        <GithubMark className="h-4 w-4" />
      </span>
      <span
        aria-hidden
        style={{ borderColor: "var(--sero-hairline-color, #14110f)" }}
        className="w-0 border-l"
      />
      <span className="flex w-9 items-center justify-center">
        <Star
          className="h-4 w-4 transition-transform duration-200 group-hover:rotate-[18deg] group-hover:scale-110"
          aria-hidden
        />
      </span>
      <span
        role="tooltip"
        style={{
          backgroundColor: "var(--sero-fg-primary, #14110f)",
          color: "var(--sero-bg-surface, #fff8e7)",
          borderColor: "var(--sero-border-color, #14110f)",
          borderRadius: "var(--sero-radius-control, 0px)",
        }}
        className="pointer-events-none absolute right-0 top-full z-50 mt-2 translate-y-1 whitespace-nowrap border px-2 py-1 font-mono text-[9px] font-black uppercase tracking-wider opacity-0 transition duration-150 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
      >
        Star on GitHub
      </span>
    </a>
  );
}
