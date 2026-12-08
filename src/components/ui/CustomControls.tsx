"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  HiOutlineCalendarDays,
  HiOutlineChevronLeft,
  HiOutlineChevronRight,
  HiOutlineClock,
} from "react-icons/hi2";

/* -------------------------------------------------------------------------- */
/* 1. Custom Date Picker (Quick Chips + Tactile Calendar Popover)             */
/* -------------------------------------------------------------------------- */

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function formatIsoDate(year: number, monthIndex: number, day: number): string {
  const m = String(monthIndex + 1).padStart(2, "0");
  const d = String(day).padStart(2, "0");
  return `${year}-${m}-${d}`;
}

function formatReadableDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  const dt = new Date(y, m - 1, d);
  return dt.toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}

interface CustomDatePickerProps {
  value: string;
  onChange: (isoDate: string) => void;
}

export function CustomDatePicker({ value, onChange }: CustomDatePickerProps) {
  const [open, setOpen] = useState(false);

  const initialDate = useMemo(() => {
    const [y, m, d] = value.split("-").map(Number);
    if (y && m && d) return new Date(y, m - 1, d);
    return new Date(2026, 11, 12);
  }, [value]);

  const [viewYear, setViewYear] = useState(initialDate.getFullYear());
  const [viewMonth, setViewMonth] = useState(initialDate.getMonth());

  const quickDays = useMemo(() => {
    const base = new Date(2026, 11, 8); // matches app timeline
    return Array.from({ length: 4 }, (_, i) => {
      const dt = new Date(base);
      dt.setDate(base.getDate() + i + 1);
      const iso = formatIsoDate(dt.getFullYear(), dt.getMonth(), dt.getDate());
      const label =
        i === 0
          ? "Tomorrow"
          : dt.toLocaleDateString("en-IN", {
              weekday: "short",
              day: "numeric",
              month: "short",
            });
      return { iso, label };
    });
  }, []);

  const calendarDays = useMemo(() => {
    const firstDayOfWeek = new Date(viewYear, viewMonth, 1).getDay();
    const totalDays = new Date(viewYear, viewMonth + 1, 0).getDate();
    const cells: Array<{ day: number | null; iso: string | null }> = [];
    for (let i = 0; i < firstDayOfWeek; i++) {
      cells.push({ day: null, iso: null });
    }
    for (let d = 1; d <= totalDays; d++) {
      cells.push({ day: d, iso: formatIsoDate(viewYear, viewMonth, d) });
    }
    return cells;
  }, [viewYear, viewMonth]);

  const prevMonth = () => {
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const nextMonth = () => {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  return (
    <div className="relative">
      <div className="flex flex-wrap gap-1.5">
        {quickDays.map((item) => {
          const active = value === item.iso;
          return (
            <button
              key={item.iso}
              type="button"
              onClick={() => {
                onChange(item.iso);
                setOpen(false);
              }}
              className={`cursor-pointer rounded-xl border px-2.5 py-2 text-xs font-medium transition-all ${
                active
                  ? "border-[#151513] bg-[#C4F567] text-[#151513] shadow-[0_2px_0_#151513]"
                  : "border-[#DED8CC] bg-white text-[#5F5E59] hover:border-[#151513]/60 hover:text-[#151513]"
              }`}
            >
              {item.label}
            </button>
          );
        })}
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className={`cursor-pointer inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition-all ${
            open || !quickDays.some((q) => q.iso === value)
              ? "border-[#151513] bg-[#FFF2A6] text-[#151513]"
              : "border-[#DED8CC] bg-white text-[#151513] hover:border-[#151513]/60"
          }`}
        >
          <HiOutlineCalendarDays className="h-3.5 w-3.5" />
          <span>
            {quickDays.some((q) => q.iso === value)
              ? "Pick date"
              : formatReadableDate(value)}
          </span>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.16 }}
            className="mt-2.5 w-full max-w-[300px] rounded-2xl border border-[#151513] bg-white p-3.5 shadow-[0_12px_28px_rgba(21,21,19,0.14)]"
          >
            <div className="flex items-center justify-between pb-2.5">
              <button
                type="button"
                onClick={prevMonth}
                aria-label="Previous month"
                className="cursor-pointer rounded-lg border border-[#E5E0D5] p-1 text-[#151513] hover:bg-[#FAF8F5]"
              >
                <HiOutlineChevronLeft className="h-4 w-4" />
              </button>
              <span className="font-display text-xs font-semibold text-[#151513]">
                {MONTHS[viewMonth]} {viewYear}
              </span>
              <button
                type="button"
                onClick={nextMonth}
                aria-label="Next month"
                className="cursor-pointer rounded-lg border border-[#E5E0D5] p-1 text-[#151513] hover:bg-[#FAF8F5]"
              >
                <HiOutlineChevronRight className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-7 gap-1 text-center font-mono-num text-[10px] text-[#8C8A82]">
              {WEEKDAYS.map((w) => (
                <span key={w} className="py-1">
                  {w}
                </span>
              ))}
            </div>

            <div className="mt-1 grid grid-cols-7 gap-1">
              {calendarDays.map((cell, i) => {
                if (!cell.day || !cell.iso) {
                  return <span key={`empty-${i}`} />;
                }
                const isSelected = value === cell.iso;
                return (
                  <button
                    key={cell.iso}
                    type="button"
                    onClick={() => {
                      onChange(cell.iso!);
                      setOpen(false);
                    }}
                    className={`cursor-pointer flex h-8 w-full items-center justify-center rounded-lg font-mono-num text-xs transition-colors ${
                      isSelected
                        ? "border border-[#151513] bg-[#C4F567] font-semibold text-[#151513]"
                        : "text-[#151513] hover:bg-[#FAF8F5]"
                    }`}
                  >
                    {cell.day}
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

/* -------------------------------------------------------------------------- */
/* 2. Custom Time Slot Picker                                                 */
/* -------------------------------------------------------------------------- */

const TIME_SLOTS = [
  { value: "11:00", label: "11:00 AM" },
  { value: "13:30", label: "1:30 PM" },
  { value: "16:00", label: "4:00 PM" },
  { value: "17:00", label: "5:00 PM" },
  { value: "19:00", label: "7:00 PM" },
  { value: "20:30", label: "8:30 PM" },
];

interface CustomTimePickerProps {
  value: string;
  onChange: (time24: string) => void;
}

export function CustomTimePicker({ value, onChange }: CustomTimePickerProps) {
  return (
    <div className="grid grid-cols-3 gap-1.5">
      {TIME_SLOTS.map((slot) => {
        const active = value === slot.value;
        return (
          <button
            key={slot.value}
            type="button"
            onClick={() => onChange(slot.value)}
            className={`cursor-pointer inline-flex items-center justify-center gap-1 rounded-xl border px-2 py-2 font-mono-num text-[11px] font-medium transition-all ${
              active
                ? "border-[#151513] bg-[#151513] text-[#C4F567]"
                : "border-[#DED8CC] bg-white text-[#5F5E59] hover:border-[#151513]/60 hover:text-[#151513]"
            }`}
          >
            <HiOutlineClock className="h-3 w-3 shrink-0" />
            <span>{slot.label}</span>
          </button>
        );
      })}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Custom Tactile Range Slider                                             */
/* -------------------------------------------------------------------------- */

interface CustomRangeSliderProps {
  min: number;
  max: number;
  value: number;
  onChange: (val: number) => void;
  ariaLabel?: string;
}

export function CustomRangeSlider({
  min,
  max,
  value,
  onChange,
  ariaLabel,
}: CustomRangeSliderProps) {
  const pct = ((value - min) / (max - min)) * 100;

  return (
    <div className="pt-3 pb-1">
      <div className="relative flex h-7 items-center">
        <div className="h-3 w-full overflow-hidden rounded-full border border-[#151513]/20 bg-white">
          <div
            className="h-full rounded-full bg-[#C4F567] transition-all duration-150"
            style={{ width: `${pct}%` }}
          />
        </div>
        <div
          className="pointer-events-none absolute top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#151513] bg-white shadow-[0_2px_0_#151513] transition-all duration-150"
          style={{ left: `${pct}%` }}
        >
          <span className="absolute inset-1 rounded-full bg-[#151513]" />
        </div>
        <input
          type="range"
          min={min}
          max={max}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          aria-label={ariaLabel}
          className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
        />
      </div>

      <div className="mt-1.5 flex items-center justify-between font-mono-num text-[10px] text-[#8C8A82]">
        {[1, 4, 8, 12].map((tick) => (
          <button
            key={tick}
            type="button"
            onClick={() => onChange(tick)}
            className={`cursor-pointer rounded-md px-1.5 py-0.5 transition-colors ${
              value === tick
                ? "bg-[#151513] text-white"
                : "hover:bg-[#E5E0D5]/60 hover:text-[#151513]"
            }`}
          >
            {tick}x
          </button>
        ))}
      </div>
    </div>
  );
}
