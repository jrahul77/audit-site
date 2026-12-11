"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, ExternalLink, Radio } from "lucide-react";
import { APP_CONFIG } from "@/lib/defaults";
import type { CmsContent } from "@/lib/types";

export function Navbar({
  cms,
  connected,
  apiBaseUrl,
}: {
  cms: CmsContent;
  connected: boolean;
  apiBaseUrl: string;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/#erp-showcase", label: APP_CONFIG.navShowcaseLabel },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#FFFFFF]/98 backdrop-blur-xs">
      {/* Statutory Announcement Ticker Bar */}
      {cms.announcement_active && cms.announcement_bar && (
        <div className="bg-[#14262B] text-[#F9F8F6] text-xs py-2 px-4 border-b border-[#1E363D]">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-[#F59E0B]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#B45309] inline-block" />
              Statutory Notice
            </span>
            <span className="text-[#F9F8F6]/90 font-normal">
              {cms.announcement_bar}
            </span>
            <Link
              href="/contact"
              className="font-mono text-[11px] uppercase tracking-wider text-white underline decoration-[#B45309] underline-offset-4 hover:text-[#F59E0B] transition"
            >
              Inquire Now &rarr;
            </Link>
          </div>
        </div>
      )}

      {/* Broadsheet Masthead */}
      <div className="border-b border-[#D1D5DB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3 group">
            <span className="w-9 h-9 rounded-sm bg-[#14262B] border border-[#14262B] flex items-center justify-center text-[#F9F8F6] font-mono font-semibold text-xs tracking-wider transition group-hover:bg-[#1D4ED8] group-hover:border-[#1D4ED8]">
              {(cms.logo_text || cms.site_name).slice(0, 2).toUpperCase()}
            </span>
            <div className="leading-tight">
              <div className="font-serif font-semibold text-[#111827] tracking-tight text-lg sm:text-xl">
                {cms.logo_text || cms.site_name}
              </div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-[#4B5563] hidden sm:block max-w-[260px] truncate">
                {cms.tagline}
              </div>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-3.5 py-2 text-sm transition border-b-2 ${
                    active
                      ? "border-[#14262B] text-[#111827] font-semibold"
                      : "border-transparent text-[#4B5563] hover:text-[#111827] hover:border-[#D1D5DB] font-medium"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center gap-2.5">
            <span
              title={
                connected
                  ? `Connected live to Laravel ERP (${apiBaseUrl})`
                  : `Preview mode — start Laravel ERP at ${apiBaseUrl} for live DB sync`
              }
              className={`inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider px-2.5 py-1.5 rounded-sm border ${
                connected
                  ? "bg-[#14262B]/5 text-[#14262B] border-[#14262B]/25"
                  : "bg-[#F1F3F5] text-[#4B5563] border-[#D1D5DB]"
              }`}
            >
              <Radio
                className={`w-3 h-3 ${
                  connected ? "text-[#B45309] animate-pulse" : "text-[#4B5563]"
                }`}
              />
              {connected ? "ERP Live" : "ERP Preview"}
            </span>

            <a
              href="https://audit.themestacker.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider font-medium text-[#111827] hover:text-[#1D4ED8] px-3 py-1.5 rounded-sm border border-[#D1D5DB] hover:border-[#1D4ED8] bg-white transition"
            >
              ERP Admin <ExternalLink className="w-3 h-3" />
            </a>

            <Link
              href={cms.hero_cta_link || "/contact"}
              className="px-4 py-2 rounded-sm bg-[#14262B] hover:bg-[#1D4ED8] text-white text-xs font-semibold tracking-wide transition"
            >
              {cms.hero_cta_text || "Contact Us"}
            </Link>
          </div>

          <button
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            className="md:hidden p-2 rounded-sm border border-[#D1D5DB] text-[#111827] hover:bg-[#F1F3F5]"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Broadsheet Double-Rule Bottom Border */}
      <div className="h-[3px] bg-white border-b-2 border-[#14262B]" />

      {open && (
        <div className="md:hidden border-b-2 border-[#14262B] bg-white px-4 py-4 space-y-2">
          {navLinks.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`block px-3 py-2.5 rounded-sm text-sm border-l-2 transition ${
                  active
                    ? "border-[#14262B] bg-[#F9F8F6] text-[#111827] font-semibold"
                    : "border-transparent text-[#4B5563] hover:bg-[#F9F8F6] hover:text-[#111827]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <div className="pt-3 mt-2 border-t border-[#D1D5DB] flex flex-col gap-2">
            <div className="flex items-center justify-between px-1 py-1">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#4B5563]">
                System Status
              </span>
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#14262B] font-semibold">
                {connected ? "ERP Live" : "ERP Preview"}
              </span>
            </div>
            <a
              href="https://audit.themestacker.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full text-center px-4 py-2.5 rounded-sm font-mono text-xs uppercase tracking-wider font-medium border border-[#D1D5DB] text-[#111827] hover:border-[#14262B]"
            >
              Open Laravel ERP Admin
            </a>
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="w-full text-center px-4 py-2.5 rounded-sm bg-[#14262B] hover:bg-[#1D4ED8] text-white text-xs font-semibold tracking-wide transition"
            >
              {cms.hero_cta_text || "Get Started"}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
