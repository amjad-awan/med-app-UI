export function Table({ children }: { children: React.ReactNode }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-left text-sm">
        {children}
      </table>
    </div>
  );
}

export function THead({ columns }: { columns: string[] }) {
  return (
    <thead>
      <tr className="border-b border-line">
        {columns.map((c) => (
          <th
            key={c}
            className="whitespace-nowrap px-3 py-2 text-[11px] font-medium uppercase tracking-wide text-slate first:pl-0"
          >
            {c}
          </th>
        ))}
      </tr>
    </thead>
  );
}

export function TRow({ children }: { children: React.ReactNode }) {
  return (
    <tr className="border-b border-line/70 last:border-0 hover:bg-black/[0.02]">
      {children}
    </tr>
  );
}

export function TCell({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <td className={`px-3 py-3 align-middle first:pl-0 ${className}`}>
      {children}
    </td>
  );
}
