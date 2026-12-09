"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import {
  HiArrowRight,
  HiArrowUpRight,
  HiCheckBadge,
  HiOutlineClock,
  HiOutlineDocumentCheck,
  HiOutlineHeart,
  HiOutlineLockClosed,
  HiOutlineMapPin,
  HiOutlineShieldCheck,
  HiOutlineShieldExclamation,
  HiSparkles,
} from "react-icons/hi2";
import { FiCheck, FiChevronDown, FiSearch, FiX } from "react-icons/fi";
import { CustomSelect } from "./ui/CustomSelect";
import { CustomRangeSlider } from "./ui/CustomControls";
import {
  FAQS,
  PARTNERS,
  PartnerGender,
  ServiceCategory,
  SERVICES,
  TESTIMONIALS,
} from "@/data/gopartner";
import type { BookingRecord } from "@/lib/consent-store";
import { Navbar } from "./Navbar";
import { BookPartnerModal } from "./BookPartnerModal";
import { BecomePartnerModal } from "./BecomePartnerModal";

const CATEGORIES: ServiceCategory[] = [
  "All",
  "Social & Chill",
  "Outings & Events",
  "Care & Errands",
  "Work & Brainstorm",
];

const CONTAINER =
  "mx-auto w-full max-w-6xl px-3.5 sm:px-6 2xl:max-w-[1440px] min-[2200px]:max-w-[1760px]";

export function GoPartnerLanding() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const earningsValueRef = useRef<HTMLSpanElement | null>(null);
  const prevEarningsRef = useRef<number>(5 * 649);

  const [heroPreference, setHeroPreference] = useState<PartnerGender | "Any">(
    "Girlfriend"
  );
  const [heroServiceId, setHeroServiceId] = useState<string>("coffee-partner");

  const [selectedCategory, setSelectedCategory] =
    useState<ServiceCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeServiceId, setActiveServiceId] = useState<string>(
    SERVICES[0].id
  );

  const [partnerFilter, setPartnerFilter] = useState<PartnerGender | "Any">(
    "Any"
  );
  const [consentTab, setConsentTab] = useState<"client" | "partner">("client");

  const [hangsPerWeek, setHangsPerWeek] = useState<number>(5);
  const [hangMix, setHangMix] = useState<"chill" | "events">("chill");
  const [openFaqId, setOpenFaqId] = useState<string>(FAQS[0].id);

  const [bookModalOpen, setBookModalOpen] = useState(false);
  const [becomeModalOpen, setBecomeModalOpen] = useState(false);
  const [modalServiceId, setModalServiceId] = useState<string | null>(null);
  const [modalPartnerId, setModalPartnerId] = useState<string | null>(null);
  const [modalPreference, setModalPreference] = useState<PartnerGender | "Any">(
    "Any"
  );
  const [recentBooking, setRecentBooking] = useState<BookingRecord | null>(
    null
  );

  const openBookWith = (opts?: {
    serviceId?: string;
    partnerId?: string;
    preference?: PartnerGender | "Any";
  }) => {
    setModalServiceId(opts?.serviceId ?? null);
    setModalPartnerId(opts?.partnerId ?? null);
    setModalPreference(opts?.preference ?? "Any");
    setBookModalOpen(true);
  };

  const filteredServices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SERVICES.filter((srv) => {
      const catMatch =
        selectedCategory === "All" || srv.category === selectedCategory;
      const textMatch =
        !q ||
        srv.title.toLowerCase().includes(q) ||
        srv.tagline.toLowerCase().includes(q) ||
        srv.moodLabel.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [selectedCategory, searchQuery]);

  const activeService = useMemo(() => {
    return (
      filteredServices.find((s) => s.id === activeServiceId) ||
      filteredServices[0] ||
      SERVICES[0]
    );
  }, [filteredServices, activeServiceId]);

  const serviceSelectOptions = useMemo(
    () =>
      SERVICES.map((srv) => ({
        value: srv.id,
        label: srv.title,
        badge: `${srv.durationLabel} · ${srv.moodLabel}`,
        meta: `₹${srv.priceInr.toLocaleString("en-IN")}`,
        imageUrl: srv.imageUrl,
      })),
    []
  );

  const visiblePartners = useMemo(() => {
    if (partnerFilter === "Any") return PARTNERS;
    return PARTNERS.filter((p) => p.roleLabel === partnerFilter);
  }, [partnerFilter]);

  const estimatedWeeklyInr = useMemo(() => {
    const avgRate = hangMix === "chill" ? 649 : 1199;
    return hangsPerWeek * avgRate;
  }, [hangsPerWeek, hangMix]);

  // GSAP Hero Choreography & ScrollTrigger Parallax
  useEffect(() => {
    if (typeof window === "undefined") return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from(".gsap-hero-stagger", {
        y: 24,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
      });

      gsap.from(".gsap-hero-card", {
        scale: 0.96,
        y: 22,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: "power3.out",
        delay: 0.12,
        clearProps: "transform",
      });

      gsap.to(".gsap-hero-parallax", {
        yPercent: -6,
        ease: "none",
        scrollTrigger: {
          trigger: ".gsap-hero-section",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  // GSAP smooth numeric counter for Partner Weekly Earnings
  useEffect(() => {
    const el = earningsValueRef.current;
    if (!el) return;

    const counter = { val: prevEarningsRef.current };
    const tween = gsap.to(counter, {
      val: estimatedWeeklyInr,
      duration: 0.42,
      ease: "power2.out",
      onUpdate: () => {
        el.textContent = `₹${Math.round(counter.val).toLocaleString("en-IN")}`;
      },
      onComplete: () => {
        prevEarningsRef.current = estimatedWeeklyInr;
      },
    });

    return () => {
      tween.kill();
    };
  }, [estimatedWeeklyInr]);

  return (
    <MotionConfig reducedMotion="user">
      <div
        ref={rootRef}
        className="min-h-screen overflow-x-clip bg-[#FAF8F5] text-[#151513]"
      >
        <Navbar
          onOpenBook={() => openBookWith()}
          onOpenBecome={() => setBecomeModalOpen(true)}
        />

        <AnimatePresence>
          {recentBooking && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-b border-[#151513] bg-[#C4F567] px-3 py-2.5 text-center text-[11px] font-medium text-[#151513] sm:text-xs"
            >
              <span className="font-mono-num">{recentBooking.bookingId}</span>{" "}
              locked with{" "}
              <span className="font-semibold">
                {recentBooking.partnerName}
              </span>{" "}
              · Consent{" "}
              <span className="font-mono-num">
                {recentBooking.clientConsent.consentId}
              </span>{" "}
              · Start OTP:{" "}
              <span className="font-mono-num font-semibold">
                {recentBooking.startOtp}
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        <main>
          {/* 1. EDITORIAL PHOTO LOOKBOOK HERO */}
          <section className="gsap-hero-section relative overflow-hidden">
            <div
              className={`${CONTAINER} relative z-10 pb-14 pt-8 md:pb-24 md:pt-16 2xl:pb-28 2xl:pt-20`}
            >
              <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12 2xl:gap-16">
                {/* Left Copy & Instant Hang Builder */}
                <div className="min-w-0 lg:col-span-6">
                  <div className="gsap-hero-stagger inline-flex flex-wrap items-center gap-2 rounded-full border border-[#E5E0D5] bg-white/90 px-3 py-1.5 text-[11px] font-medium text-[#5F5E59] backdrop-blur-xs sm:px-3.5 sm:text-xs">
                    <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-[#44B857]" />
                    <span>IRL Platonic Club</span>
                    <span className="text-[#C7C1B5]">·</span>
                    <span className="font-mono-num text-[#151513]">
                      From ₹499/hr
                    </span>
                  </div>

                  <h1 className="gsap-hero-stagger mt-5 font-display text-[1.9rem] font-medium leading-[1.08] tracking-[-0.03em] text-[#151513] min-[380px]:text-4xl sm:text-5xl lg:text-[3.4rem] 2xl:text-[4.1rem] min-[2200px]:text-[4.75rem]">
                    Good company for{" "}
                    <span className="underline decoration-[#C4F567] decoration-4 underline-offset-4">
                      real life
                    </span>
                    , minus the awkwardness.
                  </h1>

                  <p className="gsap-hero-stagger mt-4 max-w-xl text-sm leading-relaxed text-[#5F5E59] sm:mt-5 sm:text-base 2xl:max-w-2xl 2xl:text-lg">
                    Guys can book verified girlfriends. Girls can book verified
                    boyfriends. Zero dating-app pressure—just public-venue
                    coffee runs, movies, concerts & errands locked by mutual
                    digital consent.
                  </p>

                  {/* Inline Hang Quick-Builder */}
                  <div className="gsap-hero-stagger mt-6 rounded-3xl border border-[#151513] bg-white/95 p-3.5 shadow-[0_4px_0_#151513] backdrop-blur-xs sm:mt-7 sm:p-4 2xl:p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F2EEE5] pb-3">
                      <span className="font-mono-num text-[10px] uppercase tracking-wider text-[#5F5E59] sm:text-[11px]">
                        Build your hang
                      </span>
                      <div className="inline-flex flex-wrap rounded-full bg-[#F2EEE5] p-0.5 text-[11px] sm:text-xs">
                        {(["Girlfriend", "Boyfriend", "Any"] as const).map(
                          (pref) => (
                            <button
                              key={pref}
                              type="button"
                              onClick={() => setHeroPreference(pref)}
                              className={`relative cursor-pointer rounded-full px-2.5 py-1 font-medium transition-colors sm:px-3 ${
                                heroPreference === pref
                                  ? "text-white"
                                  : "text-[#5F5E59] hover:text-[#151513]"
                              }`}
                            >
                              {heroPreference === pref && (
                                <motion.span
                                  layoutId="hero-pref-pill"
                                  transition={{
                                    type: "spring",
                                    stiffness: 420,
                                    damping: 32,
                                  }}
                                  className="absolute inset-0 rounded-full bg-[#151513]"
                                />
                              )}
                              <span className="relative z-10">
                                {pref === "Any" ? "Anyone" : pref}
                              </span>
                            </button>
                          )
                        )}
                      </div>
                    </div>

                    <div className="mt-3 flex flex-col gap-2.5 sm:flex-row sm:items-stretch">
                      <CustomSelect
                        ariaLabel="Pick an activity"
                        value={heroServiceId}
                        options={serviceSelectOptions}
                        onChange={setHeroServiceId}
                        className="flex-1"
                        triggerClassName="bg-[#FAF8F5] py-2.5"
                      />
                      <motion.button
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.97 }}
                        type="button"
                        onClick={() =>
                          openBookWith({
                            preference: heroPreference,
                            serviceId: heroServiceId,
                          })
                        }
                        className="cursor-pointer inline-flex shrink-0 items-center justify-center gap-2 rounded-2xl border border-[#151513] bg-[#C4F567] px-5 py-2.5 text-sm font-medium text-[#151513]"
                      >
                        <span>Book Now</span>
                        <HiArrowRight className="h-4 w-4" />
                      </motion.button>
                    </div>
                  </div>

                  <div className="gsap-hero-stagger mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#5F5E59] 2xl:text-sm">
                    <button
                      type="button"
                      onClick={() => setBecomeModalOpen(true)}
                      className="cursor-pointer inline-flex items-center gap-1 font-medium text-[#151513] underline decoration-[#E5E0D5] underline-offset-4 hover:decoration-[#151513]"
                    >
                      Want to earn as a verified partner? Apply here
                      <HiArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                    <span className="hidden text-[#C7C1B5] min-[380px]:inline">
                      ·
                    </span>
                    <span>BLR · BOM · DEL · HYD · PUN</span>
                  </div>
                </div>

                {/* Right 3-Photo Editorial Bento Collage with GSAP Scrub Parallax */}
                <div className="gsap-hero-parallax min-w-0 lg:col-span-6">
                  <div className="grid grid-cols-12 gap-3 sm:gap-3.5 2xl:gap-4">
                    <div className="gsap-hero-card relative col-span-12 aspect-[4/3] overflow-hidden rounded-3xl border border-[#151513]/15 bg-[#F2EEE5] sm:col-span-7 sm:aspect-[4/4.6]">
                      <Image
                        src="/images/hero-coffee.jpg"
                        alt="Friends laughing over iced coffee at a sunlit cafe"
                        fill
                        priority
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 58vw, 32vw"
                        className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                      />
                      <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 rounded-2xl border border-[#151513]/15 bg-[#FAF8F5]/95 px-3 py-2 backdrop-blur-sm sm:px-3.5 sm:py-2.5">
                        <div className="min-w-0">
                          <p className="truncate font-display text-xs font-semibold text-[#151513] 2xl:text-sm">
                            Coffee Partner
                          </p>
                          <p className="truncate text-[11px] text-[#5F5E59]">
                            Third Wave · Indiranagar
                          </p>
                        </div>
                        <span className="shrink-0 rounded-full bg-[#C4F567] px-2.5 py-0.5 font-mono-num text-xs font-medium text-[#151513]">
                          ₹549
                        </span>
                      </div>
                    </div>

                    <div className="col-span-12 grid grid-cols-1 gap-3 min-[380px]:grid-cols-2 sm:col-span-5 sm:grid-cols-1 sm:gap-3.5 2xl:gap-4">
                      <div className="gsap-hero-card relative aspect-[16/10] overflow-hidden rounded-3xl border border-[#151513]/15 bg-[#F2EEE5] min-[380px]:aspect-[4/3] sm:aspect-[4/3.1]">
                        <Image
                          src="/images/hero-outing.jpg"
                          alt="Friends smiling at an evening cinema lobby with popcorn"
                          fill
                          sizes="(max-width: 380px) 100vw, (max-width: 640px) 50vw, 22vw"
                          className="object-cover transition-transform duration-700 hover:scale-[1.04]"
                        />
                        <span className="absolute left-2.5 top-2.5 rounded-full border border-[#151513]/15 bg-[#FFF2A6] px-2 py-0.5 font-mono-num text-[10px] font-medium text-[#151513] sm:left-3 sm:top-3 sm:px-2.5">
                          MOVIE · ₹1,499
                        </span>
                      </div>

                      <div className="gsap-hero-card relative aspect-[16/10] overflow-hidden rounded-3xl border border-[#151513]/15 bg-[#F2EEE5] min-[380px]:aspect-[4/3] sm:aspect-[4/3.1]">
                        <Image
                          src="/images/hero-concert.jpg"
                          alt="Young friends enjoying a golden-hour music festival"
                          fill
                          sizes="(max-width: 380px) 100vw, (max-width: 640px) 50vw, 22vw"
                          className="object-cover transition-transform duration-700 hover:scale-[1.04]"
                        />
                        <span className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1 rounded-full border border-[#151513]/15 bg-white/95 px-2 py-0.5 text-[10px] font-medium text-[#151513] sm:bottom-3 sm:left-3 sm:px-2.5 sm:py-1 sm:text-[11px]">
                          <HiOutlineShieldCheck className="h-3.5 w-3.5 shrink-0" />
                          Consent + OTP Lock
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 2. INTERACTIVE SPLIT-PANE EXPERIENCE MENU (16 SERVICES) */}
          <section
            id="services"
            className="border-y border-[#E5E0D5] bg-white py-14 md:py-24 2xl:py-28"
          >
            <div className={CONTAINER}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.5 }}
                className="flex flex-col justify-between gap-4 md:flex-row md:items-end"
              >
                <div>
                  <span className="inline-block rounded-full bg-[#FFF2A6] px-3 py-1 font-mono-num text-[11px] font-medium uppercase tracking-wider text-[#151513]">
                    16 Curated Plans
                  </span>
                  <h2 className="mt-3 font-display text-2xl font-medium tracking-tight text-[#151513] sm:text-4xl 2xl:text-5xl">
                    Same real-world energy. Half the price.
                  </h2>
                </div>

                <div className="relative w-full md:w-72 2xl:w-84">
                  <FiSearch className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8C8A82]" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Filter 16 plans..."
                    className="w-full rounded-full border border-[#DED8CC] bg-[#FAF8F5] py-2.5 pl-10 pr-9 text-sm text-[#151513] placeholder:text-[#8C8A82] transition-all hover:border-[#151513]/50 focus:border-[#151513] focus:bg-white focus:ring-4 focus:ring-[#C4F567]/35 focus:outline-none"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      aria-label="Clear search"
                      className="cursor-pointer absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-[#E5E0D5] p-1 text-[#151513] hover:bg-[#151513] hover:text-white"
                    >
                      <FiX className="h-3 w-3" />
                    </button>
                  )}
                </div>
              </motion.div>

              <div className="mt-6 flex flex-wrap gap-2">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`relative cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors sm:px-4 sm:text-sm ${
                      selectedCategory === cat
                        ? "border-[#151513] text-white"
                        : "border-[#E5E0D5] bg-[#FAF8F5] text-[#5F5E59] hover:border-[#151513] hover:text-[#151513]"
                    }`}
                  >
                    {selectedCategory === cat && (
                      <motion.span
                        layoutId="service-cat-pill"
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-full bg-[#151513]"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                ))}
              </div>

              <div className="mt-8 grid items-start gap-8 lg:grid-cols-12 2xl:gap-10">
                {/* Sticky Photo Preview with AnimatePresence */}
                <div className="min-w-0 lg:sticky lg:top-24 lg:col-span-5 2xl:col-span-4">
                  <div className="overflow-hidden rounded-3xl border border-[#151513] bg-[#FAF8F5] shadow-[0_5px_0_#151513]">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeService.id}
                        initial={{ opacity: 0.65, scale: 0.985 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0.65 }}
                        transition={{ duration: 0.25 }}
                      >
                        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F2EEE5]">
                          <Image
                            src={activeService.imageUrl}
                            alt={activeService.title}
                            fill
                            sizes="(max-width: 1024px) 100vw, 35vw"
                            className="object-cover"
                          />
                          <div className="absolute left-3.5 top-3.5 flex items-center gap-2">
                            <span
                              className={`rounded-full border border-[#151513]/15 px-3 py-1 font-mono-num text-[11px] font-medium text-[#151513] ${activeService.accentBg}`}
                            >
                              {activeService.moodLabel}
                            </span>
                          </div>
                        </div>

                        <div className="p-4 sm:p-6">
                          <div className="flex flex-wrap items-start justify-between gap-2">
                            <div className="min-w-0 flex-1">
                              <p className="font-mono-num text-[11px] uppercase tracking-wider text-[#5F5E59]">
                                {activeService.category} ·{" "}
                                {activeService.durationLabel}
                              </p>
                              <h3 className="mt-1 font-display text-xl font-medium text-[#151513] sm:text-2xl">
                                {activeService.title}
                              </h3>
                            </div>
                            <div className="shrink-0 text-right">
                              <span className="block font-mono-num text-xs text-[#9C9A92] line-through">
                                ₹
                                {activeService.comparePriceInr.toLocaleString(
                                  "en-IN"
                                )}
                              </span>
                              <span className="font-mono-num text-lg font-semibold text-[#151513] sm:text-xl">
                                ₹{activeService.priceInr.toLocaleString("en-IN")}
                              </span>
                            </div>
                          </div>

                          <p className="mt-3 text-sm leading-relaxed text-[#5F5E59]">
                            {activeService.tagline}
                          </p>

                          <div className="mt-4 flex flex-wrap gap-2 text-[11px] text-[#5F5E59]">
                            <span className="inline-flex items-center gap-1 rounded-full border border-[#E5E0D5] bg-white px-2.5 py-1">
                              <HiOutlineMapPin className="h-3.5 w-3.5 text-[#151513]" />
                              {activeService.publicVenueRequired
                                ? "Public Venue Required"
                                : "Verified Support"}
                            </span>
                            <span className="inline-flex items-center gap-1 rounded-full border border-[#E5E0D5] bg-white px-2.5 py-1">
                              <HiOutlineLockClosed className="h-3.5 w-3.5 text-[#151513]" />
                              Dual Consent + OTP
                            </span>
                          </div>

                          <motion.button
                            whileHover={{ y: -2 }}
                            whileTap={{ scale: 0.98 }}
                            type="button"
                            onClick={() =>
                              openBookWith({ serviceId: activeService.id })
                            }
                            className="cursor-pointer mt-5 flex w-full items-center justify-center gap-2 rounded-2xl border border-[#151513] bg-[#C4F567] px-4 py-3 text-sm font-medium text-[#151513]"
                          >
                            <span className="truncate">
                              Book {activeService.title}
                            </span>
                            <HiArrowRight className="h-4 w-4 shrink-0" />
                          </motion.button>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>

                {/* Right Interactive Plan List */}
                <div className="grid min-w-0 gap-2.5 sm:grid-cols-2 lg:col-span-7 2xl:col-span-8 min-[2200px]:grid-cols-3">
                  {filteredServices.map((srv, idx) => {
                    const isActive = srv.id === activeService.id;
                    return (
                      <motion.div
                        key={srv.id}
                        initial={{ opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: "some" }}
                        transition={{ duration: 0.3, delay: (idx % 6) * 0.03 }}
                        whileHover={{ y: -2 }}
                        onMouseEnter={() => setActiveServiceId(srv.id)}
                        onClick={() => setActiveServiceId(srv.id)}
                        className={`cursor-pointer flex min-w-0 flex-col justify-between rounded-2xl border p-4 transition-colors ${
                          isActive
                            ? "border-[#151513] bg-[#FAF8F5] shadow-[0_2px_0_#151513]"
                            : "border-[#E5E0D5] bg-white hover:border-[#151513]/50"
                        }`}
                      >
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="font-display text-base font-medium text-[#151513] 2xl:text-lg">
                              {srv.title}
                            </h3>
                            <span className="shrink-0 font-mono-num text-sm font-semibold text-[#151513] 2xl:text-base">
                              ₹{srv.priceInr.toLocaleString("en-IN")}
                            </span>
                          </div>
                          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#5F5E59] 2xl:text-sm">
                            {srv.tagline}
                          </p>
                        </div>

                        <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-[#F2EEE5] pt-2.5">
                          <div className="flex items-center gap-1.5 font-mono-num text-[11px] text-[#8C8A82]">
                            <HiOutlineClock className="h-3.5 w-3.5 shrink-0" />
                            <span>{srv.durationLabel}</span>
                            <span className="line-through">
                              ₹{srv.comparePriceInr.toLocaleString("en-IN")}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              openBookWith({ serviceId: srv.id });
                            }}
                            className="group/book cursor-pointer inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#151513]/25 bg-white py-1 pl-3 pr-1.5 text-[11px] font-medium text-[#151513] transition-all hover:border-[#151513] hover:bg-[#C4F567]"
                          >
                            <span>Book</span>
                            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#151513] text-[#C4F567] transition-transform duration-200 group-hover/book:translate-x-0.5 group-hover/book:-translate-y-0.5">
                              <HiArrowUpRight className="h-3 w-3" />
                            </span>
                          </button>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          {/* 3. HINGE-INSPIRED PHOTO LOOKBOOK: MEET THE ROSTER */}
          <section
            id="partners"
            className={`${CONTAINER} py-14 md:py-24 2xl:py-28`}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.5 }}
              className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
            >
              <div>
                <span className="inline-block rounded-full bg-[#E6DFFF] px-3 py-1 font-mono-num text-[11px] font-medium uppercase tracking-wider text-[#151513]">
                  Verified Lookbook
                </span>
                <h2 className="mt-3 font-display text-2xl font-medium tracking-tight text-[#151513] sm:text-4xl 2xl:text-5xl">
                  Real profiles. Real prompts. Zero catfish.
                </h2>
              </div>

              <div className="inline-flex self-start rounded-full border border-[#E5E0D5] bg-white p-1 sm:self-auto">
                {(["Any", "Girlfriend", "Boyfriend"] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setPartnerFilter(tab)}
                    className={`relative cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors sm:px-4 sm:text-sm ${
                      partnerFilter === tab
                        ? "text-white"
                        : "text-[#5F5E59] hover:text-[#151513]"
                    }`}
                  >
                    {partnerFilter === tab && (
                      <motion.span
                        layoutId="partner-filter-pill"
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-full bg-[#151513]"
                      />
                    )}
                    <span className="relative z-10">
                      {tab === "Any" ? "All" : `${tab}s`}
                    </span>
                  </button>
                ))}
              </div>
            </motion.div>

            <motion.div
              layout
              className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:gap-7 min-[2200px]:grid-cols-4"
            >
              <AnimatePresence mode="popLayout">
                {visiblePartners.map((partner, idx) => (
                  <motion.article
                    layout
                    key={partner.id}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.35, delay: idx * 0.05 }}
                    whileHover={{ y: -4 }}
                    className="group flex min-w-0 flex-col overflow-hidden rounded-3xl border border-[#E5E0D5] bg-white transition-colors hover:border-[#151513]"
                  >
                    <div className="relative aspect-[3/3.4] w-full overflow-hidden bg-[#F2EEE5]">
                      <Image
                        src={partner.imageUrl}
                        alt={`${partner.name}, verified ${partner.roleLabel} partner in ${partner.city}`}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 2200px) 33vw, 25vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                      <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
                        <span className="truncate rounded-full border border-[#151513]/15 bg-white/95 px-2.5 py-1 text-[11px] font-medium text-[#151513] backdrop-blur-xs sm:px-3 sm:text-xs">
                          {partner.roleLabel} · {partner.city}
                        </span>
                        <span className="inline-flex shrink-0 items-center whitespace-nowrap rounded-full bg-[#FFF2A6] px-2.5 py-1 font-mono-num text-[11px] font-medium text-[#151513]">
                          ★ {partner.rating.toFixed(1)}
                        </span>
                      </div>

                      <div className="absolute inset-x-3 bottom-3 rounded-2xl border border-[#151513]/10 bg-[#FAF8F5]/95 p-3 backdrop-blur-xs">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex min-w-0 items-center gap-1.5">
                            <h3 className="truncate font-display text-sm font-semibold text-[#151513] sm:text-base">
                              {partner.name}, {partner.age}
                            </h3>
                            <HiCheckBadge className="h-4 w-4 shrink-0 text-[#151513]" />
                          </div>
                          <span className="shrink-0 font-mono-num text-[11px] text-[#5F5E59]">
                            {partner.area}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                      <div>
                        <div className="rounded-2xl bg-[#FAF8F5] p-3.5">
                          <p className="font-mono-num text-[10px] uppercase tracking-wider text-[#8C8A82]">
                            {partner.promptQuestion}
                          </p>
                          <p className="mt-1 text-sm font-medium text-[#151513]">
                            {partner.promptAnswer}
                          </p>
                        </div>

                        <div className="mt-3.5 flex flex-wrap gap-1.5">
                          {partner.vibeTags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full border border-[#E5E0D5] px-2.5 py-0.5 text-[11px] text-[#5F5E59]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#F2EEE5] pt-4">
                        <span className="font-mono-num text-[11px] text-[#5F5E59]">
                          {partner.bookingsCount} hangs · {partner.responseTime}
                        </span>
                        <motion.button
                          whileHover={{ scale: 1.03 }}
                          whileTap={{ scale: 0.97 }}
                          type="button"
                          onClick={() =>
                            openBookWith({
                              partnerId: partner.id,
                              preference: partner.roleLabel,
                              serviceId: partner.serviceIds[0],
                            })
                          }
                          className="cursor-pointer inline-flex items-center gap-1.5 rounded-full border border-[#151513] bg-[#C4F567] px-4 py-1.5 text-xs font-medium text-[#151513]"
                        >
                          Book {partner.name.split(" ")[0]}
                          <HiArrowRight className="h-3.5 w-3.5" />
                        </motion.button>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </motion.div>
          </section>

          {/* 4. INTERACTIVE DUAL-CONSENT & SAFETY SIMULATOR */}
          <section
            id="safety"
            className="border-y border-[#E5E0D5] bg-[#F2EEE5]/70 py-14 md:py-24 2xl:py-28"
          >
            <div className={CONTAINER}>
              <div className="grid gap-8 lg:grid-cols-12 lg:items-center 2xl:gap-14">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.5 }}
                  className="min-w-0 lg:col-span-5"
                >
                  <span className="inline-block rounded-full bg-[#D6F4EB] px-3 py-1 font-mono-num text-[11px] font-medium uppercase tracking-wider text-[#151513]">
                    How Legal & Safety Protection Works
                  </span>
                  <h2 className="mt-3 font-display text-2xl font-medium tracking-tight text-[#151513] sm:text-4xl 2xl:text-5xl">
                    Mutual digital consent before anyone meets IRL
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#5F5E59] sm:text-base 2xl:text-lg">
                    To protect both the booked partner and you—and shield the
                    platform under Indian IT Act intermediary rules—GoPartner
                    logs a two-sided clickwrap contract + OTP lock for every
                    hang.
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2.5">
                    <Link
                      href="/safety"
                      className="group inline-flex items-center gap-1.5 rounded-full border border-[#151513] bg-white px-4 py-2 text-xs font-medium text-[#151513] transition-colors hover:bg-[#FAF8F5]"
                    >
                      <span>Safety Protocol</span>
                      <HiArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </Link>
                    <Link
                      href="/terms"
                      className="rounded-full border border-[#E5E0D5] bg-white px-4 py-2 text-xs font-medium text-[#5F5E59] hover:border-[#151513] hover:text-[#151513]"
                    >
                      Intermediary Terms
                    </Link>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{ duration: 0.55 }}
                  className="min-w-0 lg:col-span-7"
                >
                  <div className="rounded-3xl border border-[#151513] bg-white p-4 shadow-[0_5px_0_#151513] sm:p-6 2xl:p-8">
                    <div className="flex flex-col gap-3 border-b border-[#F2EEE5] pb-4 sm:flex-row sm:items-center sm:justify-between">
                      <div className="grid grid-cols-1 gap-1 rounded-2xl border border-[#E5E0D5] bg-[#FAF8F5] p-1 min-[420px]:inline-flex min-[420px]:grid-cols-none min-[420px]:rounded-full">
                        <button
                          type="button"
                          onClick={() => setConsentTab("client")}
                          className={`relative cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                            consentTab === "client"
                              ? "text-white"
                              : "text-[#5F5E59]"
                          }`}
                        >
                          {consentTab === "client" && (
                            <motion.span
                              layoutId="consent-tab-pill"
                              transition={{
                                type: "spring",
                                stiffness: 400,
                                damping: 32,
                              }}
                              className="absolute inset-0 rounded-full bg-[#151513]"
                            />
                          )}
                          <span className="relative z-10">
                            1. What the Booker Signs
                          </span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setConsentTab("partner")}
                          className={`relative cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                            consentTab === "partner"
                              ? "text-white"
                              : "text-[#5F5E59]"
                          }`}
                        >
                          {consentTab === "partner" && (
                            <motion.span
                              layoutId="consent-tab-pill"
                              transition={{
                                type: "spring",
                                stiffness: 400,
                                damping: 32,
                              }}
                              className="absolute inset-0 rounded-full bg-[#151513]"
                            />
                          )}
                          <span className="relative z-10">
                            2. What the Partner Signs
                          </span>
                        </button>
                      </div>
                      <span className="font-mono-num text-[10px] text-[#5F5E59] sm:text-[11px]">
                        POLICY v1.2 · AUDIT LOGGED
                      </span>
                    </div>

                    <AnimatePresence mode="wait">
                      <motion.div
                        key={consentTab}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.22 }}
                        className="mt-5 space-y-2.5"
                      >
                        {(consentTab === "client"
                          ? [
                              "18+ Government ID & Mobile OTP verified prior to checkout",
                              "Strictly platonic pledge — zero sexual or coercive expectations",
                              "Public-venue-only address enforced (cafe, mall, cinema, fest)",
                              "Intermediary assumption-of-risk & indemnity logged with UTC + IP",
                            ]
                          : [
                              "18+ Aadhaar/PAN KYC + selfie check approved before listing",
                              "Independent companion status (not an employee/agent)",
                              "Absolute right to decline or exit via SOS with zero penalty",
                              "Escrow payout held safely until mutual End-OTP wrap-up",
                            ]
                        ).map((line) => (
                          <div
                            key={line}
                            className="flex items-start gap-3 rounded-2xl border border-[#E5E0D5] bg-[#FAF8F5] px-3.5 py-3 sm:px-4"
                          >
                            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-[#151513] bg-[#C4F567]">
                              <FiCheck className="h-3.5 w-3.5 text-[#151513]" />
                            </span>
                            <span className="text-xs leading-relaxed text-[#151513] sm:text-sm">
                              {line}
                            </span>
                          </div>
                        ))}
                      </motion.div>
                    </AnimatePresence>

                    <div className="mt-5 grid grid-cols-1 gap-2.5 border-t border-[#F2EEE5] pt-4 text-center min-[360px]:grid-cols-3">
                      <motion.div
                        whileHover={{ y: -2 }}
                        className="rounded-2xl bg-[#FFF2A6]/60 p-2.5"
                      >
                        <HiOutlineDocumentCheck className="mx-auto h-4 w-4 text-[#151513]" />
                        <p className="mt-1 font-mono-num text-[10px] font-medium sm:text-[11px]">
                          IP + UTC Log
                        </p>
                      </motion.div>
                      <motion.div
                        whileHover={{ y: -2 }}
                        className="rounded-2xl bg-[#E6DFFF]/60 p-2.5"
                      >
                        <HiOutlineLockClosed className="mx-auto h-4 w-4 text-[#151513]" />
                        <p className="mt-1 font-mono-num text-[10px] font-medium sm:text-[11px]">
                          Start/End OTP
                        </p>
                      </motion.div>
                      <motion.div
                        whileHover={{ y: -2 }}
                        className="rounded-2xl bg-[#FFE0D6]/70 p-2.5"
                      >
                        <HiOutlineShieldExclamation className="mx-auto h-4 w-4 text-[#151513]" />
                        <p className="mt-1 font-mono-num text-[10px] font-medium sm:text-[11px]">
                          24/7 SOS Freeze
                        </p>
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* 5. BECOME A PARTNER: INTERACTIVE EARNINGS & SOCIAL PHOTO SPLIT */}
          <section
            id="how-it-works"
            className={`${CONTAINER} py-14 md:py-24 2xl:py-28`}
          >
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.55 }}
              className="grid items-center gap-8 rounded-[2rem] border border-[#151513] bg-white p-5 sm:p-10 lg:grid-cols-12 2xl:gap-12 2xl:p-12"
            >
              <div className="min-w-0 lg:col-span-6">
                <span className="inline-block rounded-full bg-[#E6DFFF] px-3 py-1 font-mono-num text-[11px] font-medium uppercase tracking-wider text-[#151513]">
                  Become a Partner
                </span>
                <h2 className="mt-4 font-display text-2xl font-medium tracking-tight text-[#151513] sm:text-4xl 2xl:text-5xl">
                  Turn free evenings into paid coffee & concert hangs
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#5F5E59] 2xl:text-base">
                  Pick the exact activities you enjoy, meet only at public
                  places you approve, and get paid via UPI right after End-OTP
                  checkout.
                </p>

                <div className="mt-6 rounded-2xl border border-[#E5E0D5] bg-[#FAF8F5] p-4 sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2.5">
                    <span className="text-xs font-medium text-[#5F5E59]">
                      Hangs per week:{" "}
                      <strong className="font-mono-num text-[#151513]">
                        {hangsPerWeek}
                      </strong>
                    </span>
                    <div className="inline-flex rounded-full border border-[#E5E0D5] bg-white p-0.5 text-[11px]">
                      <button
                        type="button"
                        onClick={() => setHangMix("chill")}
                        className={`cursor-pointer rounded-full px-2.5 py-1 font-medium transition-colors ${
                          hangMix === "chill"
                            ? "bg-[#151513] text-white"
                            : "text-[#5F5E59]"
                        }`}
                      >
                        Coffee & Chill
                      </button>
                      <button
                        type="button"
                        onClick={() => setHangMix("events")}
                        className={`cursor-pointer rounded-full px-2.5 py-1 font-medium transition-colors ${
                          hangMix === "events"
                            ? "bg-[#151513] text-white"
                            : "text-[#5F5E59]"
                        }`}
                      >
                        Movies & Events
                      </button>
                    </div>
                  </div>

                  <CustomRangeSlider
                    min={1}
                    max={12}
                    value={hangsPerWeek}
                    onChange={setHangsPerWeek}
                    ariaLabel="Hangs per week"
                  />

                  <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2 border-t border-[#E5E0D5] pt-3">
                    <span className="text-xs text-[#5F5E59]">
                      Estimated weekly earnings
                    </span>
                    <div className="flex items-baseline gap-1">
                      <span
                        ref={earningsValueRef}
                        className="font-mono-num text-xl font-semibold text-[#151513] sm:text-2xl"
                      >
                        ₹{estimatedWeeklyInr.toLocaleString("en-IN")}
                      </span>
                      <span className="text-xs font-normal text-[#5F5E59]">
                        / week
                      </span>
                    </div>
                  </div>
                </div>

                <motion.button
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  type="button"
                  onClick={() => setBecomeModalOpen(true)}
                  className="cursor-pointer mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#151513] bg-[#C4F567] px-5 py-3.5 text-sm font-medium text-[#151513] shadow-[0_3px_0_#151513] sm:w-auto sm:px-6"
                >
                  <HiOutlineHeart className="h-4 w-4 shrink-0" />
                  <span>Apply as a Partner in 5 Mins</span>
                  <HiArrowRight className="h-4 w-4 shrink-0" />
                </motion.button>
              </div>

              <div className="min-w-0 lg:col-span-6">
                <div className="relative aspect-[4/3.2] overflow-hidden rounded-3xl border border-[#151513]/15 bg-[#F2EEE5]">
                  <Image
                    src="/images/become-partner.jpg"
                    alt="Friends smiling over laptop and iced coffee at a sunlit studio cafe"
                    fill
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                  <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#151513]/15 bg-white/95 p-3 backdrop-blur-xs sm:bottom-4 sm:left-4 sm:right-4 sm:p-3.5">
                    <div className="min-w-0">
                      <p className="font-display text-xs font-semibold text-[#151513] sm:text-sm">
                        Your schedule, your boundaries
                      </p>
                      <p className="text-[11px] text-[#5F5E59] sm:text-xs">
                        Decline any request · Escrow-guaranteed UPI
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full bg-[#C4F567] px-2.5 py-1 font-mono-num text-[11px] font-medium text-[#151513] sm:px-3 sm:text-xs">
                      18+ KYC
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </section>

          {/* 6. VISUAL IRL STORIES (TESTIMONIALS) */}
          <section className="border-y border-[#E5E0D5] bg-white py-14 md:py-24 2xl:py-28">
            <div className={CONTAINER}>
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.45 }}
                className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end"
              >
                <div>
                  <span className="inline-block rounded-full bg-[#FFE0D6] px-3 py-1 font-mono-num text-[11px] font-medium uppercase tracking-wider text-[#151513]">
                    IRL Stories
                  </span>
                  <h2 className="mt-3 font-display text-2xl font-medium tracking-tight text-[#151513] sm:text-4xl 2xl:text-5xl">
                    People actually hanging out offline
                  </h2>
                </div>
                <p className="text-sm text-[#5F5E59]">
                  Verified public-venue sessions across 5 Indian cities.
                </p>
              </motion.div>

              <div className="mt-8 grid gap-5 md:grid-cols-3 2xl:gap-7">
                {TESTIMONIALS.map((item, idx) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.4, delay: idx * 0.08 }}
                    whileHover={{ y: -4 }}
                    className="flex min-w-0 flex-col overflow-hidden rounded-3xl border border-[#E5E0D5] bg-[#FAF8F5]"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden">
                      <Image
                        src={item.imageUrl}
                        alt={item.serviceUsed}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover"
                      />
                      <span
                        className={`absolute left-3 top-3 rounded-full border border-[#151513]/15 px-2.5 py-0.5 font-mono-num text-[10px] font-medium text-[#151513] sm:left-3.5 sm:top-3.5 sm:px-3 sm:text-[11px] ${item.badgeColor}`}
                      >
                        {item.serviceUsed}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-5">
                      <p className="text-sm leading-relaxed text-[#151513] 2xl:text-base">
                        &ldquo;{item.quote}&rdquo;
                      </p>
                      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#E5E0D5] pt-3">
                        <span className="font-display text-sm font-semibold text-[#151513]">
                          {item.name}
                        </span>
                        <span className="font-mono-num text-[11px] text-[#5F5E59]">
                          {item.handle} · {item.city}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* 7. STICKY 2-COLUMN FAQS WITH ANIMATED ACCORDION */}
          <section
            id="faqs"
            className={`${CONTAINER} py-14 md:py-24 2xl:py-28`}
          >
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="min-w-0 lg:sticky lg:top-24 lg:col-span-4 lg:self-start">
                <span className="inline-block rounded-full bg-[#FFF2A6] px-3 py-1 font-mono-num text-[11px] font-medium uppercase tracking-wider text-[#151513]">
                  Zero Gatekeeping
                </span>
                <h2 className="mt-3 font-display text-2xl font-medium tracking-tight text-[#151513] sm:text-3xl 2xl:text-4xl">
                  Questions everyone asks first
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#5F5E59] 2xl:text-base">
                  Everything about platonic rules, digital consent logs, public
                  meetups, pricing, and getting paid.
                </p>
                <motion.button
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  type="button"
                  onClick={() => openBookWith()}
                  className="cursor-pointer mt-6 inline-flex items-center gap-1.5 rounded-full border border-[#151513] bg-[#C4F567] px-5 py-2.5 text-xs font-medium text-[#151513]"
                >
                  <HiSparkles className="h-3.5 w-3.5" />
                  Book a Partner Now
                </motion.button>
              </div>

              <div className="min-w-0 space-y-3 lg:col-span-8">
                {FAQS.map((faq) => {
                  const isOpen = openFaqId === faq.id;
                  return (
                    <div
                      key={faq.id}
                      className="overflow-hidden rounded-2xl border border-[#E5E0D5] bg-white"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaqId(isOpen ? "" : faq.id)}
                        className="cursor-pointer flex w-full items-center justify-between gap-4 px-4 py-4 text-left sm:px-5"
                      >
                        <span className="font-display text-sm font-medium text-[#151513] sm:text-base 2xl:text-lg">
                          {faq.question}
                        </span>
                        <FiChevronDown
                          className={`h-4 w-4 shrink-0 text-[#5F5E59] transition-transform duration-300 ${
                            isOpen ? "rotate-180 text-[#151513]" : ""
                          }`}
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{
                              duration: 0.25,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            className="overflow-hidden"
                          >
                            <div className="border-t border-[#F2EEE5] px-4 py-4 text-xs leading-relaxed text-[#5F5E59] sm:px-5 sm:text-sm 2xl:text-base">
                              {faq.answer}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        </main>

        {/* EDITORIAL FOOTER */}
        <footer className="border-t border-[#E5E0D5] bg-white">
          <div className={`${CONTAINER} py-12`}>
            <div className="grid gap-8 md:grid-cols-12">
              <div className="md:col-span-5">
                <div className="flex items-center gap-2.5">
                  <Image
                    src="/logo.png"
                    alt="GoPartner logo"
                    width={32}
                    height={32}
                    className="h-8 w-8"
                  />
                  <span className="font-display text-lg font-semibold text-[#151513]">
                    GoPartner
                  </span>
                </div>
                <p className="mt-3 max-w-sm text-xs leading-relaxed text-[#5F5E59] 2xl:text-sm">
                  GoPartner is a strictly platonic companionship & social
                  support marketplace for consenting 18+ adults. Intermediary
                  compliance under IT Act Sec. 79 with mandatory KYC,
                  public-venue rules, and dual digital consent logging.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 text-xs min-[380px]:grid-cols-2 sm:grid-cols-3 md:col-span-7 2xl:text-sm">
                <div>
                  <p className="font-display text-sm font-semibold text-[#151513]">
                    Explore
                  </p>
                  <ul className="mt-3 space-y-2 text-[#5F5E59]">
                    <li>
                      <button
                        type="button"
                        onClick={() => openBookWith()}
                        className="cursor-pointer hover:text-[#151513]"
                      >
                        Book a Partner
                      </button>
                    </li>
                    <li>
                      <button
                        type="button"
                        onClick={() => setBecomeModalOpen(true)}
                        className="cursor-pointer hover:text-[#151513]"
                      >
                        Become a Partner
                      </button>
                    </li>
                    <li>
                      <a href="#services" className="hover:text-[#151513]">
                        16 Plans & Pricing
                      </a>
                    </li>
                  </ul>
                </div>

                <div>
                  <p className="font-display text-sm font-semibold text-[#151513]">
                    Legal & Consent
                  </p>
                  <ul className="mt-3 space-y-2 text-[#5F5E59]">
                    <li>
                      <Link href="/terms" className="hover:text-[#151513]">
                        Terms & Indemnity
                      </Link>
                    </li>
                    <li>
                      <Link href="/safety" className="hover:text-[#151513]">
                        Safety & Consent Policy
                      </Link>
                    </li>
                    <li>
                      <Link href="/privacy" className="hover:text-[#151513]">
                        Privacy Policy
                      </Link>
                    </li>
                  </ul>
                </div>

                <div>
                  <p className="font-display text-sm font-semibold text-[#151513]">
                    Grievance Desk
                  </p>
                  <p className="mt-3 text-[#5F5E59]">IT Rules 2021 Compliance</p>
                  <p className="mt-1 font-mono-num text-[11px] text-[#151513]">
                    safety@gopartner.in
                  </p>
                  <p className="mt-1 text-[11px] text-[#5F5E59]">
                    24/7 Incident & SOS Desk
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-[#F2EEE5] pt-6 text-[11px] text-[#8C8A82] sm:flex-row sm:items-center">
              <p>© 2026 GoPartner Technologies. 18+ Strictly Platonic Only.</p>
              <p className="font-mono-num">
                Zero escorting · Zero illegal solicitation · Public venues first
              </p>
            </div>
          </div>
        </footer>

        <AnimatePresence>
          {bookModalOpen && (
            <BookPartnerModal
              key="book-modal"
              isOpen={bookModalOpen}
              initialServiceId={modalServiceId}
              initialPartnerId={modalPartnerId}
              initialPreference={modalPreference}
              onClose={() => setBookModalOpen(false)}
              onBookingCreated={(b) => setRecentBooking(b)}
            />
          )}
          {becomeModalOpen && (
            <BecomePartnerModal
              key="become-modal"
              isOpen={becomeModalOpen}
              onClose={() => setBecomeModalOpen(false)}
            />
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
