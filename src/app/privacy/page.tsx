import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#FAF8F5] px-3.5 py-8 text-[#151513] sm:px-6 sm:py-12">
      <div className="mx-auto max-w-3xl rounded-3xl border border-[#E5E0D5] bg-white p-5 sm:p-10 2xl:max-w-4xl">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5F5E59] hover:text-[#151513]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to GoPartner
        </Link>

        <span className="mt-6 inline-block rounded-full bg-[#D6F4EB] px-3 py-1 font-mono-num text-[11px] font-medium">
          PRIVACY & DATA RETENTION
        </span>

        <h1 className="mt-4 font-display text-3xl font-semibold tracking-tight">
          Privacy Policy & Consent Audit Logs
        </h1>

        <div className="mt-6 space-y-5 text-sm leading-relaxed text-[#5F5E59]">
          <p>
            GoPartner collects only the minimum personal data needed to verify
            18+ identity (KYC), facilitate safe public-venue bookings, and
            maintain tamper-evident digital consent records.
          </p>
          <p>
            <strong>Consent Audit Records:</strong> When a user or partner
            accepts booking consent, GoPartner records their consent ID, policy
            version, accepted clauses, OTP verification timestamp, and request
            IP/user-agent solely for safety, dispute resolution, and legal
            compliance under Indian IT Rules 2021 and the Digital Personal Data
            Protection (DPDP) Act.
          </p>
          <p>
            <strong>Grievance Officer:</strong> For takedowns, safety reports,
            or data deletion requests, contact{" "}
            <span className="font-mono-num text-[#151513]">
              safety@gopartner.in
            </span>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
