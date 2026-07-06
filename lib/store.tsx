"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import {
  AuditEntry,
  DrugType,
  License,
  MedicineUnit,
  Participant,
} from "./types";
import {
  seedAudit,
  seedDrugTypes,
  seedLicenses,
  seedParticipants,
  seedUnits,
} from "./mock-data";
import { generateUUID } from "./utils";

interface SupplyState {
  drugTypes: DrugType[];
  participants: Participant[];
  licenses: License[];
  units: MedicineUnit[];
  audit: AuditEntry[];
}

interface SupplyActions {
  registerDrugType: (name: string, genericName: string) => void;
  registerParticipant: (
    name: string,
    role: "manufacturer" | "pharmacy"
  ) => void;
  issueLicense: (drugTypeId: string, holderId: string, expiresAt: string) => void;
  revokeLicense: (licenseId: string) => void;
  prolongLicense: (licenseId: string, newExpiresAt: string) => void;
  createUnit: (
    drugTypeId: string,
    manufacturerId: string,
    expiresAt: string
  ) => MedicineUnit;
  transferToPharmacy: (unitId: string, pharmacyId: string) => string | null;
  transferToCitizen: (unitId: string, citizenId: string) => string | null;
  findUnit: (unitId: string) => MedicineUnit | undefined;
  logAudit: (message: string, actor: string) => void;
}

type SupplyContextValue = SupplyState & SupplyActions;

const SupplyContext = createContext<SupplyContextValue | null>(null);

export function SupplyProvider({ children }: { children: React.ReactNode }) {
  const [drugTypes, setDrugTypes] = useState<DrugType[]>(seedDrugTypes);
  const [participants, setParticipants] =
    useState<Participant[]>(seedParticipants);
  const [licenses, setLicenses] = useState<License[]>(seedLicenses);
  const [units, setUnits] = useState<MedicineUnit[]>(seedUnits);
  const [audit, setAudit] = useState<AuditEntry[]>(seedAudit);

  const logAudit = useCallback((message: string, actor: string) => {
    setAudit((prev) => [
      { id: generateUUID(), at: new Date().toISOString(), message, actor },
      ...prev,
    ]);
  }, []);

  const registerDrugType = useCallback(
    (name: string, genericName: string) => {
      const dt: DrugType = {
        id: `dt-${generateUUID().slice(0, 8)}`,
        name,
        genericName,
        createdAt: new Date().toISOString(),
      };
      setDrugTypes((prev) => [dt, ...prev]);
      logAudit(`Drug type "${name}" registered`, "Government");
    },
    [logAudit]
  );

  const registerParticipant = useCallback(
    (name: string, role: "manufacturer" | "pharmacy") => {
      const p: Participant = {
        id: `org-${generateUUID().slice(0, 8)}`,
        name,
        role,
        registeredAt: new Date().toISOString(),
      };
      setParticipants((prev) => [p, ...prev]);
      logAudit(
        `${role === "manufacturer" ? "Manufacturer" : "Pharmacy"} "${name}" registered`,
        "Government"
      );
    },
    [logAudit]
  );

  const issueLicense = useCallback(
    (drugTypeId: string, holderId: string, expiresAt: string) => {
      const l: License = {
        id: `L-${String(licenses.length + 1).padStart(3, "0")}`,
        drugTypeId,
        holderId,
        status: "valid",
        issuedAt: new Date().toISOString(),
        expiresAt,
      };
      setLicenses((prev) => [l, ...prev]);
      const drug = drugTypes.find((d) => d.id === drugTypeId);
      const holder = participants.find((p) => p.id === holderId);
      logAudit(
        `License issued to ${holder?.name ?? "participant"} (${drug?.name ?? "drug"})`,
        "Government"
      );
    },
    [licenses.length, drugTypes, participants, logAudit]
  );

  const revokeLicense = useCallback(
    (licenseId: string) => {
      setLicenses((prev) =>
        prev.map((l) => (l.id === licenseId ? { ...l, status: "revoked" } : l))
      );
      logAudit(`License ${licenseId} revoked`, "Government");
    },
    [logAudit]
  );

  const prolongLicense = useCallback(
    (licenseId: string, newExpiresAt: string) => {
      setLicenses((prev) =>
        prev.map((l) =>
          l.id === licenseId
            ? { ...l, expiresAt: newExpiresAt, status: "valid" }
            : l
        )
      );
      logAudit(`License ${licenseId} prolonged to ${newExpiresAt}`, "Government");
    },
    [logAudit]
  );

  const createUnit = useCallback(
    (drugTypeId: string, manufacturerId: string, expiresAt: string) => {
      const manufacturer = participants.find((p) => p.id === manufacturerId);
      const unit: MedicineUnit = {
        id: generateUUID(),
        drugTypeId,
        manufacturerId,
        currentOwnerLabel: `${manufacturer?.name ?? "Manufacturer"} (Manufacturer)`,
        currentOwnerId: null,
        status: "active",
        expiresAt,
        createdAt: new Date().toISOString(),
        history: [
          {
            fromLabel: "System",
            toLabel: `${manufacturer?.name ?? "Manufacturer"} (Manufacturer)`,
            at: new Date().toISOString(),
          },
        ],
      };
      setUnits((prev) => [unit, ...prev]);
      logAudit(`Unit created for ${manufacturer?.name ?? "manufacturer"}`, manufacturer?.name ?? "Manufacturer");
      return unit;
    },
    [participants, logAudit]
  );

  const transferToPharmacy = useCallback(
    (unitId: string, pharmacyId: string): string | null => {
      const unit = units.find((u) => u.id === unitId);
      const pharmacy = participants.find((p) => p.id === pharmacyId);
      if (!unit) return "No unit found for this code. Check the code and try again.";
      if (!pharmacy) return "Select a destination pharmacy.";
      if (unit.currentOwnerId !== null)
        return "This unit is no longer held by a manufacturer.";
      setUnits((prev) =>
        prev.map((u) =>
          u.id === unitId
            ? {
                ...u,
                currentOwnerLabel: pharmacy.name,
                currentOwnerId: pharmacy.id,
                history: [
                  ...u.history,
                  {
                    fromLabel: u.currentOwnerLabel,
                    toLabel: pharmacy.name,
                    at: new Date().toISOString(),
                  },
                ],
              }
            : u
        )
      );
      logAudit(`Unit ${unitId.slice(0, 8)}… transferred to ${pharmacy.name}`, "Manufacturer");
      return null;
    },
    [units, participants, logAudit]
  );

  const transferToCitizen = useCallback(
    (unitId: string, citizenId: string): string | null => {
      const unit = units.find((u) => u.id === unitId);
      if (!unit) return "No unit found for this code. Check the code and try again.";
      if (!unit.currentOwnerId)
        return "This unit is not currently held by a pharmacy.";
      if (unit.status !== "active") return "This unit has already been dispensed.";
      setUnits((prev) =>
        prev.map((u) =>
          u.id === unitId
            ? {
                ...u,
                status: "dispensed",
                currentOwnerLabel: `Citizen (ID •••${citizenId.slice(-3)})`,
                history: [
                  ...u.history,
                  {
                    fromLabel: u.currentOwnerLabel,
                    toLabel: `Citizen (ID •••${citizenId.slice(-3)})`,
                    at: new Date().toISOString(),
                  },
                ],
              }
            : u
        )
      );
      logAudit(`Unit ${unitId.slice(0, 8)}… dispensed to citizen`, "Pharmacy");
      return null;
    },
    [units, logAudit]
  );

  const findUnit = useCallback(
    (unitId: string) => units.find((u) => u.id === unitId.trim()),
    [units]
  );

  const value = useMemo<SupplyContextValue>(
    () => ({
      drugTypes,
      participants,
      licenses,
      units,
      audit,
      registerDrugType,
      registerParticipant,
      issueLicense,
      revokeLicense,
      prolongLicense,
      createUnit,
      transferToPharmacy,
      transferToCitizen,
      findUnit,
      logAudit,
    }),
    [
      drugTypes,
      participants,
      licenses,
      units,
      audit,
      registerDrugType,
      registerParticipant,
      issueLicense,
      revokeLicense,
      prolongLicense,
      createUnit,
      transferToPharmacy,
      transferToCitizen,
      findUnit,
      logAudit,
    ]
  );

  return (
    <SupplyContext.Provider value={value}>{children}</SupplyContext.Provider>
  );
}

export function useSupply(): SupplyContextValue {
  const ctx = useContext(SupplyContext);
  if (!ctx) throw new Error("useSupply must be used within SupplyProvider");
  return ctx;
}
