"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  HiArrowRight,
  HiCheckCircle,
  HiOutlineClock,
  HiOutlineLockClosed,
  HiOutlineMapPin,
  HiOutlinePhone,
  HiOutlineShieldCheck,
  HiOutlineUser,
  HiSparkles,
} from "react-icons/hi2";
import { FiCheck, FiX } from "react-icons/fi";
import { CustomSelect } from "./ui/CustomSelect";
import { CustomDatePicker, CustomTimePicker } from "./ui/CustomControls";
import {
  CLIENT_CONSENT_CLAUSES,
  PARTNERS,
  PartnerGender,
  SERVICES,
} from "@/data/gopartner";
import type { BookingRecord } from "@/lib/consent-store";

interface BookPartnerModalProps {
  isOpen: boolean;
  initialServiceId?: string | null;
  initialPartnerId?: string | null;
  initialPreference?: PartnerGender | "Any";
  onClose: () => void;
  onBookingCreated?: (booking: BookingRecord) => void;
}

const PUBLIC_VENUE_SUGGESTIONS = [
  "Third Wave Coffee, Indiranagar",
  "PVR / INOX Multiplex Lobby",
  "Phoenix Marketcity Main Atrium",
  "Bandra Carter Road Promenade",
  "DLF CyberHub Courtyard",
];

export function BookPartnerModal({
  isOpen,
  initialServiceId,
  initialPartnerId,
  initialPreference = "Any",
  onClose,
  onBookingCreated,
}: BookPartnerModalProps) {
  const initialResolvedPreference = useMemo(() => {
    if (initialPartnerId) {
      const found = PARTNERS.find((p) => p.id === initialPartnerId);
      if (found) return found.roleLabel;
    }
    return initialPreference;
  }, [initialPartnerId, initialPreference]);

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [preference, setPreference] = useState<PartnerGender | "Any">(
    initialResolvedPreference
  );
  const [serviceId, setServiceId] = useState<string>(
    initialServiceId || SERVICES[0].id
  );
  const [partnerId, setPartnerId] = useState<string>(
    initialPartnerId || PARTNERS[0].id
  );
  const [meetingDate, setMeetingDate] = useState<string>("2026-12-12");
  const [meetingTime, setMeetingTime] = useState<string>("17:00");
  const [publicVenue, setPublicVenue] = useState<string>("");
  const [notes, setNotes] = useState<string>("");

  const [clientName, setClientName] = useState<string>("");
  const [clientPhone, setClientPhone] = useState<string>("");
  const [otpSent, setOtpSent] = useState<boolean>(false);
  const [otpInput, setOtpInput] = useState<string>("");
  const [otpVerified, setOtpVerified] = useState<boolean>(false);
  const [acceptedClauses, setAcceptedClauses] = useState<string[]>([]);

  const [submitting, setSubmitting] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmedBooking, setConfirmedBooking] =
    useState<BookingRecord | null>(null);

  const serviceOptions = useMemo(
    () =>
      SERVICES.map((srv) => ({
        value: srv.id,
        label: srv.title,
        badge: `${srv.durationLabel} · ${srv.category}`,
        meta: `₹${srv.priceInr.toLocaleString("en-IN")}`,
        imageUrl: srv.imageUrl,
      })),
    []
  );

  const selectedService = useMemo(
    () => SERVICES.find((s) => s.id === serviceId) || SERVICES[0],
    [serviceId]
  );

  const filteredPartners = useMemo(() => {
    return PARTNERS.filter((p) =>
      preference === "Any" ? true : p.roleLabel === preference
    );
  }, [preference]);

  const selectedPartner = useMemo(
    () =>
      filteredPartners.find((p) => p.id === partnerId) ||
      filteredPartners[0] ||
      PARTNERS[0],
    [partnerId, filteredPartners]
  );

  const handlePreferenceChange = (pref: PartnerGender | "Any") => {
    setPreference(pref);
    const nextList = PARTNERS.filter((p) =>
      pref === "Any" ? true : p.roleLabel === pref
    );
    if (nextList.length > 0 && !nextList.some((p) => p.id === partnerId)) {
      setPartnerId(nextList[0].id);
    }
  };

  if (!isOpen) return null;

  const toggleClause = (id: string) => {
    setAcceptedClauses((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSendOtp = () => {
    const digits = clientPhone.replace(/\D/g, "");
    if (digits.length < 10) {
      setError("Enter a valid 10-digit mobile number to send OTP.");
      return;
    }
    setError(null);
    setOtpSent(true);
    setOtpInput("4242");
    setOtpVerified(true);
  };

  const handleConfirmBooking = async () => {
    setError(null);
    if (acceptedClauses.length < CLIENT_CONSENT_CLAUSES.length) {
      setError("Please check all 4 mandatory consent & safety agreements.");
      return;
    }
    if (!otpVerified) {
      setError("Please verify your mobile OTP first.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          preference,
          serviceId: selectedService.id,
          partnerId: selectedPartner.id,
          city: selectedPartner.city,
          meetingDate,
          meetingTime,
          publicVenue,
          notes,
          clientName,
          clientPhone,
          otpVerified,
          acceptedClauses,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not complete booking.");
        return;
      }
      setConfirmedBooking(data.booking);
      setStep(4);
      onBookingCreated?.(data.booking);
    } catch {
      setError("Network error while logging digital consent.");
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
      aria-label="Book a Partner"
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
              <span className="rounded-full bg-[#C4F567] px-2.5 py-0.5 font-mono-num text-[11px] font-medium text-[#151513]">
                STEP {step} / 4
              </span>
              <span className="text-xs text-[#5F5E59]">
                100% Platonic · Public Venue · Consent Logged
              </span>
            </div>
            <h2 className="mt-1 font-display text-xl font-semibold tracking-tight text-[#151513]">
              {step === 1 && "Pick your vibe & verified partner"}
              {step === 2 && "Choose date, time & public spot"}
              {step === 3 && "18+ verification & digital consent"}
              {step === 4 && "Booking locked + consent audit ready"}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="cursor-pointer rounded-full border border-[#E5E0D5] p-2 text-[#5F5E59] transition-colors hover:border-[#151513] hover:text-[#151513]"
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
            <div className="space-y-6">
              {/* Preference Toggle */}
              <div>
                <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-[#5F5E59]">
                  Who would you like to book?
                </label>
                <div className="grid grid-cols-1 gap-2 min-[380px]:grid-cols-3">
                  {(["Any", "Girlfriend", "Boyfriend"] as const).map((pref) => (
                    <button
                      key={pref}
                      type="button"
                      onClick={() => handlePreferenceChange(pref)}
                      className={`cursor-pointer rounded-2xl border px-3 py-2.5 text-sm font-medium transition-all ${
                        preference === pref
                          ? "border-[#151513] bg-[#C4F567] text-[#151513] shadow-[0_2px_0_#151513]"
                          : "border-[#E5E0D5] bg-white text-[#5F5E59] hover:border-[#151513]/40"
                      }`}
                    >
                      {pref === "Any" ? "Any Partner" : `Book ${pref}`}
                    </button>
                  ))}
                </div>
              </div>

              {/* Service Selector */}
              <div>
                <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-[#5F5E59]">
                  Select Service ({selectedService.durationLabel})
                </label>
                <CustomSelect
                  ariaLabel="Select Service"
                  value={selectedService.id}
                  options={serviceOptions}
                  onChange={setServiceId}
                  triggerClassName="py-3"
                />
              </div>

              {/* Partner Cards */}
              <div>
                <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-[#5F5E59]">
                  Verified Partners Available
                </label>
                <div className="grid gap-3 sm:grid-cols-2">
                  {filteredPartners.map((partner) => {
                    const active = partner.id === selectedPartner.id;
                    return (
                      <button
                        key={partner.id}
                        type="button"
                        onClick={() => setPartnerId(partner.id)}
                        className={`cursor-pointer flex flex-col justify-between rounded-2xl border p-4 text-left transition-all ${
                          active
                            ? "border-[#151513] bg-white shadow-[0_3px_0_#151513]"
                            : "border-[#E5E0D5] bg-white/80 hover:border-[#151513]/40"
                        }`}
                      >
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex min-w-0 items-center gap-3">
                              <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-[#151513]/15">
                                <Image
                                  src={partner.imageUrl}
                                  alt={partner.name}
                                  fill
                                  className="object-cover"
                                />
                              </div>
                              <div className="min-w-0">
                                <div className="flex items-center gap-1.5">
                                  <span className="truncate font-display text-sm font-semibold text-[#151513]">
                                    {partner.name}, {partner.age}
                                  </span>
                                  <HiOutlineShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#151513]" />
                                </div>
                                <p className="text-xs text-[#5F5E59]">
                                  {partner.roleLabel} · {partner.area},{" "}
                                  {partner.city}
                                </p>
                              </div>
                            </div>
                            <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-[#FFF2A6] px-2.5 py-0.5 font-mono-num text-[11px] font-medium text-[#151513]">
                              ★ {partner.rating.toFixed(1)}
                            </span>
                          </div>
                          <p className="mt-2.5 text-xs leading-relaxed text-[#5F5E59]">
                            {partner.bio}
                          </p>
                        </div>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {partner.vibeTags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full bg-[#F2EEE5] px-2.5 py-0.5 text-[11px] text-[#151513]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5">
              <div className="rounded-2xl border border-[#E5E0D5] bg-white p-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-xl border border-[#151513]/15">
                      <Image
                        src={selectedService.imageUrl}
                        alt={selectedService.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className="font-display text-sm font-semibold text-[#151513]">
                        {selectedService.title} with {selectedPartner.name}
                      </p>
                      <p className="text-xs text-[#5F5E59]">
                        {selectedPartner.area}, {selectedPartner.city} ·{" "}
                        {selectedService.durationLabel}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono-num text-base font-medium text-[#151513]">
                    ₹{selectedService.priceInr.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-[#5F5E59]">
                    Preferred Date
                  </label>
                  <CustomDatePicker
                    value={meetingDate}
                    onChange={setMeetingDate}
                  />
                </div>
                <div>
                  <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-[#5F5E59]">
                    Start Time Slot
                  </label>
                  <CustomTimePicker
                    value={meetingTime}
                    onChange={setMeetingTime}
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-[#5F5E59]">
                  <HiOutlineMapPin className="h-3.5 w-3.5 text-[#151513]" />
                  Public Venue Address (Mandatory)
                </label>
                <div className="relative">
                  <HiOutlineMapPin className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8C8A82]" />
                  <input
                    type="text"
                    value={publicVenue}
                    onChange={(e) => setPublicVenue(e.target.value)}
                    placeholder="e.g., Third Wave Coffee, 100 Feet Rd, Indiranagar"
                    className="w-full rounded-2xl border border-[#DED8CC] bg-white py-3 pl-10 pr-4 text-sm text-[#151513] placeholder:text-[#9C9A92] transition-all hover:border-[#151513]/50 focus:border-[#151513] focus:ring-4 focus:ring-[#C4F567]/35 focus:outline-none"
                  />
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {PUBLIC_VENUE_SUGGESTIONS.map((spot) => (
                    <button
                      key={spot}
                      type="button"
                      onClick={() => setPublicVenue(spot)}
                      className={`cursor-pointer rounded-full border px-2.5 py-1 text-[11px] transition-colors ${
                        publicVenue === spot
                          ? "border-[#151513] bg-[#C4F567] font-medium text-[#151513]"
                          : "border-[#DED8CC] bg-white text-[#5F5E59] hover:border-[#151513] hover:text-[#151513]"
                      }`}
                    >
                      + {spot}
                    </button>
                  ))}
                </div>
                <p className="mt-2 text-xs text-[#5F5E59]">
                  For mutual safety, private residences & isolated locations are
                  blocked for social bookings.
                </p>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-[#5F5E59]">
                  Plan / Vibe Note (Optional)
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g., Catching the 5:30 PM IMAX show + quick coffee before."
                  className="w-full resize-none rounded-2xl border border-[#DED8CC] bg-white px-4 py-3 text-sm text-[#151513] placeholder:text-[#9C9A92] transition-all hover:border-[#151513]/50 focus:border-[#151513] focus:ring-4 focus:ring-[#C4F567]/35 focus:outline-none"
                />
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-5">
              <div className="rounded-2xl border border-[#151513]/15 bg-[#E6DFFF]/50 p-4 text-xs leading-relaxed text-[#151513]">
                <span className="font-semibold">Legal & Safety Lock:</span> Both
                you and {selectedPartner.name} sign versioned digital consent
                before the booking activates. Your timestamp, IP & OTP check
                are stored as an audit record.
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-[#5F5E59]">
                    Full Legal Name (18+ ID Match)
                  </label>
                  <div className="relative">
                    <HiOutlineUser className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8C8A82]" />
                    <input
                      type="text"
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder="e.g., Aarav Sharma"
                      className="w-full rounded-2xl border border-[#DED8CC] bg-white py-2.5 pl-10 pr-4 text-sm text-[#151513] placeholder:text-[#9C9A92] transition-all hover:border-[#151513]/50 focus:border-[#151513] focus:ring-4 focus:ring-[#C4F567]/35 focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-[#5F5E59]">
                    Mobile Number (OTP Consent)
                  </label>
                  <div className="flex flex-col gap-2 min-[380px]:flex-row">
                    <div className="relative flex-1">
                      <HiOutlinePhone className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8C8A82]" />
                      <input
                        type="tel"
                        value={clientPhone}
                        onChange={(e) => {
                          setClientPhone(e.target.value);
                          setOtpVerified(false);
                        }}
                        placeholder="10-digit mobile"
                        className="w-full rounded-2xl border border-[#DED8CC] bg-white py-2.5 pl-10 pr-3.5 text-sm text-[#151513] placeholder:text-[#9C9A92] transition-all hover:border-[#151513]/50 focus:border-[#151513] focus:ring-4 focus:ring-[#C4F567]/35 focus:outline-none"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={handleSendOtp}
                      className={`cursor-pointer shrink-0 rounded-2xl border border-[#151513] px-3.5 py-2.5 text-xs font-medium text-[#151513] transition-colors ${
                        otpVerified
                          ? "bg-[#C4F567]"
                          : "bg-[#FFF2A6] hover:bg-[#ffe970]"
                      }`}
                    >
                      {otpVerified ? "Verified ✓" : "Verify OTP"}
                    </button>
                  </div>
                  {otpSent && (
                    <p className="mt-1 font-mono-num text-[11px] text-[#5F5E59]">
                      Demo OTP <span className="font-semibold">{otpInput}</span>{" "}
                      verified for consent signature.
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-2.5">
                <p className="text-xs font-medium uppercase tracking-wider text-[#5F5E59]">
                  Mandatory Mutual Consent & Liability Checkboxes
                </p>
                {CLIENT_CONSENT_CLAUSES.map((clause) => {
                  const checked = acceptedClauses.includes(clause.id);
                  return (
                    <button
                      key={clause.id}
                      type="button"
                      onClick={() => toggleClause(clause.id)}
                      className={`cursor-pointer flex w-full items-start gap-3 rounded-2xl border p-3.5 text-left transition-colors ${
                        checked
                          ? "border-[#151513] bg-white"
                          : "border-[#E5E0D5] bg-white/70 hover:border-[#151513]/40"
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

          {step === 4 && confirmedBooking && (
            <div className="space-y-5">
              <div className="rounded-3xl border border-[#151513] bg-[#C4F567]/35 p-5">
                <div className="flex items-center gap-2 text-[#151513]">
                  <HiCheckCircle className="h-5 w-5" />
                  <span className="font-display text-base font-semibold">
                    Booking Request Sent & Digital Consent Logged
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#151513]/80">
                  {confirmedBooking.partnerName} has been notified to review your
                  public venue and tap their mutual Partner Consent lock.
                  Escrow holds ₹
                  {confirmedBooking.priceInr.toLocaleString("en-IN")} safely
                  until the End OTP closes the session.
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#E5E0D5] bg-white p-4">
                  <p className="text-[11px] uppercase tracking-wider text-[#5F5E59]">
                    Booking & Consent Audit IDs
                  </p>
                  <p className="mt-1 font-mono-num text-sm font-medium text-[#151513]">
                    {confirmedBooking.bookingId}
                  </p>
                  <p className="mt-1 font-mono-num text-xs text-[#5F5E59]">
                    Consent: {confirmedBooking.clientConsent.consentId}
                  </p>
                  <p className="mt-1 font-mono-num text-[11px] text-[#5F5E59]">
                    Policy: {confirmedBooking.clientConsent.policyVersion}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#E5E0D5] bg-white p-4">
                  <p className="text-[11px] uppercase tracking-wider text-[#5F5E59]">
                    Meetup Safety OTPs
                  </p>
                  <div className="mt-2 flex items-center gap-3">
                    <div className="rounded-xl bg-[#FFF2A6] px-3 py-1.5">
                      <span className="block text-[10px] text-[#5F5E59]">
                        START OTP
                      </span>
                      <span className="font-mono-num text-base font-semibold text-[#151513]">
                        {confirmedBooking.startOtp}
                      </span>
                    </div>
                    <div className="rounded-xl bg-[#E6DFFF] px-3 py-1.5">
                      <span className="block text-[10px] text-[#5F5E59]">
                        END OTP
                      </span>
                      <span className="font-mono-num text-base font-semibold text-[#151513]">
                        {confirmedBooking.endOtp}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-[#E5E0D5] bg-white p-4 text-xs text-[#5F5E59]">
                <p className="font-medium text-[#151513]">Session Summary</p>
                <p className="mt-1">
                  {confirmedBooking.serviceTitle} ({confirmedBooking.durationLabel})
                  with {confirmedBooking.partnerName} ·{" "}
                  {confirmedBooking.meetingDate} at{" "}
                  {confirmedBooking.meetingTime}
                </p>
                <p className="mt-0.5">
                  Venue: {confirmedBooking.publicVenue}
                </p>
                <p className="mt-1 font-mono-num text-[11px]">
                  Logged IP: {confirmedBooking.clientConsent.ipAddress} · UTC:{" "}
                  {confirmedBooking.clientConsent.createdAtUtc}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-[#E5E0D5] bg-white px-4 py-3.5 sm:px-7 sm:py-4">
          {step === 1 && (
            <>
              <div className="flex items-center gap-2 text-xs text-[#5F5E59]">
                <HiOutlineClock className="h-3.5 w-3.5" />
                <span>
                  Total:{" "}
                  <strong className="font-mono-num text-[#151513]">
                    ₹{selectedService.priceInr.toLocaleString("en-IN")}
                  </strong>{" "}
                  (Escrow protected)
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setError(null);
                  setStep(2);
                }}
                className="cursor-pointer inline-flex items-center gap-1.5 rounded-full border border-[#151513] bg-[#C4F567] px-5 py-2.5 text-sm font-medium text-[#151513] shadow-[0_2px_0_#151513] transition-all hover:-translate-y-0.5"
              >
                Continue
                <HiArrowRight className="h-4 w-4" />
              </button>
            </>
          )}

          {step === 2 && (
            <>
              <button
                type="button"
                onClick={() => setStep(1)}
                className="cursor-pointer rounded-full border border-[#E5E0D5] px-4 py-2 text-sm font-medium text-[#5F5E59] hover:border-[#151513] hover:text-[#151513]"
              >
                Back
              </button>
              <button
                type="button"
                onClick={() => {
                  if (!publicVenue.trim() || publicVenue.trim().length < 4) {
                    setError(
                      "Please enter a specific public venue before proceeding to consent."
                    );
                    return;
                  }
                  setError(null);
                  setStep(3);
                }}
                className="cursor-pointer inline-flex items-center gap-1.5 rounded-full border border-[#151513] bg-[#C4F567] px-5 py-2.5 text-sm font-medium text-[#151513] shadow-[0_2px_0_#151513]"
              >
                Review Consent
                <HiArrowRight className="h-4 w-4" />
              </button>
            </>
          )}

          {step === 3 && (
            <>
              <button
                type="button"
                onClick={() => setStep(2)}
                className="cursor-pointer rounded-full border border-[#E5E0D5] px-4 py-2 text-sm font-medium text-[#5F5E59] hover:border-[#151513] hover:text-[#151513]"
              >
                Back
              </button>
              <button
                type="button"
                disabled={submitting}
                onClick={handleConfirmBooking}
                className="cursor-pointer inline-flex items-center gap-2 rounded-full border border-[#151513] bg-[#C4F567] px-5 py-2.5 text-sm font-medium text-[#151513] shadow-[0_2px_0_#151513] disabled:opacity-60"
              >
                <HiOutlineLockClosed className="h-3.5 w-3.5" />
                {submitting
                  ? "Logging Consent..."
                  : `Sign Consent & Book (₹${selectedService.priceInr.toLocaleString("en-IN")})`}
              </button>
            </>
          )}

          {step === 4 && (
            <>
              <span className="inline-flex items-center gap-1.5 text-xs text-[#5F5E59]">
                <HiSparkles className="h-3.5 w-3.5 text-[#151513]" />
                Consent receipt saved in local audit store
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
