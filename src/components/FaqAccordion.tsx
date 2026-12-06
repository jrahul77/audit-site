"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import type { FaqItem } from "@/lib/types";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  if (!items || items.length === 0) return null;

  return (
    <div className="divide-y divide-[#D1D5DB] border-y-2 border-[#14262B] bg-[#FFFFFF]">
      {items.map((item, idx) => {
        const isOpen = openIdx === idx;
        const num = String(idx + 1).padStart(2, "0");
        return (
          <div key={idx}>
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-5 text-left hover:bg-[#F9F8F6] transition"
            >
              <div className="flex items-baseline gap-4">
                <span className="font-mono text-xs font-semibold text-[#B45309] shrink-0 tabular-nums">
                  {num}.
                </span>
                <span className="font-serif font-semibold text-[#111827] text-base sm:text-lg leading-snug">
                  {item.question}
                </span>
              </div>
              <span
                className={`w-7 h-7 rounded-sm border flex items-center justify-center shrink-0 transition ${
                  isOpen
                    ? "bg-[#14262B] border-[#14262B] text-white"
                    : "bg-[#F9F8F6] border-[#D1D5DB] text-[#14262B]"
                }`}
              >
                {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
              </span>
            </button>
            {isOpen && (
              <div className="px-5 sm:px-6 pb-5 pl-14 sm:pl-16 text-sm text-[#4B5563] leading-relaxed">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
