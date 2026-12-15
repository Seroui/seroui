export function FileCard({
  name,
  purpose,
  code,
}: {
  name: string;
  purpose: string;
  code: string;
}) {
  return (
    <details className="group border-2 border-ink bg-white shadow-[4px_4px_0_0_#0a0a0a]">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 p-4 [&::-webkit-details-marker]:hidden">
        <div className="min-w-0">
          <p className="truncate font-mono text-sm font-bold">{name}</p>
          <p className="mt-1 text-sm leading-relaxed text-muted">{purpose}</p>
        </div>
        <span
          aria-hidden
          className="grid h-6 w-6 shrink-0 place-items-center border-2 border-ink bg-paper transition-transform duration-200 group-open:rotate-180"
        >
          <svg
            viewBox="0 0 12 8"
            className="h-2 w-2.5 fill-none stroke-ink stroke-[2]"
            strokeLinecap="square"
          >
            <path d="M1 1.5 6 6.5 11 1.5" />
          </svg>
        </span>
      </summary>
      <pre className="overflow-x-auto border-t-2 border-ink bg-[#141414] p-4 font-mono text-[11px] leading-relaxed text-paper/85">
        <code>{code}</code>
      </pre>
    </details>
  );
}
