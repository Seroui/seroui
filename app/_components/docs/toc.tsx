type TocItem = { id: string; label: string };

export function Toc({ items }: { items: TocItem[] }) {
  return (
    <aside className="hidden xl:block">
      <div className="sticky top-10">
        <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-muted">
          On this page
        </p>
        <ul className="mt-3 border-l-2 border-ink/10">
          {items.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className="-ml-0.5 block border-l-2 border-transparent py-1 pl-3 text-[13px] font-medium text-muted transition hover:border-ink hover:text-ink"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
