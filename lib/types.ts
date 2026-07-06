export type Role = "government" | "manufacturer" | "pharmacy" | "public";

export type LicenseStatus = "valid" | "expiring" | "revoked";

export type UnitStatus = "active" | "dispensed" | "expired";

export interface DrugType {
  id: string;
  name: string;
  genericName: string;
  createdAt: string;
}

export interface Participant {
  id: string;
  name: string;
  role: "manufacturer" | "pharmacy";
  registeredAt: string;
}

export interface License {
  id: string;
  drugTypeId: string;
  holderId: string; // Participant id (manufacturer)
  status: LicenseStatus;
  issuedAt: string;
  expiresAt: string;
}

export interface CustodyEvent {
  fromLabel: string;
  toLabel: string;
  at: string;
}

export interface MedicineUnit {
  id: string; // UUID
  drugTypeId: string;
  manufacturerId: string;
  currentOwnerLabel: string;
  currentOwnerId: string | null; // pharmacy id once transferred, null = with manufacturer
  status: UnitStatus;
  expiresAt: string;
  createdAt: string;
  history: CustodyEvent[];
}

export interface AuditEntry {
  id: string;
  at: string;
  message: string;
  actor: string;
}
