"use client";

import { useMemo, useState } from "react";
import { useSupply } from "@/lib/store";
import { AppShell } from "@/components/layout/AppShell";
import { TopNav, TabBar } from "@/components/layout/TopNav";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input, Select } from "@/components/ui/Input";
import { Badge, statusTone } from "@/components/ui/Badge";
import { Table, THead, TRow, TCell } from "@/components/ui/Table";
import { formatDate } from "@/lib/utils";

const TABS = ["My Licenses", "Create Unit", "Transfer", "My Units"];

export default function ManufacturerPage() {
  const [tab, setTab] = useState(TABS[0]);
  const { participants } = useSupply();
  const manufacturers = useMemo(
    () => participants.filter((p) => p.role === "manufacturer"),
    [participants]
  );
  const [actingAs, setActingAs] = useState(manufacturers[0]?.id ?? "");

  return (
    <>
      <TopNav roleLabel="Manufacturer" />
      <AppShell>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl font-semibold text-ink">
              Manufacturer dashboard
            </h1>
            <p className="mt-1 text-sm text-slate">
              Create traceable units under a valid license and transfer them
              to pharmacies.
            </p>
          </div>
          <label className="flex items-center gap-2 text-xs text-slate">
            Acting as
            <select
              value={actingAs}
              onChange={(e) => setActingAs(e.target.value)}
              className="rounded-chip border border-line bg-paper-raised px-2 py-1.5 text-xs text-ink"
            >
              {manufacturers.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name}
                </option>
              ))}
            </select>
          </label>
        </div>

        <TabBar tabs={TABS} active={tab} onChange={setTab} />

        {tab === "My Licenses" && <MyLicenses manufacturerId={actingAs} />}
        {tab === "Create Unit" && <CreateUnit manufacturerId={actingAs} />}
        {tab === "Transfer" && <TransferToPharmacy manufacturerId={actingAs} />}
        {tab === "My Units" && <MyUnits manufacturerId={actingAs} />}
      </AppShell>
    </>
  );
}

function MyLicenses({ manufacturerId }: { manufacturerId: string }) {
  const { licenses, drugTypes, prolongLicense } = useSupply();
  const mine = licenses.filter((l) => l.holderId === manufacturerId);

  function prolong(licenseId: string) {
    const in90 = new Date();
    in90.setDate(in90.getDate() + 90);
    prolongLicense(licenseId, in90.toISOString());
  }

  return (
    <Card title="My licenses" eyebrow={`${mine.length} on file`}>
      <Table>
        <THead columns={["Drug type", "Status", "Expires", "Action"]} />
        <tbody>
          {mine.map((l) => {
            const drug = drugTypes.find((d) => d.id === l.drugTypeId);
            return (
              <TRow key={l.id}>
                <TCell className="font-medium text-ink">{drug?.name ?? "—"}</TCell>
                <TCell>
                  <Badge tone={statusTone(l.status)}>{l.status}</Badge>
                </TCell>
                <TCell className="text-slate">{formatDate(l.expiresAt)}</TCell>
                <TCell>
                  {l.status === "expiring" ? (
                    <Button size="sm" variant="secondary" onClick={() => prolong(l.id)}>
                      Prolong
                    </Button>
                  ) : (
                    <span className="text-xs text-slate">—</span>
                  )}
                </TCell>
              </TRow>
            );
          })}
          {mine.length === 0 && (
            <tr>
              <td colSpan={4} className="px-3 py-4 text-sm text-slate">
                No licenses on file for this organization.
              </td>
            </tr>
          )}
        </tbody>
      </Table>
    </Card>
  );
}

function CreateUnit({ manufacturerId }: { manufacturerId: string }) {
  const { licenses, drugTypes, createUnit } = useSupply();
  const validDrugTypeIds = licenses
    .filter((l) => l.holderId === manufacturerId && l.status !== "revoked")
    .map((l) => l.drugTypeId);
  const eligibleDrugTypes = drugTypes.filter((d) => validDrugTypeIds.includes(d.id));

  const [drugTypeId, setDrugTypeId] = useState(eligibleDrugTypes[0]?.id ?? "");
  const [expiresAt, setExpiresAt] = useState("2027-01-01");
  const [lastCreatedId, setLastCreatedId] = useState<string | null>(null);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!drugTypeId || !expiresAt) return;
    const unit = createUnit(drugTypeId, manufacturerId, new Date(expiresAt).toISOString());
    setLastCreatedId(unit.id);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
      <Card title="Create medicine unit">
        <form onSubmit={submit} className="flex max-w-sm flex-col gap-3">
          <Select
            label="Drug type"
            value={drugTypeId}
            onChange={(e) => setDrugTypeId(e.target.value)}
            disabled={eligibleDrugTypes.length === 0}
          >
            {eligibleDrugTypes.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </Select>
          <Input
            label="Expiration"
            type="date"
            value={expiresAt}
            onChange={(e) => setExpiresAt(e.target.value)}
          />
          <Button type="submit" disabled={eligibleDrugTypes.length === 0}>
            Create unit
          </Button>
          {eligibleDrugTypes.length === 0 && (
            <p className="text-xs text-crimson">
              No valid license for this organization yet.
            </p>
          )}
        </form>
      </Card>

      {lastCreatedId && (
        <Card title="Unit created" eyebrow="New code">
          <p className="lot-code break-all rounded-chip border border-dashed border-line bg-paper px-3 py-2 text-xs text-ink">
            {lastCreatedId}
          </p>
          <p className="mt-2 text-xs text-slate">
            Hand this code to the pharmacy, or use it under the Transfer tab.
          </p>
        </Card>
      )}
    </div>
  );
}

function TransferToPharmacy({ manufacturerId }: { manufacturerId: string }) {
  const { units, participants, transferToPharmacy } = useSupply();
  const pharmacies = useMemo(
    () => participants.filter((p) => p.role === "pharmacy"),
    [participants]
  );
  const [unitId, setUnitId] = useState("");
  const [pharmacyId, setPharmacyId] = useState(pharmacies[0]?.id ?? "");
  const [message, setMessage] = useState<string | null>(null);
  const [found, setFound] = useState<boolean | null>(null);

  function lookup() {
    const unit = units.find((u) => u.id === unitId.trim() && u.manufacturerId === manufacturerId);
    setFound(!!unit);
    setMessage(unit ? null : "No matching unit held by this organization.");
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const err = transferToPharmacy(unitId.trim(), pharmacyId);
    setMessage(err ?? "Transferred successfully.");
    setFound(err ? false : true);
  }

  return (
    <Card title="Transfer to pharmacy" className="max-w-lg">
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
        <Select
          label="To pharmacy"
          value={pharmacyId}
          onChange={(e) => setPharmacyId(e.target.value)}
        >
          {pharmacies.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </Select>
        <Button type="submit">Transfer</Button>
        {message && (
          <p className={`text-xs ${found ? "text-teal-dark" : "text-crimson"}`}>
            {message}
          </p>
        )}
      </form>
    </Card>
  );
}

function MyUnits({ manufacturerId }: { manufacturerId: string }) {
  const { units, drugTypes } = useSupply();
  const mine = units.filter((u) => u.manufacturerId === manufacturerId);

  return (
    <Card title="My units" eyebrow={`${mine.length} minted`}>
      <Table>
        <THead columns={["Unit", "Drug type", "Owner", "Status", "Expires"]} />
        <tbody>
          {mine.map((u) => {
            const drug = drugTypes.find((d) => d.id === u.drugTypeId);
            return (
              <TRow key={u.id}>
                <TCell className="lot-code text-ink">{u.id.slice(0, 8)}…</TCell>
                <TCell>{drug?.name ?? "—"}</TCell>
                <TCell className="text-slate">{u.currentOwnerLabel}</TCell>
                <TCell>
                  <Badge tone={statusTone(u.status)}>{u.status}</Badge>
                </TCell>
                <TCell className="text-slate">{formatDate(u.expiresAt)}</TCell>
              </TRow>
            );
          })}
        </tbody>
      </Table>
    </Card>
  );
}
