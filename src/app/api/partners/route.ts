import { NextRequest, NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import {
  CONSENT_POLICY_VERSION,
  PARTNER_CONSENT_CLAUSES,
} from "@/data/gopartner";
import {
  PartnerApplicationRecord,
  savePartnerApplication,
} from "@/lib/consent-store";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const fullName = String(body.fullName || "").trim();
    const age = Number(body.age);
    const phone = String(body.phone || "").trim();
    const city = String(body.city || "").trim();
    const area = String(body.area || "").trim();
    const upiId = String(body.upiId || "").trim();
    const bio = String(body.bio || "").trim();
    const idLast4 = String(body.idLast4 || "").trim();
    const selectedServiceIds = Array.isArray(body.selectedServiceIds)
      ? body.selectedServiceIds.map(String)
      : [];
    const languages = Array.isArray(body.languages)
      ? body.languages.map(String)
      : ["English", "Hindi"];
    const acceptedClauses = Array.isArray(body.acceptedClauses)
      ? body.acceptedClauses.map(String)
      : [];

    if (!fullName || fullName.length < 2) {
      return NextResponse.json(
        { error: "Please enter your full legal name." },
        { status: 400 }
      );
    }

    if (!Number.isFinite(age) || age < 18 || age > 65) {
      return NextResponse.json(
        { error: "Partners must be 18+ years old." },
        { status: 400 }
      );
    }

    if (!/^\d{10}$/.test(phone.replace(/\D/g, "").slice(-10))) {
      return NextResponse.json(
        { error: "Please enter a valid 10-digit phone number." },
        { status: 400 }
      );
    }

    if (!city || !area) {
      return NextResponse.json(
        { error: "Please enter your city and preferred neighborhood." },
        { status: 400 }
      );
    }

    if (!upiId || !upiId.includes("@")) {
      return NextResponse.json(
        { error: "Please enter a valid UPI ID (e.g., name@okicici) for escrow payouts." },
        { status: 400 }
      );
    }

    if (selectedServiceIds.length === 0) {
      return NextResponse.json(
        { error: "Select at least 1 service you want to offer." },
        { status: 400 }
      );
    }

    if (!/^\d{4}$/.test(idLast4)) {
      return NextResponse.json(
        { error: "Enter the last 4 digits of your Government ID for KYC." },
        { status: 400 }
      );
    }

    const requiredClauseIds = PARTNER_CONSENT_CLAUSES.map((c) => c.id);
    const hasAllClauses = requiredClauseIds.every((id) =>
      acceptedClauses.includes(id)
    );
    if (!hasAllClauses) {
      return NextResponse.json(
        {
          error:
            "All Partner Code of Conduct & Digital Consent clauses must be accepted.",
        },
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

    const application: PartnerApplicationRecord = {
      applicationId: `GP-PTR-${randomUUID().slice(0, 8).toUpperCase()}`,
      fullName,
      age,
      genderRole: body.genderRole === "Boyfriend" ? "Boyfriend" : "Girlfriend",
      city,
      area,
      phone,
      upiId,
      selectedServiceIds,
      languages,
      bio: bio || "Friendly, punctual & strictly platonic social companion.",
      idType:
        body.idType === "PAN" ||
        body.idType === "Driving License" ||
        body.idType === "Passport"
          ? body.idType
          : "Aadhaar",
      idLast4,
      status: "pending_kyc_review",
      partnerConsent: {
        consentId: `GP-PCNS-${randomUUID().slice(0, 8).toUpperCase()}`,
        actorRole: "partner",
        actorName: fullName,
        actorPhone: phone,
        policyVersion: CONSENT_POLICY_VERSION,
        acceptedClauses,
        ipAddress,
        userAgent,
        otpVerifiedAt: now,
        createdAtUtc: now,
      },
      createdAtUtc: now,
    };

    const saved = await savePartnerApplication(application);
    return NextResponse.json({ application: saved }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to submit partner application." },
      { status: 500 }
    );
  }
}
