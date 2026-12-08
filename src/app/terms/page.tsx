import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";

export default function TermsPage() {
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

        <div className="mt-6 flex items-center gap-2">
          <span className="rounded-full bg-[#E6DFFF] px-3 py-1 font-mono-num text-[11px] font-medium">
            TERMS & INDEMNITY
          </span>
          <span className="inline-flex items-center gap-1 text-xs text-[#5F5E59]">
            <ShieldCheck className="h-3.5 w-3.5" />
            Policy v1.2
          </span>
        </div>

        <h1 className="mt-4 font-display text-3xl font-semibold tracking-tight">
          Terms of Service & Intermediary Framework
        </h1>
        <p className="mt-3 rounded-2xl border border-[#FFF2A6] bg-[#FFF2A6]/40 p-3.5 text-xs leading-relaxed text-[#151513]">
          <strong>Draft Compliance Notice:</strong> Have an Indian cyber &
          corporate counsel review and localize these terms (including your
          registered entity name and arbitration seat) before commercial launch.
        </p>

        <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#5F5E59]">
          <section>
            <h2 className="font-display text-lg font-semibold text-[#151513]">
              1. Intermediary Marketplace Status (IT Act Section 79)
            </h2>
            <p className="mt-1.5">
              GoPartner operates solely as a technology intermediary marketplace
              connecting consenting 18+ clients and independent social partners.
              GoPartner does not employ partners, direct their personal lives,
              or guarantee personal compatibility.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-[#151513]">
              2. Strictly Platonic & Anti-Solicitation Covenant
            </h2>
            <p className="mt-1.5">
              All bookings are strictly platonic (movies, coffee, concerts,
              gaming, shopping, errands, elder/medical support, networking).
              Sexual services, escorting, harassment, coercion, or illegal
              substances are strictly prohibited and result in immediate
              permanent account termination and reporting to authorities.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-[#151513]">
              3. Mandatory Dual Digital Consent & Assumption of Risk
            </h2>
            <p className="mt-1.5">
              Before any meetup is confirmed, both the Client and the Partner
              execute an OTP-verified clickwrap consent agreement logging their
              18+ confirmation, platonic pledge, public-venue commitment, IP
              address, and timestamp. Both parties acknowledge personal
              responsibility for their behavior during offline meetups.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-semibold text-[#151513]">
              4. Indemnification & Limitation of Liability
            </h2>
            <p className="mt-1.5">
              To the fullest extent permitted by applicable Indian law, Users
              and Partners agree to indemnify and hold GoPartner harmless from
              any personal disputes, misconduct, or claims arising from
              individual behavior outside platform rules, while GoPartner
              maintains escrow holds, SOS escalation, and full cooperation with
              lawful investigative requests.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
