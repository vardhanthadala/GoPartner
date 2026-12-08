"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  HiArrowRight,
  HiCheckBadge,
  HiCheckCircle,
  HiOutlineCreditCard,
  HiOutlineIdentification,
  HiOutlineMapPin,
  HiOutlinePhone,
  HiOutlineShieldCheck,
  HiOutlineUser,
} from "react-icons/hi2";
import { FiCheck, FiX } from "react-icons/fi";
import { CustomSelect } from "./ui/CustomSelect";
import {
  PARTNER_CONSENT_CLAUSES,
  PartnerGender,
  SERVICES,
} from "@/data/gopartner";
import type { PartnerApplicationRecord } from "@/lib/consent-store";

interface BecomePartnerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CITY_OPTIONS = [
  { value: "Bengaluru", label: "Bengaluru", meta: "BLR" },
  { value: "Mumbai", label: "Mumbai", meta: "BOM" },
  { value: "Delhi NCR", label: "Delhi NCR", meta: "DEL" },
  { value: "Hyderabad", label: "Hyderabad", meta: "HYD" },
  { value: "Pune", label: "Pune", meta: "PUN" },
  { value: "Chennai", label: "Chennai", meta: "MAA" },
];

const ID_TYPE_OPTIONS = [
  { value: "Aadhaar", label: "Aadhaar Card", badge: "DigiLocker / UIDAI" },
  { value: "PAN", label: "PAN Card", badge: "Income Tax ID" },
  { value: "Driving License", label: "Driving License", badge: "RTO Verified" },
  { value: "Passport", label: "Passport", badge: "Gov Issued" },
];

export function BecomePartnerModal({
  isOpen,
  onClose,
}: BecomePartnerModalProps) {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [fullName, setFullName] = useState("");
  const [age, setAge] = useState("22");
  const [genderRole, setGenderRole] = useState<PartnerGender>("Girlfriend");
  const [city, setCity] = useState("Bengaluru");
  const [area, setArea] = useState("");
  const [phone, setPhone] = useState("");
  const [bio, setBio] = useState("");
  const [selectedServiceIds, setSelectedServiceIds] = useState<string[]>([
    "coffee-partner",
    "movie-partner",
    "hanging-out",
  ]);
  const [idType, setIdType] = useState<
    "Aadhaar" | "PAN" | "Driving License" | "Passport"
  >("Aadhaar");
  const [idLast4, setIdLast4] = useState("");
  const [upiId, setUpiId] = useState("");
  const [acceptedClauses, setAcceptedClauses] = useState<string[]>([]);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedApp, setSubmittedApp] =
    useState<PartnerApplicationRecord | null>(null);

  if (!isOpen) return null;

  const toggleService = (id: string) => {
    setSelectedServiceIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleClause = (id: string) => {
    setAcceptedClauses((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = async () => {
    setError(null);
    if (acceptedClauses.length < PARTNER_CONSENT_CLAUSES.length) {
      setError("Please accept all 4 Partner Code of Conduct agreements.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/partners", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          age: Number(age),
          genderRole,
          city,
          area,
          phone,
          bio,
          selectedServiceIds,
          idType,
          idLast4,
          upiId,
          acceptedClauses,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not submit partner application.");
        return;
      }
      setSubmittedApp(data.application);
      setStep(4);
    } catch {
      setError("Network error submitting your application.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#151513]/40 p-2 backdrop-blur-xs sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Become a Partner"
    >
      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.97 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="relative flex max-h-[94vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-[#151513] bg-[#FAF8F5] shadow-[0_12px_40px_rgba(21,21,19,0.18)] 2xl:max-w-3xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-2 border-b border-[#E5E0D5] bg-white px-4 py-3.5 sm:px-7 sm:py-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-[#E6DFFF] px-2.5 py-0.5 font-mono-num text-[11px] font-medium text-[#151513]">
                PARTNER ONBOARDING · {step}/4
              </span>
              <span className="text-xs text-[#5F5E59]">
                Zero commission surprises · Instant UPI Escrow
              </span>
            </div>
            <h2 className="mt-1 font-display text-xl font-semibold tracking-tight text-[#151513]">
              {step === 1 && "Tell us your vibe & city"}
              {step === 2 && "Choose services, KYC ID & UPI"}
              {step === 3 && "Sign Partner Code of Conduct"}
              {step === 4 && "Application + Partner Consent Logged"}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="cursor-pointer rounded-full border border-[#E5E0D5] p-2 text-[#5F5E59] hover:border-[#151513] hover:text-[#151513]"
          >
            <FiX className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-4 py-4 sm:px-7 sm:py-5">
          {error && (
            <div className="mb-4 rounded-2xl border border-[#FF6B4A] bg-[#FFE8E2] px-4 py-3 text-sm text-[#7A200C]">
              {error}
            </div>
          )}

          {step === 1 && (
            <div className="space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-[#5F5E59]">
                  Listing Category
                </label>
                <div className="grid grid-cols-1 gap-2.5 min-[380px]:grid-cols-2">
                  {(["Girlfriend", "Boyfriend"] as const).map((role) => (
                    <button
                      key={role}
                      type="button"
                      onClick={() => setGenderRole(role)}
                      className={`cursor-pointer rounded-2xl border px-4 py-3 text-sm font-medium transition-all ${
                        genderRole === role
                          ? "border-[#151513] bg-[#E6DFFF] text-[#151513] shadow-[0_2px_0_#151513]"
                          : "border-[#E5E0D5] bg-white text-[#5F5E59]"
                      }`}
                    >
                      Join as {role} Partner
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-[#5F5E59]">
                    Full Legal Name
                  </label>
                  <div className="relative">
                    <HiOutlineUser className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8C8A82]" />
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="As on Gov ID"
                      className="w-full rounded-2xl border border-[#DED8CC] bg-white py-2.5 pl-10 pr-4 text-sm text-[#151513] placeholder:text-[#9C9A92] transition-all hover:border-[#151513]/50 focus:border-[#151513] focus:ring-4 focus:ring-[#E6DFFF]/70 focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-[#5F5E59]">
                    Age (18+)
                  </label>
                  <input
                    type="number"
                    min={18}
                    max={65}
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    className="w-full rounded-2xl border border-[#DED8CC] bg-white px-4 py-2.5 font-mono-num text-sm text-[#151513] transition-all hover:border-[#151513]/50 focus:border-[#151513] focus:ring-4 focus:ring-[#E6DFFF]/70 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-[#5F5E59]">
                    City
                  </label>
                  <CustomSelect
                    ariaLabel="City"
                    value={city}
                    options={CITY_OPTIONS}
                    onChange={setCity}
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-[#5F5E59]">
                    Neighborhood
                  </label>
                  <div className="relative">
                    <HiOutlineMapPin className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8C8A82]" />
                    <input
                      type="text"
                      value={area}
                      onChange={(e) => setArea(e.target.value)}
                      placeholder="e.g., Koramangala"
                      className="w-full rounded-2xl border border-[#DED8CC] bg-white py-2.5 pl-10 pr-4 text-sm text-[#151513] placeholder:text-[#9C9A92] transition-all hover:border-[#151513]/50 focus:border-[#151513] focus:ring-4 focus:ring-[#E6DFFF]/70 focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-[#5F5E59]">
                    Mobile Number
                  </label>
                  <div className="relative">
                    <HiOutlinePhone className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8C8A82]" />
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="10-digit mobile"
                      className="w-full rounded-2xl border border-[#DED8CC] bg-white py-2.5 pl-10 pr-4 text-sm text-[#151513] placeholder:text-[#9C9A92] transition-all hover:border-[#151513]/50 focus:border-[#151513] focus:ring-4 focus:ring-[#E6DFFF]/70 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-[#5F5E59]">
                  Short Bio & Interests
                </label>
                <textarea
                  rows={2}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="Share what kind of hangs you're great at (movies, coffee chats, concerts, board games)..."
                  className="w-full resize-none rounded-2xl border border-[#DED8CC] bg-white px-4 py-3 text-sm text-[#151513] placeholder:text-[#9C9A92] transition-all hover:border-[#151513]/50 focus:border-[#151513] focus:ring-4 focus:ring-[#E6DFFF]/70 focus:outline-none"
                />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5">
              <div>
                <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-[#5F5E59]">
                  Pick Services You Want to Offer ({selectedServiceIds.length}{" "}
                  selected)
                </label>
                <div className="grid max-h-52 grid-cols-1 gap-2 overflow-y-auto pr-1 sm:grid-cols-2">
                  {SERVICES.map((srv) => {
                    const active = selectedServiceIds.includes(srv.id);
                    return (
                      <button
                        key={srv.id}
                        type="button"
                        onClick={() => toggleService(srv.id)}
                        className={`cursor-pointer flex items-center justify-between rounded-xl border px-3 py-2 text-left text-xs transition-colors ${
                          active
                            ? "border-[#151513] bg-[#C4F567]/45 text-[#151513]"
                            : "border-[#E5E0D5] bg-white text-[#5F5E59]"
                        }`}
                      >
                        <span className="truncate font-medium">
                          {srv.title}
                        </span>
                        <span className="ml-2 shrink-0 font-mono-num text-[11px]">
                          ₹{srv.priceInr}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-[#5F5E59]">
                    18+ KYC Document
                  </label>
                  <CustomSelect
                    ariaLabel="18+ KYC Document"
                    value={idType}
                    options={ID_TYPE_OPTIONS}
                    dropUp
                    onChange={(val) =>
                      setIdType(
                        val as
                          | "Aadhaar"
                          | "PAN"
                          | "Driving License"
                          | "Passport"
                      )
                    }
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-[#5F5E59]">
                    ID Last 4 Digits
                  </label>
                  <div className="relative">
                    <HiOutlineIdentification className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8C8A82]" />
                    <input
                      type="text"
                      maxLength={4}
                      value={idLast4}
                      onChange={(e) =>
                        setIdLast4(
                          e.target.value.replace(/\D/g, "").slice(0, 4)
                        )
                      }
                      placeholder="e.g., 4821"
                      className="w-full rounded-2xl border border-[#DED8CC] bg-white py-2.5 pl-10 pr-4 font-mono-num text-sm text-[#151513] placeholder:text-[#9C9A92] transition-all hover:border-[#151513]/50 focus:border-[#151513] focus:ring-4 focus:ring-[#E6DFFF]/70 focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-[#5F5E59]">
                    Payout UPI ID
                  </label>
                  <div className="relative">
                    <HiOutlineCreditCard className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8C8A82]" />
                    <input
                      type="text"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      placeholder="name@okicici"
                      className="w-full rounded-2xl border border-[#DED8CC] bg-white py-2.5 pl-10 pr-4 text-sm text-[#151513] placeholder:text-[#9C9A92] transition-all hover:border-[#151513]/50 focus:border-[#151513] focus:ring-4 focus:ring-[#E6DFFF]/70 focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div className="rounded-2xl border border-[#151513]/15 bg-[#FFF2A6]/60 p-4 text-xs leading-relaxed text-[#151513]">
                <span className="font-semibold">Your Safety Comes First:</span>{" "}
                GoPartner partners have the absolute right to reject any request
                or walk out immediately if a client violates our platonic code.
                Your digital consent protects both you and the platform.
              </div>
              <div className="space-y-2.5">
                {PARTNER_CONSENT_CLAUSES.map((clause) => {
                  const checked = acceptedClauses.includes(clause.id);
                  return (
                    <button
                      key={clause.id}
                      type="button"
                      onClick={() => toggleClause(clause.id)}
                      className={`cursor-pointer flex w-full items-start gap-3 rounded-2xl border p-3.5 text-left transition-colors ${
                        checked
                          ? "border-[#151513] bg-white"
                          : "border-[#E5E0D5] bg-white/70"
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                          checked
                            ? "border-[#151513] bg-[#C4F567] text-[#151513]"
                            : "border-[#B8B2A6] bg-white"
                        }`}
                      >
                        {checked && <FiCheck className="h-3.5 w-3.5" />}
                      </span>
                      <span className="text-xs leading-relaxed text-[#151513]">
                        {clause.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 4 && submittedApp && (
            <div className="space-y-4">
              <div className="rounded-3xl border border-[#151513] bg-[#C4F567]/40 p-5">
                <div className="flex items-center gap-2 text-[#151513]">
                  <HiCheckCircle className="h-5 w-5" />
                  <span className="font-display text-base font-semibold">
                    Partner Application Submitted!
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#151513]/80">
                  We&apos;ve logged your signed Partner Code of Conduct and
                  queued your 18+ {submittedApp.idType} verification.
                </p>
              </div>
              <div className="rounded-2xl border border-[#E5E0D5] bg-white p-4 text-xs text-[#5F5E59]">
                <p className="font-mono-num text-sm font-medium text-[#151513]">
                  {submittedApp.applicationId}
                </p>
                <p className="mt-1 font-mono-num">
                  Consent Audit: {submittedApp.partnerConsent.consentId}
                </p>
                <p className="mt-1">
                  Role: {submittedApp.genderRole} Partner · {submittedApp.area},{" "}
                  {submittedApp.city}
                </p>
                <p className="mt-1">
                  Services: {submittedApp.selectedServiceIds.length} selected ·
                  Payout UPI: {submittedApp.upiId}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-[#E5E0D5] bg-white px-4 py-3.5 sm:px-7 sm:py-4">
          {step === 1 && (
            <>
              <span className="inline-flex items-center gap-1.5 text-xs text-[#5F5E59]">
                <HiOutlineShieldCheck className="h-4 w-4 text-[#151513]" />
                18+ KYC required
              </span>
              <button
                type="button"
                onClick={() => {
                  if (!fullName.trim() || Number(age) < 18 || !area.trim()) {
                    setError(
                      "Enter your full name, age (18+), and neighborhood."
                    );
                    return;
                  }
                  setError(null);
                  setStep(2);
                }}
                className="cursor-pointer inline-flex items-center gap-1.5 rounded-full border border-[#151513] bg-[#E6DFFF] px-5 py-2.5 text-sm font-medium text-[#151513] shadow-[0_2px_0_#151513]"
              >
                Next: Services & KYC
                <HiArrowRight className="h-4 w-4" />
              </button>
            </>
          )}

          {step === 2 && (
            <>
              <button
                type="button"
                onClick={() => setStep(1)}
                className="cursor-pointer rounded-full border border-[#E5E0D5] px-4 py-2 text-sm font-medium text-[#5F5E59]"
              >
                Back
              </button>
              <button
                type="button"
                onClick={() => {
                  if (
                    selectedServiceIds.length === 0 ||
                    idLast4.length !== 4 ||
                    !upiId.includes("@")
                  ) {
                    setError(
                      "Select at least 1 service, 4-digit ID suffix, and valid UPI ID."
                    );
                    return;
                  }
                  setError(null);
                  setStep(3);
                }}
                className="cursor-pointer inline-flex items-center gap-1.5 rounded-full border border-[#151513] bg-[#E6DFFF] px-5 py-2.5 text-sm font-medium text-[#151513] shadow-[0_2px_0_#151513]"
              >
                Next: Partner Consent
                <HiArrowRight className="h-4 w-4" />
              </button>
            </>
          )}

          {step === 3 && (
            <>
              <button
                type="button"
                onClick={() => setStep(2)}
                className="cursor-pointer rounded-full border border-[#E5E0D5] px-4 py-2 text-sm font-medium text-[#5F5E59]"
              >
                Back
              </button>
              <button
                type="button"
                disabled={submitting}
                onClick={handleSubmit}
                className="cursor-pointer inline-flex items-center gap-1.5 rounded-full border border-[#151513] bg-[#C4F567] px-5 py-2.5 text-sm font-medium text-[#151513] shadow-[0_2px_0_#151513] disabled:opacity-60"
              >
                <HiCheckBadge className="h-4 w-4" />
                {submitting ? "Submitting..." : "Sign Consent & Apply"}
              </button>
            </>
          )}

          {step === 4 && (
            <>
              <span className="text-xs text-[#5F5E59]">
                KYC team reviews within 24 hrs
              </span>
              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer rounded-full border border-[#151513] bg-[#151513] px-5 py-2.5 text-sm font-medium text-white"
              >
                Done
              </button>
            </>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
