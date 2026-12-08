import Link from "next/link";
import { ArrowLeft, Lock, MapPin, ShieldAlert } from "lucide-react";

export default function SafetyPage() {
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

        <span className="mt-6 inline-block rounded-full bg-[#C4F567] px-3 py-1 font-mono-num text-[11px] font-medium">
          SAFETY & CONSENT PROTOCOL
        </span>

        <h1 className="mt-4 font-display text-3xl font-semibold tracking-tight">
          How GoPartner Captures Mutual Consent & Keeps Meetups Safe
        </h1>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-[#E5E0D5] bg-[#FAF8F5] p-4">
            <Lock className="h-5 w-5 text-[#151513]" />
            <h2 className="mt-2.5 font-display text-sm font-semibold">
              1. OTP Consent Lock
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-[#5F5E59]">
              Every client and partner logs explicit 18+ & platonic consent
              with UTC timestamp and IP audit trail.
            </p>
          </div>
          <div className="rounded-2xl border border-[#E5E0D5] bg-[#FAF8F5] p-4">
            <MapPin className="h-5 w-5 text-[#151513]" />
            <h2 className="mt-2.5 font-display text-sm font-semibold">
              2. Public Venues Only
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-[#5F5E59]">
              Social bookings must happen at public places (cafes, malls,
              cinemas, concert venues). Private rooms are banned.
            </p>
          </div>
          <div className="rounded-2xl border border-[#E5E0D5] bg-[#FAF8F5] p-4">
            <ShieldAlert className="h-5 w-5 text-[#151513]" />
            <h2 className="mt-2.5 font-display text-sm font-semibold">
              3. Start/End OTP + SOS
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-[#5F5E59]">
              Session begins on Start OTP and escrow releases only on End OTP,
              with instant exit & SOS freeze available anytime.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
