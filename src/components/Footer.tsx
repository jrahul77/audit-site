import Link from "next/link";
import { Mail, Phone, MapPin, Clock, ExternalLink } from "lucide-react";
import { APP_CONFIG } from "@/lib/defaults";
import type { CmsContent } from "@/lib/types";

export function Footer({
  cms,
  apiBaseUrl,
}: {
  cms: CmsContent;
  apiBaseUrl: string;
}) {
  return (
    <footer className="bg-[#0E1B1F] text-[#D1D5DB] border-t-2 border-[#B45309]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-sm bg-[#14262B] border border-[#B45309]/60 flex items-center justify-center text-[#F9F8F6] font-mono font-semibold text-xs tracking-wider">
              {(cms.logo_text || cms.site_name).slice(0, 2).toUpperCase()}
            </span>
            <span className="font-serif font-semibold text-white text-xl tracking-tight">
              {cms.site_name}
            </span>
          </div>
          <p className="text-sm text-[#9CA3AF] leading-relaxed">
            {cms.footer_description || cms.tagline}
          </p>
          <a
            href={`${apiBaseUrl}/website-cms`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#F9F8F6] hover:text-[#F59E0B] border-b border-[#B45309]/60 pb-0.5 transition"
          >
            Manage Content in Laravel CMS <ExternalLink className="w-3 h-3" />
          </a>
        </div>

        <div>
          <h4 className="font-mono text-[11px] uppercase tracking-widest text-[#F59E0B] pb-2.5 mb-4 border-b border-white/10">
            01 // Navigation
          </h4>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link href="/" className="text-[#D1D5DB] hover:text-white transition">
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/#erp-showcase"
                className="text-[#D1D5DB] hover:text-white transition"
              >
                {APP_CONFIG.navShowcaseLabel}
              </Link>
            </li>
            <li>
              <Link href="/about" className="text-[#D1D5DB] hover:text-white transition">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/contact" className="text-[#D1D5DB] hover:text-white transition">
                Contact &amp; Inquiries
              </Link>
            </li>
            <li>
              <a
                href={apiBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#93C5FD] hover:text-white transition font-mono text-xs"
              >
                ERP Admin Portal &nearr;
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-mono text-[11px] uppercase tracking-widest text-[#F59E0B] pb-2.5 mb-4 border-b border-white/10">
            02 // Legal &amp; Governance
          </h4>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link
                href="/privacy-policy"
                className="text-[#D1D5DB] hover:text-white transition"
              >
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link
                href="/terms-of-service"
                className="text-[#D1D5DB] hover:text-white transition"
              >
                Terms of Service
              </Link>
            </li>
            <li>
              <Link href="/contact" className="text-[#D1D5DB] hover:text-white transition">
                Data &amp; Compliance Desk
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-mono text-[11px] uppercase tracking-widest text-[#F59E0B] pb-2.5 mb-4 border-b border-white/10">
            03 // Chambers &amp; Contact
          </h4>
          <ul className="space-y-3 text-sm text-[#9CA3AF]">
            <li className="flex items-start gap-2.5">
              <Mail className="w-4 h-4 mt-0.5 text-[#B45309] shrink-0" />
              <a
                href={`mailto:${cms.contact_email}`}
                className="hover:text-white transition break-all"
              >
                {cms.contact_email}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <Phone className="w-4 h-4 mt-0.5 text-[#B45309] shrink-0" />
              <span className="font-mono text-xs text-[#D1D5DB] mt-0.5">
                {cms.contact_phone}
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 mt-0.5 text-[#B45309] shrink-0" />
              <span>{cms.contact_address}</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Clock className="w-4 h-4 mt-0.5 text-[#B45309] shrink-0" />
              <span>{cms.business_hours}</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Tabular Colophon Bar */}
      <div className="border-t border-white/10 bg-[#0A1417]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-[11px] text-[#9CA3AF]">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>&copy; {new Date().getFullYear()} {cms.site_name}</span>
            <span className="text-white/20">|</span>
            <span>STATUTORY PRACTICE LEDGER</span>
            <span className="text-white/20">|</span>
            <span>LARAVEL ERP BACKEND</span>
          </div>
          <div className="flex items-center gap-5">
            <Link href="/privacy-policy" className="hover:text-white transition">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="hover:text-white transition">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
