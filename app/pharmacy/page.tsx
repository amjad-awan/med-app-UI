"use client";

import { useMemo, useState } from "react";
import { useSupply } from "@/lib/store";
import { AppShell } from "@/components/layout/AppShell";
import { TopNav, TabBar } from "@/components/layout/TopNav";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Badge, statusTone } from "@/components/ui/Badge";
import { Table, THead, TRow, TCell } from "@/components/ui/Table";
import { formatDate, shortId } from "@/lib/utils";

const TABS = ["Received Units", "Transfer to Citizen"];

export default function PharmacyPage() {
  const [tab, setTab] = useState(TABS[0]);
  const { participants } = useSupply();
  const pharmacies = useMemo(
    () => participants.filter((p) => p.role === "pharmacy"),
    [participants]
  );
  const [actingAs, setActingAs] = useState(pharmacies[0]?.id ?? "");

  return (
    <>
      <TopNav roleLabel="Pharmacy" />
      <AppShell>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl font-semibold text-ink">
              Pharmacy dashboard
            </h1>
            <p className="mt-1 text-sm text-slate">
              Review units received from manufacturers and record dispensing
              to citizens.
            </p>
          </div>
          <label className="flex items-center gap-2 text-xs text-slate">
            Acting as
            <select
              value={actingAs}
              onChange={(e) => setActingAs(e.target.value)}
              className="rounded-chip border border-line bg-paper-raised px-2 py-1.5 text-xs text-ink"
            >
              {pharmacies.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </label>
        </div>

        <TabBar tabs={TABS} active={tab} onChange={setTab} />

        {tab === "Received Units" && <ReceivedUnits pharmacyId={actingAs} />}
        {tab === "Transfer to Citizen" && <TransferToCitizen pharmacyId={actingAs} />}
      </AppShell>
    </>
  );
}

function ReceivedUnits({ pharmacyId }: { pharmacyId: string }) {
  const { units, drugTypes } = useSupply();
  const mine = units.filter((u) => u.currentOwnerId === pharmacyId);

  return (
    <Card title="Units I own" eyebrow={`${mine.length} on hand`}>
      <Table>
        <THead columns={["Unit UUID", "Drug type", "Expiration", "Status"]} />
        <tbody>
          {mine.map((u) => {
            const drug = drugTypes.find((d) => d.id === u.drugTypeId);
            return (
              <TRow key={u.id}>
                <TCell className="lot-code text-ink">{shortId(u.id)}</TCell>
                <TCell>{drug?.name ?? "—"}</TCell>
                <TCell className="text-slate">{formatDate(u.expiresAt)}</TCell>
                <TCell>
                  <Badge tone={statusTone(u.status)}>{u.status}</Badge>
                </TCell>
              </TRow>
            );
          })}
          {mine.length === 0 && (
            <tr>
              <td colSpan={4} className="px-3 py-4 text-sm text-slate">
                No units received yet.
              </td>
            </tr>
          )}
        </tbody>
      </Table>
    </Card>
  );
}

function TransferToCitizen({ pharmacyId }: { pharmacyId: string }) {
  const { units, transferToCitizen } = useSupply();
  const [unitId, setUnitId] = useState("");
  const [citizenId, setCitizenId] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [ok, setOk] = useState<boolean | null>(null);

  function lookup() {
    const unit = units.find((u) => u.id === unitId.trim() && u.currentOwnerId === pharmacyId);
    setOk(!!unit);
    setMessage(unit ? "Unit found — ready to transfer." : "No matching unit held by this pharmacy.");
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!citizenId.trim()) {
      setMessage("Enter the citizen's ID.");
      setOk(false);
      return;
    }
    const err = transferToCitizen(unitId.trim(), citizenId.trim());
    setMessage(err ?? "Dispensed to citizen successfully.");
    setOk(!err);
  }

  return (
    <Card title="Transfer to citizen" className="max-w-lg">
      <form onSubmit={submit} className="flex flex-col gap-3">
        <div className="flex items-end gap-2">
          <div className="flex-1">
            <Input
              label="Unit UUID"
              placeholder="Paste unit code"
              value={unitId}
              onChange={(e) => setUnitId(e.target.value)}
              className="lot-code"
            />
          </div>
          <Button type="button" variant="secondary" onClick={lookup}>
            Look up
          </Button>
        </div>
        <Input
          label="Citizen ID"
          placeholder="National ID or patient reference"
          value={citizenId}
          onChange={(e) => setCitizenId(e.target.value)}
        />
        <Button type="submit">Transfer</Button>
        {message && (
          <p className={`text-xs ${ok ? "text-teal-dark" : "text-crimson"}`}>{message}</p>
        )}
      </form>
    </Card>
  );
}
