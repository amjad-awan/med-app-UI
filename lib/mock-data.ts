import {
  AuditEntry,
  DrugType,
  License,
  MedicineUnit,
  Participant,
} from "./types";

export const seedDrugTypes: DrugType[] = [
  {
    id: "dt-001",
    name: "Drug A",
    genericName: "Paracetamol 500mg",
    createdAt: "2026-01-05T09:00:00Z",
  },
  {
    id: "dt-002",
    name: "Drug B",
    genericName: "Amoxicillin 250mg",
    createdAt: "2026-01-12T09:00:00Z",
  },
  {
    id: "dt-003",
    name: "Drug X",
    genericName: "Insulin Glargine",
    createdAt: "2026-09-20T09:00:00Z",
  },
  {
    id: "dt-004",
    name: "Drug Y",
    genericName: "Metformin 850mg",
    createdAt: "2026-10-01T09:00:00Z",
  },
];

export const seedParticipants: Participant[] = [
  {
    id: "org-pharmacorp",
    name: "PharmaCorp",
    role: "manufacturer",
    registeredAt: "2026-01-03T09:00:00Z",
  },
  {
    id: "org-vitalgen",
    name: "VitalGen Labs",
    role: "manufacturer",
    registeredAt: "2026-02-14T09:00:00Z",
  },
  {
    id: "org-citypharmacy",
    name: "City Pharmacy",
    role: "pharmacy",
    registeredAt: "2026-01-18T09:00:00Z",
  },
  {
    id: "org-wellspring",
    name: "Wellspring Pharmacy",
    role: "pharmacy",
    registeredAt: "2026-03-02T09:00:00Z",
  },
];

export const seedLicenses: License[] = [
  {
    id: "L-001",
    drugTypeId: "dt-001",
    holderId: "org-pharmacorp",
    status: "valid",
    issuedAt: "2026-01-06T09:00:00Z",
    expiresAt: "2026-12-31T00:00:00Z",
  },
  {
    id: "L-002",
    drugTypeId: "dt-002",
    holderId: "org-pharmacorp",
    status: "expiring",
    issuedAt: "2026-01-06T09:00:00Z",
    expiresAt: "2026-08-15T00:00:00Z",
  },
  {
    id: "L-003",
    drugTypeId: "dt-003",
    holderId: "org-vitalgen",
    status: "valid",
    issuedAt: "2026-09-21T09:00:00Z",
    expiresAt: "2027-09-21T00:00:00Z",
  },
  {
    id: "L-004",
    drugTypeId: "dt-004",
    holderId: "org-vitalgen",
    status: "revoked",
    issuedAt: "2026-01-06T09:00:00Z",
    expiresAt: "2026-09-28T00:00:00Z",
  },
];

export const seedUnits: MedicineUnit[] = [
  {
    id: "550e8400-e29b-41d4-a716-446655440000",
    drugTypeId: "dt-001",
    manufacturerId: "org-pharmacorp",
    currentOwnerLabel: "City Pharmacy",
    currentOwnerId: "org-citypharmacy",
    status: "active",
    expiresAt: "2026-08-01T00:00:00Z",
    createdAt: "2026-01-15T10:00:00Z",
    history: [
      {
        fromLabel: "System",
        toLabel: "PharmaCorp (Manufacturer)",
        at: "2026-01-15T10:00:00Z",
      },
      {
        fromLabel: "PharmaCorp",
        toLabel: "City Pharmacy",
        at: "2026-02-20T14:30:00Z",
      },
    ],
  },
  {
    id: "6b1f3a2c-7d4e-4a11-9c2b-8e5f0a1d2c3b",
    drugTypeId: "dt-003",
    manufacturerId: "org-vitalgen",
    currentOwnerLabel: "VitalGen Labs (Manufacturer)",
    currentOwnerId: null,
    status: "active",
    expiresAt: "2027-03-10T00:00:00Z",
    createdAt: "2026-09-25T11:00:00Z",
    history: [
      {
        fromLabel: "System",
        toLabel: "VitalGen Labs (Manufacturer)",
        at: "2026-09-25T11:00:00Z",
      },
    ],
  },
  {
    id: "a3d8f9e0-1234-4c56-8abc-9f0e1d2c3b4a",
    drugTypeId: "dt-002",
    manufacturerId: "org-pharmacorp",
    currentOwnerLabel: "Wellspring Pharmacy",
    currentOwnerId: "org-wellspring",
    status: "dispensed",
    expiresAt: "2026-07-01T00:00:00Z",
    createdAt: "2026-01-20T08:00:00Z",
    history: [
      {
        fromLabel: "System",
        toLabel: "PharmaCorp (Manufacturer)",
        at: "2026-01-20T08:00:00Z",
      },
      {
        fromLabel: "PharmaCorp",
        toLabel: "Wellspring Pharmacy",
        at: "2026-03-11T09:15:00Z",
      },
      {
        fromLabel: "Wellspring Pharmacy",
        toLabel: "Citizen (ID •••482)",
        at: "2026-04-02T16:45:00Z",
      },
    ],
  },
];

export const seedAudit: AuditEntry[] = [
  {
    id: "a-1",
    at: "2026-10-02T10:00:00Z",
    message: 'License issued to PharmaCorp for "Drug X"',
    actor: "Government",
  },
  {
    id: "a-2",
    at: "2026-10-01T09:30:00Z",
    message: 'Drug type "Drug Y" registered',
    actor: "Government",
  },
  {
    id: "a-3",
    at: "2026-09-28T15:00:00Z",
    message: "License L-004 revoked",
    actor: "Government",
  },
];
