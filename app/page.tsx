import Link from "next/link";
import { AppShell } from "@/components/layout/AppShell";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

const roles = [
  {
    href: "/government",
    label: "Government",
    tag: "Regulator",
    copy: "Register drug types, issue and revoke manufacturer licenses, and review the full audit trail.",
  },
  {
    href: "/manufacturer",
    label: "Manufacturer",
    tag: "Producer",
    copy: "Mint traceable medicine units against a valid license and hand them off to pharmacies.",
  },
  {
    href: "/pharmacy",
    label: "Pharmacy",
    tag: "Dispenser",
    copy: "Receive units from manufacturers and record the final transfer to a citizen.",
  },
  {
    href: "/verify",
    label: "Public verification",
    tag: "No login",
    copy: "Anyone can check a unit's authenticity and full custody history from its code.",
  },
];

export default function HomePage() {
  return (
    <AppShell>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-chip bg-ink font-mono text-xs font-semibold text-paper">
            MS
          </span>
          <span className="font-display text-sm font-semibold text-ink">
            Medical Supply Web
          </span>
        </div>
        <span className="lot-code rounded-chip border border-line px-2 py-1 text-[11px] text-slate">
          MSWP · v1.0 · Issued for review
        </span>
      </div>

      <section className="grid gap-8 py-10 md:grid-cols-[1.1fr_0.9fr] md:items-center">
        <div>
          <h1 className="font-display text-4xl font-semibold leading-tight text-ink md:text-5xl">
            Every dose, traceable from batch to patient.
          </h1>
          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-slate">
            A single registry connects the regulator, the manufacturer, and
            the pharmacy — so any citizen can confirm what they&apos;re
            holding is real, in seconds.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/verify">
              <Button size="md">Verify a medicine unit</Button>
            </Link>
            <Link href="/government">
              <Button size="md" variant="secondary">
                Enter as an organization
              </Button>
            </Link>
          </div>
        </div>

        <div className="rounded-md border border-line bg-paper-raised p-5 shadow-card">
          <p className="text-[11px] font-medium uppercase tracking-wide text-slate">
            Example lookup
          </p>
          <p className="lot-code mt-2 truncate rounded-chip border border-dashed border-line bg-paper px-3 py-2 text-xs text-ink-soft">
            550e8400-e29b-41d4-a716-446655440000
          </p>
          <div className="mt-3 flex items-center gap-2 text-xs text-slate">
            <span className="h-1.5 w-1.5 rounded-full bg-teal" />
            Active · Drug A (Paracetamol 500mg) · City Pharmacy
          </div>
          <Link
            href="/verify"
            className="mt-4 inline-block text-xs font-medium text-teal-dark hover:underline"
          >
            Try this code on the verification page →
          </Link>
        </div>
      </section>

      <section>
        <p className="mb-3 text-[11px] font-medium uppercase tracking-wide text-slate">
          Enter the registry
        </p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {roles.map((r) => (
            <Link key={r.href} href={r.href}>
              <Card className="h-full transition-shadow hover:shadow-md">
                <p className="text-[11px] font-medium uppercase tracking-wide text-teal-dark">
                  {r.tag}
                </p>
                <h3 className="mt-1 font-display text-lg font-semibold text-ink">
                  {r.label}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate">
                  {r.copy}
                </p>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      <footer className="border-t border-line pt-4 text-xs text-slate">
        Confidential — for recipients and authorized parties only. This
        interface is a functional demonstration built from the MSWP
        wireframes; data shown is illustrative.
      </footer>
    </AppShell>
  );
}
