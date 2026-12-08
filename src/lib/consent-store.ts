import { promises as fs } from "node:fs";
import path from "node:path";

export interface ConsentAuditRecord {
  consentId: string;
  actorRole: "client" | "partner";
  actorName: string;
  actorPhone: string;
  policyVersion: string;
  acceptedClauses: string[];
  ipAddress: string;
  userAgent: string;
  otpVerifiedAt: string;
  createdAtUtc: string;
}

export interface BookingRecord {
  bookingId: string;
  preference: "Girlfriend" | "Boyfriend" | "Any";
  serviceId: string;
  serviceTitle: string;
  priceInr: number;
  durationLabel: string;
  partnerId: string;
  partnerName: string;
  city: string;
  meetingDate: string;
  meetingTime: string;
  publicVenue: string;
  notes?: string;
  startOtp: string;
  endOtp: string;
  status: "confirmed_awaiting_partner_otp" | "active" | "completed";
  clientConsent: ConsentAuditRecord;
  createdAtUtc: string;
}

export interface PartnerApplicationRecord {
  applicationId: string;
  fullName: string;
  age: number;
  genderRole: "Girlfriend" | "Boyfriend";
  city: string;
  area: string;
  phone: string;
  upiId: string;
  selectedServiceIds: string[];
  languages: string[];
  bio: string;
  idType: "Aadhaar" | "PAN" | "Driving License" | "Passport";
  idLast4: string;
  status: "pending_kyc_review";
  partnerConsent: ConsentAuditRecord;
  createdAtUtc: string;
}

interface StoreShape {
  bookings: BookingRecord[];
  partnerApplications: PartnerApplicationRecord[];
}

const DATA_FILE = path.join(process.cwd(), "data", "gopartner-db.json");

let memoryFallback: StoreShape = {
  bookings: [],
  partnerApplications: [],
};

async function readStore(): Promise<StoreShape> {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf8");
    const parsed = JSON.parse(raw) as StoreShape;
    return {
      bookings: Array.isArray(parsed.bookings) ? parsed.bookings : [],
      partnerApplications: Array.isArray(parsed.partnerApplications)
        ? parsed.partnerApplications
        : [],
    };
  } catch {
    return memoryFallback;
  }
}

async function writeStore(data: StoreShape): Promise<void> {
  memoryFallback = data;
  try {
    await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
    await fs.writeFile(DATA_FILE, JSON.stringify(data, null, 2), "utf8");
  } catch {
    // Fallback to in-memory store if filesystem is read-only
  }
}

export async function saveBooking(record: BookingRecord): Promise<BookingRecord> {
  const store = await readStore();
  store.bookings.unshift(record);
  await writeStore(store);
  return record;
}

export async function savePartnerApplication(
  record: PartnerApplicationRecord
): Promise<PartnerApplicationRecord> {
  const store = await readStore();
  store.partnerApplications.unshift(record);
  await writeStore(store);
  return record;
}

export async function getStoreSummary() {
  const store = await readStore();
  return {
    totalBookings: store.bookings.length,
    totalPartnerApplications: store.partnerApplications.length,
    recentBookings: store.bookings.slice(0, 5).map((b) => ({
      bookingId: b.bookingId,
      serviceTitle: b.serviceTitle,
      partnerName: b.partnerName,
      city: b.city,
      consentId: b.clientConsent.consentId,
      createdAtUtc: b.createdAtUtc,
    })),
  };
}
