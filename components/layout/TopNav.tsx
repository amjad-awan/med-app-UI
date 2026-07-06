import Link from "next/link";

export function TopNav({ roleLabel }: { roleLabel: string }) {
  return (
    <header className="sticky top-0 z-10 border-b border-line bg-paper/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-chip bg-ink font-mono text-[11px] font-semibold text-paper">
            MS
          </span>
          <span className="font-display text-sm font-semibold text-ink">
            Medical Supply Web
          </span>
        </Link>
        <div className="flex items-center gap-4">
          <span className="rounded-chip border border-line bg-paper-raised px-2.5 py-1 text-xs font-medium text-slate">
            {roleLabel}
          </span>
          <Link
            href="/"
            className="text-xs font-medium text-slate hover:text-ink"
          >
            Switch role
          </Link>
        </div>
      </div>
    </header>
  );
}

export function TabBar({
  tabs,
  active,
  onChange,
}: {
  tabs: string[];
  active: string;
  onChange: (tab: string) => void;
}) {
  return (
    <div className="border-b border-line">
      <ul className="flex gap-6">
        {tabs.map((tab) => (
          <li key={tab}>
            <button
              onClick={() => onChange(tab)}
              className={`inline-block border-b-2 py-2.5 text-sm font-medium transition-colors ${
                active === tab
                  ? "border-teal text-ink"
                  : "border-transparent text-slate hover:text-ink"
              }`}
            >
              {tab}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
