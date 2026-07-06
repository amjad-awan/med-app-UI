import { CustodyEvent } from "@/lib/types";
import { formatDateTime } from "@/lib/utils";

export function CustodyChain({ events }: { events: CustodyEvent[] }) {
  return (
    <div className="relative rounded-md border border-line bg-paper-raised">
      <div className="h-2 rounded-t-md bg-perforate" />
      <ol className="divide-y divide-line">
        {events.map((e, i) => {
          const isLast = i === events.length - 1;
          return (
            <li key={i} className="flex items-start gap-4 px-5 py-4">
              <div className="flex flex-col items-center">
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-[10px] font-medium ${
                    isLast
                      ? "bg-teal text-paper"
                      : "border border-line bg-paper text-slate"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                {!isLast && <span className="mt-1 h-full w-px bg-line" />}
              </div>
              <div className="flex-1 pb-1">
                <p className="text-sm text-ink">
                  <span className="text-slate">{e.fromLabel}</span>
                  <span className="mx-2 text-line">→</span>
                  <span className="font-medium">{e.toLabel}</span>
                </p>
                <p className="lot-code mt-0.5 text-[11px] text-slate">
                  {formatDateTime(e.at)}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
      <div className="h-2 rounded-b-md bg-perforate" />
    </div>
  );
}
