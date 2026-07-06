"use client";

import { useState } from "react";
import Link from "next/link";
import { useSupply } from "@/lib/store";
import { AppShell } from "@/components/layout/AppShell";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge, statusTone } from "@/components/ui/Badge";
import { CustodyChain } from "@/components/CustodyChain";
import { formatDate } from "@/lib/utils";
import { MedicineUnit } from "@/lib/types";

export default function VerifyPage() {
  const { findUnit, drugTypes } = useSupply();
  const [code, setCode] = useState("");
  const [searched, setSearched] = useState(false);
  const [result, setResult] = useState<MedicineUnit | null>(null);

  function handleVerify(e: React.FormEvent) {
    e.preventDefault();
    setSearched(true);
    setResult(findUnit(code) ?? null);
  }

  function reset() {
    setSearched(false);
    setResult(null);
    setCode("");
  }

  const drug = result ? drugTypes.find((d) => d.id === result.drugTypeId) : null;

  return (
    <AppShell>
      <div className="flex items-center justify-between">
        <Link href="/" className="font-display text-sm font-semibold text-ink">
          ← Medical Supply Web
        </Link>
        <Badge tone="neutral">No login required</Badge>
      </div>

      <div className="mx-auto w-full max-w-xl py-6 text-center">
        <h1 className="font-display text-3xl font-semibold text-ink">
          Verify a medicine unit
        </h1>
        <p className="mt-2 text-sm text-slate">
          Enter the unique code printed on the pack to confirm it&apos;s
          genuine and see its full custody history.
        </p>

        <form onSubmit={handleVerify} className="mt-6 flex gap-2">
          <input
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="e.g. 550e8400-e29b-41d4-a716-446655440000"
            className="lot-code flex-1 rounded-chip border border-line bg-paper-raised px-3 py-2.5 text-sm text-ink placeholder:text-slate/50 focus-visible:border-teal"
          />
          <Button type="submit" disabled={!code.trim()}>
            Verify
          </Button>
        </form>
        <button
          onClick={() => setCode("550e8400-e29b-41d4-a716-446655440000")}
          className="mt-2 text-xs text-slate hover:text-teal-dark hover:underline"
        >
          Use the example code
        </button>
      </div>

      {searched && (
        <div className="mx-auto w-full max-w-xl">
          {result && drug ? (
            <div className="flex flex-col gap-4">
              <Card>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="lot-code text-xs text-slate">{result.id}</p>
                    <h2 className="mt-1 font-display text-lg font-semibold text-ink">
                      {drug.name}
                    </h2>
                    <p className="text-sm text-slate">{drug.genericName}</p>
                  </div>
                  <Badge tone={statusTone(result.status)}>{result.status}</Badge>
                </div>
                <dl className="mt-4 grid grid-cols-2 gap-4 border-t border-line pt-4 text-sm">
                  <div>
                    <dt className="text-[11px] uppercase tracking-wide text-slate">
                      Current owner
                    </dt>
                    <dd className="mt-0.5 font-medium text-ink">
                      {result.currentOwnerLabel}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] uppercase tracking-wide text-slate">
                      Expiration
                    </dt>
                    <dd className="mt-0.5 font-medium text-ink">
                      {formatDate(result.expiresAt)}
                    </dd>
                  </div>
                </dl>
              </Card>

              <div>
                <p className="mb-2 text-[11px] font-medium uppercase tracking-wide text-slate">
                  Transfer history
                </p>
                <CustodyChain events={result.history} />
              </div>

              <Button variant="secondary" onClick={reset} className="self-start">
                Verify another
              </Button>
            </div>
          ) : (
            <Card className="text-center">
              <p className="text-sm text-ink">
                No unit found for this code. Check the code and try again.
              </p>
              <Button variant="secondary" onClick={reset} className="mt-4">
                Try again
              </Button>
            </Card>
          )}
        </div>
      )}
    </AppShell>
  );
}
