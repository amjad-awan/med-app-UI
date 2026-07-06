"use client";

import { useMemo, useState } from "react";
import { useSupply } from "@/lib/store";
import { AppShell } from "@/components/layout/AppShell";
import { TopNav, TabBar } from "@/components/layout/TopNav";
import { StatTile } from "@/components/StatTile";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input, Select } from "@/components/ui/Input";
import { Badge, statusTone } from "@/components/ui/Badge";
import { Table, THead, TRow, TCell } from "@/components/ui/Table";
import { formatDate, formatDateTime } from "@/lib/utils";

const TABS = ["Overview", "Drug Types", "Licenses", "Participants", "Audit"];

export default function GovernmentPage() {
  const [tab, setTab] = useState(TABS[0]);

  return (
    <>
      <TopNav roleLabel="Government" />
      <AppShell>
        <div>
          <h1 className="font-display text-2xl font-semibold text-ink">
            Registry dashboard
          </h1>
          <p className="mt-1 text-sm text-slate">
            Register drug types, issue licenses, and oversee every
            participant in the supply chain.
          </p>
        </div>

        <TabBar tabs={TABS} active={tab} onChange={setTab} />

        {tab === "Overview" && <Overview />}
        {tab === "Drug Types" && <DrugTypesPanel />}
        {tab === "Licenses" && <LicensesPanel />}
        {tab === "Participants" && <ParticipantsPanel />}
        {tab === "Audit" && <AuditPanel />}
      </AppShell>
    </>
  );
}

function Overview() {
  const { drugTypes, licenses, units, audit } = useSupply();
  const validLicenses = licenses.filter((l) => l.status === "valid").length;

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <StatTile label="Drug types" value={drugTypes.length} />
        <StatTile
          label="Licenses"
          value={licenses.length}
          sublabel={`${validLicenses} valid`}
        />
        <StatTile label="Units (total)" value={units.length} />
      </div>

      <Card title="Recent actions" eyebrow="Live audit feed">
        <ul className="flex flex-col gap-3">
          {audit.slice(0, 5).map((a) => (
            <li key={a.id} className="flex items-baseline justify-between gap-4 text-sm">
              <span className="text-ink">{a.message}</span>
              <span className="lot-code shrink-0 text-[11px] text-slate">
                {formatDate(a.at)}
              </span>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}

function DrugTypesPanel() {
  const { drugTypes, registerDrugType } = useSupply();
  const [name, setName] = useState("");
  const [generic, setGeneric] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !generic.trim()) return;
    registerDrugType(name.trim(), generic.trim());
    setName("");
    setGeneric("");
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
      <Card title="Registered drug types" eyebrow={`${drugTypes.length} total`}>
        <Table>
          <THead columns={["Name", "Generic name", "Registered"]} />
          <tbody>
            {drugTypes.map((d) => (
              <TRow key={d.id}>
                <TCell className="font-medium text-ink">{d.name}</TCell>
                <TCell className="text-slate">{d.genericName}</TCell>
                <TCell className="lot-code text-slate">
                  {formatDate(d.createdAt)}
                </TCell>
              </TRow>
            ))}
          </tbody>
        </Table>
      </Card>

      <Card title="Register drug type">
        <form onSubmit={submit} className="flex flex-col gap-3">
          <Input
            label="Name"
            placeholder="e.g. Drug Z"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <Input
            label="Generic name"
            placeholder="e.g. Ibuprofen 400mg"
            value={generic}
            onChange={(e) => setGeneric(e.target.value)}
          />
          <Button type="submit" className="mt-1">
            Register drug type
          </Button>
        </form>
      </Card>
    </div>
  );
}

function LicensesPanel() {
  const { licenses, drugTypes, participants, issueLicense, revokeLicense, prolongLicense } =
    useSupply();
  const manufacturers = useMemo(
    () => participants.filter((p) => p.role === "manufacturer"),
    [participants]
  );
  const [drugTypeId, setDrugTypeId] = useState(drugTypes[0]?.id ?? "");
  const [holderId, setHolderId] = useState(manufacturers[0]?.id ?? "");
  const [expiresAt, setExpiresAt] = useState("2027-01-01");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!drugTypeId || !holderId || !expiresAt) return;
    issueLicense(drugTypeId, holderId, new Date(expiresAt).toISOString());
  }

  function prolong(licenseId: string) {
    const in90 = new Date();
    in90.setDate(in90.getDate() + 90);
    prolongLicense(licenseId, in90.toISOString());
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
      <Card title="Licenses" eyebrow={`${licenses.length} total`}>
        <Table>
          <THead columns={["License", "Drug type", "Holder", "Status", "Expires", "Action"]} />
          <tbody>
            {licenses.map((l) => {
              const drug = drugTypes.find((d) => d.id === l.drugTypeId);
              const holder = participants.find((p) => p.id === l.holderId);
              return (
                <TRow key={l.id}>
                  <TCell className="lot-code text-ink">{l.id}</TCell>
                  <TCell>{drug?.name ?? "—"}</TCell>
                  <TCell>{holder?.name ?? "—"}</TCell>
                  <TCell>
                    <Badge tone={statusTone(l.status)}>{l.status}</Badge>
                  </TCell>
                  <TCell className="text-slate">{formatDate(l.expiresAt)}</TCell>
                  <TCell>
                    {l.status !== "revoked" ? (
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="secondary"
                          onClick={() => prolong(l.id)}
                        >
                          Prolong
                        </Button>
                        <Button
                          size="sm"
                          variant="danger"
                          onClick={() => revokeLicense(l.id)}
                        >
                          Revoke
                        </Button>
                      </div>
                    ) : (
                      <span className="text-xs text-slate">—</span>
                    )}
                  </TCell>
                </TRow>
              );
            })}
          </tbody>
        </Table>
      </Card>

      <Card title="Issue license">
        <form onSubmit={submit} className="flex flex-col gap-3">
          <Select
            label="Drug type"
            value={drugTypeId}
            onChange={(e) => setDrugTypeId(e.target.value)}
          >
            {drugTypes.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </Select>
          <Select
            label="Holder (manufacturer)"
            value={holderId}
            onChange={(e) => setHolderId(e.target.value)}
          >
            {manufacturers.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name}
              </option>
            ))}
          </Select>
          <Input
            label="Expires"
            type="date"
            value={expiresAt}
            onChange={(e) => setExpiresAt(e.target.value)}
          />
          <Button type="submit" className="mt-1">
            Issue license
          </Button>
        </form>
      </Card>
    </div>
  );
}

function ParticipantsPanel() {
  const { participants, registerParticipant } = useSupply();
  const [name, setName] = useState("");
  const [role, setRole] = useState<"manufacturer" | "pharmacy">("manufacturer");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;
    registerParticipant(name.trim(), role);
    setName("");
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
      <Card title="Participants" eyebrow={`${participants.length} total`}>
        <Table>
          <THead columns={["Name", "Role", "Registered"]} />
          <tbody>
            {participants.map((p) => (
              <TRow key={p.id}>
                <TCell className="font-medium text-ink">{p.name}</TCell>
                <TCell>
                  <Badge tone="neutral">{p.role}</Badge>
                </TCell>
                <TCell className="lot-code text-slate">
                  {formatDate(p.registeredAt)}
                </TCell>
              </TRow>
            ))}
          </tbody>
        </Table>
      </Card>

      <Card title="Register organization">
        <form onSubmit={submit} className="flex flex-col gap-3">
          <Input
            label="Organization name"
            placeholder="e.g. Northstar Pharma"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <Select
            label="Role"
            value={role}
            onChange={(e) => setRole(e.target.value as "manufacturer" | "pharmacy")}
          >
            <option value="manufacturer">Manufacturer</option>
            <option value="pharmacy">Pharmacy</option>
          </Select>
          <Button type="submit" className="mt-1">
            Register organization
          </Button>
        </form>
      </Card>
    </div>
  );
}

function AuditPanel() {
  const { audit } = useSupply();
  return (
    <Card title="Audit log" eyebrow="Read only">
      <Table>
        <THead columns={["When", "Actor", "Event"]} />
        <tbody>
          {audit.map((a) => (
            <TRow key={a.id}>
              <TCell className="lot-code text-slate">{formatDateTime(a.at)}</TCell>
              <TCell>
                <Badge tone="neutral">{a.actor}</Badge>
              </TCell>
              <TCell className="text-ink">{a.message}</TCell>
            </TRow>
          ))}
        </tbody>
      </Table>
    </Card>
  );
}
