"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { FiCheck, FiChevronDown } from "react-icons/fi";

export interface CustomSelectOption {
  value: string;
  label: string;
  meta?: string;
  badge?: string;
  imageUrl?: string;
}

interface CustomSelectProps {
  value: string;
  options: CustomSelectOption[];
  onChange: (value: string) => void;
  placeholder?: string;
  ariaLabel?: string;
  className?: string;
  triggerClassName?: string;
  maxMenuHeightClass?: string;
  dropUp?: boolean;
}

export function CustomSelect({
  value,
  options,
  onChange,
  placeholder = "Choose an option",
  ariaLabel,
  className = "",
  triggerClassName = "",
  maxMenuHeightClass = "max-h-72",
  dropUp = false,
}: CustomSelectProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);

  const selected = options.find((opt) => opt.value === value) || options[0];

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className={`relative min-w-0 ${className}`}>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={ariaLabel}
        onClick={() => setOpen((prev) => !prev)}
        className={`cursor-pointer flex w-full items-center justify-between gap-2.5 rounded-2xl border bg-white px-3.5 py-2.5 text-left transition-all focus:outline-none ${
          open
            ? "border-[#151513] ring-4 ring-[#C4F567]/40"
            : "border-[#DED8CC] hover:border-[#151513]/60"
        } ${triggerClassName}`}
      >
        <div className="flex min-w-0 flex-1 items-center gap-2.5">
          {selected?.imageUrl && (
            <span className="relative h-7 w-7 shrink-0 overflow-hidden rounded-lg border border-[#151513]/15 bg-[#F2EEE5]">
              <Image
                src={selected.imageUrl}
                alt={selected.label}
                fill
                sizes="28px"
                className="object-cover"
              />
            </span>
          )}
          <div className="min-w-0 flex-1">
            <span className="block truncate text-xs font-medium text-[#151513] sm:text-sm">
              {selected ? selected.label : placeholder}
            </span>
          </div>
          {selected?.meta && (
            <span className="shrink-0 rounded-full bg-[#F2EEE5] px-2.5 py-0.5 font-mono-num text-[11px] font-medium text-[#151513]">
              {selected.meta}
            </span>
          )}
        </div>
        <FiChevronDown
          className={`h-4 w-4 shrink-0 text-[#5F5E59] transition-transform duration-200 ${
            open ? "rotate-180 text-[#151513]" : ""
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="listbox"
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className={`absolute left-0 right-0 z-50 overflow-hidden rounded-2xl border border-[#151513] bg-white p-1.5 shadow-[0_12px_32px_rgba(21,21,19,0.16)] ${
              dropUp ? "bottom-full mb-2" : "top-full mt-2"
            }`}
          >
            <div className={`${maxMenuHeightClass} space-y-1 overflow-y-auto pr-0.5`}>
              {options.map((opt) => {
                const isSelected = opt.value === value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => {
                      onChange(opt.value);
                      setOpen(false);
                    }}
                    className={`cursor-pointer flex w-full items-center justify-between gap-2.5 rounded-xl px-2.5 py-2 text-left transition-colors ${
                      isSelected
                        ? "bg-[#C4F567]/55 text-[#151513]"
                        : "text-[#151513] hover:bg-[#FAF8F5]"
                    }`}
                  >
                    <div className="flex min-w-0 flex-1 items-center gap-2.5">
                      {opt.imageUrl && (
                        <span className="relative h-8 w-8 shrink-0 overflow-hidden rounded-lg border border-[#151513]/10 bg-[#F2EEE5]">
                          <Image
                            src={opt.imageUrl}
                            alt={opt.label}
                            fill
                            sizes="32px"
                            className="object-cover"
                          />
                        </span>
                      )}
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-medium text-[#151513] sm:text-sm">
                          {opt.label}
                        </p>
                        {opt.badge && (
                          <p className="truncate text-[10px] text-[#5F5E59]">
                            {opt.badge}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      {opt.meta && (
                        <span
                          className={`rounded-full px-2 py-0.5 font-mono-num text-[11px] font-medium ${
                            isSelected
                              ? "bg-[#151513] text-white"
                              : "bg-[#F2EEE5] text-[#151513]"
                          }`}
                        >
                          {opt.meta}
                        </span>
                      )}
                      {isSelected && (
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#151513] text-[#C4F567]">
                          <FiCheck className="h-3 w-3" />
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
