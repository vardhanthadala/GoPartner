"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { HiOutlineShieldCheck, HiSparkles } from "react-icons/hi2";

interface NavbarProps {
  onOpenBook: () => void;
  onOpenBecome: () => void;
}

export function Navbar({ onOpenBook, onOpenBecome }: NavbarProps) {
  return (
    <motion.header
      initial={{ y: -14, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-40 border-b border-[#E5E0D5] bg-[#FAF8F5]/90 backdrop-blur-md"
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-3 sm:px-6 2xl:h-20 2xl:max-w-[1440px] min-[2200px]:max-w-[1760px]">
        <Link href="/" className="group flex min-w-0 shrink-0 items-center gap-2">
          <Image
            src="/logo.png"
            alt="GoPartner logo"
            width={34}
            height={34}
            priority
            className="h-7 w-7 shrink-0 transition-transform duration-300 group-hover:-rotate-6 sm:h-8 sm:w-8 2xl:h-9 2xl:w-9"
          />
          <span className="font-display text-base font-semibold tracking-tight text-[#151513] sm:text-lg 2xl:text-xl">
            GoPartner
          </span>
          <span className="hidden rounded-full border border-[#E5E0D5] bg-white px-2.5 py-0.5 font-mono-num text-[11px] text-[#5F5E59] lg:inline-flex items-center gap-1">
            <HiOutlineShieldCheck className="h-3.5 w-3.5 text-[#151513]" />
            18+ Platonic
          </span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-[#5F5E59] md:flex xl:gap-8 2xl:text-base">
          <a href="#services" className="transition-colors hover:text-[#151513]">
            Services
          </a>
          <a href="#partners" className="transition-colors hover:text-[#151513]">
            Partners
          </a>
          <a
            href="#how-it-works"
            className="transition-colors hover:text-[#151513]"
          >
            Earn
          </a>
          <a href="#safety" className="transition-colors hover:text-[#151513]">
            Safety & Consent
          </a>
          <a href="#faqs" className="transition-colors hover:text-[#151513]">
            FAQs
          </a>
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            type="button"
            onClick={onOpenBecome}
            className="cursor-pointer rounded-full border border-[#151513]/20 bg-white px-2.5 py-1.5 text-[11px] font-medium text-[#151513] transition-colors hover:border-[#151513] hover:bg-[#F2EEE5] sm:px-4 sm:py-2 sm:text-sm 2xl:px-5 2xl:py-2.5"
          >
            <span>Be</span>
            <span className="hidden min-[380px]:inline">come a</span>
            <span> Partner</span>
          </motion.button>
          <motion.button
            whileHover={{ y: -2 }}
            whileTap={{ y: 0, scale: 0.98 }}
            type="button"
            onClick={onOpenBook}
            className="cursor-pointer inline-flex items-center gap-1 rounded-full border border-[#151513] bg-[#C4F567] px-2.5 py-1.5 text-[11px] font-medium text-[#151513] shadow-[0_2px_0_#151513] transition-shadow hover:shadow-[0_3px_0_#151513] sm:gap-1.5 sm:px-4 sm:py-2 sm:text-sm 2xl:px-5 2xl:py-2.5"
          >
            <HiSparkles className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
            <span>Book</span>
            <span className="hidden min-[420px]:inline"> a Partner</span>
          </motion.button>
        </div>
      </div>
    </motion.header>
  );
}
