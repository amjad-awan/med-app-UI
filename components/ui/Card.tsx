export function Card({
  children,
  className = "",
  title,
  eyebrow,
  action,
}: {
  children: React.ReactNode;
  className?: string;
  title?: string;
  eyebrow?: string;
  action?: React.ReactNode;
}) {
  return (
    <div
      className={`rounded-md border border-line bg-paper-raised shadow-card ${className}`}
    >
      {(title || action) && (
        <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
          <div>
            {eyebrow && (
              <p className="text-[11px] font-medium uppercase tracking-wide text-slate">
                {eyebrow}
              </p>
            )}
            {title && (
              <h3 className="font-display text-[15px] font-semibold text-ink">
                {title}
              </h3>
            )}
          </div>
          {action}
        </div>
      )}
      <div className="p-5">{children}</div>
    </div>
  );
}
