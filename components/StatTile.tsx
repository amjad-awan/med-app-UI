export function StatTile({
  label,
  value,
  sublabel,
}: {
  label: string;
  value: string | number;
  sublabel?: string;
}) {
  return (
    <div className="rounded-md border border-line bg-paper-raised px-5 py-4 shadow-card">
      <p className="text-[11px] font-medium uppercase tracking-wide text-slate">
        {label}
      </p>
      <p className="mt-1 font-display text-3xl font-semibold text-ink">
        {value}
      </p>
      {sublabel && <p className="mt-0.5 text-xs text-slate">{sublabel}</p>}
    </div>
  );
}
