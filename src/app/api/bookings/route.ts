import { NextRequest, NextResponse } from "next/server";
import { randomInt, randomUUID } from "node:crypto";
import {
  CLIENT_CONSENT_CLAUSES,
  CONSENT_POLICY_VERSION,
  PARTNERS,
  SERVICES,
} from "@/data/gopartner";
import {
  BookingRecord,
  getStoreSummary,
  saveBooking,
} from "@/lib/consent-store";

export async function GET() {
  const summary = await getStoreSummary();
  return NextResponse.json(summary);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const service = SERVICES.find((s) => s.id === body.serviceId);
    const partner = PARTNERS.find((p) => p.id === body.partnerId);

    if (!service || !partner) {
      return NextResponse.json(
        { error: "Invalid service or partner selected." },
        { status: 400 }
      );
    }

    const clientName = String(body.clientName || "").trim();
    const clientPhone = String(body.clientPhone || "").trim();
    const publicVenue = String(body.publicVenue || "").trim();
    const meetingDate = String(body.meetingDate || "").trim();
    const meetingTime = String(body.meetingTime || "").trim();
    const acceptedClauses = Array.isArray(body.acceptedClauses)
      ? body.acceptedClauses.map(String)
      : [];

    if (!clientName || clientName.length < 2) {
      return NextResponse.json(
        { error: "Please enter your full legal name for digital consent." },
        { status: 400 }
      );
    }

    if (!/^\d{10}$/.test(clientPhone.replace(/\D/g, "").slice(-10))) {
      return NextResponse.json(
        { error: "Please enter a valid 10-digit mobile number." },
        { status: 400 }
      );
    }

    if (!publicVenue || publicVenue.length < 4) {
      return NextResponse.json(
        {
          error:
            "A valid public venue (e.g., mall, cafe, cinema, hospital) is mandatory.",
        },
        { status: 400 }
      );
    }

    if (!meetingDate || !meetingTime) {
      return NextResponse.json(
        { error: "Please select a meeting date and time." },
        { status: 400 }
      );
    }

    const requiredClauseIds = CLIENT_CONSENT_CLAUSES.map((c) => c.id);
    const hasAllClauses = requiredClauseIds.every((id) =>
      acceptedClauses.includes(id)
    );
    if (!hasAllClauses) {
      return NextResponse.json(
        {
          error:
            "All 4 mandatory safety, 18+, platonic & liability consent boxes must be checked.",
        },
        { status: 400 }
      );
    }

    if (!body.otpVerified) {
      return NextResponse.json(
        { error: "Please verify your mobile OTP before confirming." },
        { status: 400 }
      );
    }

    const now = new Date().toISOString();
    const forwardedFor = req.headers.get("x-forwarded-for");
    const ipAddress =
      forwardedFor?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      "127.0.0.1";
    const userAgent = req.headers.get("user-agent") || "unknown";

    const booking: BookingRecord = {
      bookingId: `GP-BK-${randomUUID().slice(0, 8).toUpperCase()}`,
      preference:
        body.preference === "Girlfriend" || body.preference === "Boyfriend"
          ? body.preference
          : "Any",
      serviceId: service.id,
      serviceTitle: service.title,
      priceInr: service.priceInr,
      durationLabel: service.durationLabel,
      partnerId: partner.id,
      partnerName: partner.name,
      city: String(body.city || partner.city),
      meetingDate,
      meetingTime,
      publicVenue,
      notes: body.notes ? String(body.notes).slice(0, 280) : undefined,
      startOtp: String(randomInt(1000, 9999)),
      endOtp: String(randomInt(1000, 9999)),
      status: "confirmed_awaiting_partner_otp",
      clientConsent: {
        consentId: `GP-CNS-${randomUUID().slice(0, 8).toUpperCase()}`,
        actorRole: "client",
        actorName: clientName,
        actorPhone: clientPhone,
        policyVersion: CONSENT_POLICY_VERSION,
        acceptedClauses,
        ipAddress,
        userAgent,
        otpVerifiedAt: now,
        createdAtUtc: now,
      },
      createdAtUtc: now,
    };

    const saved = await saveBooking(booking);
    return NextResponse.json({ booking: saved }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to process booking consent request." },
      { status: 500 }
    );
  }
}
