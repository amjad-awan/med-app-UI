type Tone = "teal" | "amber" | "crimson" | "neutral";

const tones: Record<Tone, string> = {
  teal: "bg-teal-soft text-teal-dark",
  amber: "bg-amber-soft text-amber",
  crimson: "bg-crimson-soft text-crimson",
  neutral: "bg-black/5 text-slate",
};

export function Badge({
  children,
  tone = "neutral",
}: {
  children: React.ReactNode;
  tone?: Tone;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-chip px-2 py-0.5 text-[11px] font-medium uppercase tracking-wide ${tones[tone]}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {children}
    </span>
  );
}

export function statusTone(status: string): Tone {
  switch (status) {
    case "valid":
    case "active":
      return "teal";
    case "expiring":
      return "amber";
    case "revoked":
    case "expired":
      return "crimson";
    case "dispensed":
      return "neutral";
    default:
      return "neutral";
  }
}
