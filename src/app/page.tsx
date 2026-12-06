import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Star,
  ShieldCheck,
  Database,
} from "lucide-react";
import { fetchHomepageData } from "@/lib/api";
import { APP_CONFIG } from "@/lib/defaults";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ErpShowcase } from "@/components/ErpShowcase";
import { FaqAccordion } from "@/components/FaqAccordion";

export const dynamic = "force-dynamic";

function renderEditorialHeadline(title: string) {
  const parts = title.split("—");
  if (parts.length === 2) {
    return (
      <>
        {parts[0].trim()} &mdash;{" "}
        <span className="italic font-normal text-[#14262B]">
          {parts[1].trim()}
        </span>
      </>
    );
  }
  return title;
}

export default async function HomePage() {
  const { cms, erp, connected, apiBaseUrl } = await fetchHomepageData();

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F8F6] text-[#111827]">
      <Navbar cms={cms} connected={connected} apiBaseUrl={apiBaseUrl} />

      <main className="flex-1">
        {/* Bright Financial Broadsheet Split Hero */}
        <section className="bg-[#F9F8F6] border-b border-[#D1D5DB]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Editorial Column */}
            <div className="lg:col-span-7 space-y-6">
              {cms.hero_badge && (
                <div className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-widest text-[#14262B] border-b border-[#14262B]/30 pb-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#B45309] shrink-0" />
                  <span>{cms.hero_badge}</span>
                </div>
              )}

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold tracking-tight text-[#111827] leading-[1.08]">
                {renderEditorialHeadline(cms.hero_title)}
              </h1>

              <p className="text-base sm:text-lg text-[#4B5563] max-w-2xl leading-relaxed">
                {cms.hero_subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href={cms.hero_cta_link || "/contact"}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-sm bg-[#14262B] hover:bg-[#1D4ED8] text-white text-sm font-semibold tracking-wide transition"
                >
                  {cms.hero_cta_text || "Get Started"}
                  <ArrowRight className="w-4 h-4" />
                </Link>
                {cms.hero_secondary_cta_text && (
                  <Link
                    href={cms.hero_secondary_cta_link || "#erp-showcase"}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-sm text-sm font-semibold bg-[#FFFFFF] text-[#14262B] border border-[#14262B] hover:border-[#1D4ED8] hover:text-[#1D4ED8] transition"
                  >
                    {cms.hero_secondary_cta_text}
                  </Link>
                )}
              </div>

              <div className="pt-6 mt-4 border-t border-[#D1D5DB] flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-wider text-[#4B5563]">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#1D4ED8]" /> Laravel ERP Backend
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#1D4ED8]" /> Admin-Editable CMS
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#1D4ED8]" /> Real-Time Contact Sync
                </span>
              </div>
            </div>

            {/* Right Pure-White Audit Dossier & Statutory Ledger Card */}
            <div className="lg:col-span-5">
              <div className="bg-[#FFFFFF] rounded-sm border border-[#D1D5DB] border-t-4 border-t-[#14262B] shadow-xs">
                <div className="px-6 py-5 border-b border-[#D1D5DB] flex items-start justify-between gap-3">
                  <div>
                    <div className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#B45309]">
                      AUDIT DOSSIER &amp; STATUTORY LEDGER
                    </div>
                    <div className="font-serif text-xl font-semibold text-[#111827] mt-1">
                      {cms.site_name}
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-widest px-2.5 py-1 rounded-sm bg-[#F1F3F5] border border-[#D1D5DB] text-[#14262B] shrink-0">
                    <Database className="w-3 h-3 text-[#1D4ED8]" />
                    {connected ? "LIVE API" : "READY"}
                  </span>
                </div>

                {cms.hero_image_url ? (
                  <div className="px-6 pt-5">
                    <img
                      src={cms.hero_image_url}
                      alt={cms.site_name}
                      className="w-full h-40 object-cover rounded-sm border border-[#D1D5DB]"
                    />
                  </div>
                ) : null}

                {/* Horizontal Financial Ledger Rows */}
                <div className="divide-y divide-[#D1D5DB] px-6">
                  {(cms.stats_json || []).slice(0, 4).map((st, idx) => (
                    <div
                      key={idx}
                      className="py-4 flex items-baseline justify-between gap-4"
                    >
                      <div className="flex items-baseline gap-2.5 min-w-0">
                        <span className="font-mono text-[10px] text-[#4B5563] shrink-0">
                          0{idx + 1}
                        </span>
                        <span className="text-sm font-medium text-[#4B5563] truncate">
                          {st.label}
                        </span>
                      </div>
                      <div className="font-mono tabular-nums text-xl sm:text-2xl font-semibold text-[#14262B] shrink-0">
                        {st.value}
                        <span className="text-[#B45309]">{st.suffix || ""}</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* CMS Footer Strip */}
                <div className="px-6 py-4 bg-[#F9F8F6] border-t border-[#D1D5DB] flex items-center justify-between gap-3 text-xs">
                  <div className="text-[#4B5563]">
                    Update homepage copy directly in Laravel Admin &rarr; Website CMS.
                  </div>
                  <a
                    href={`${apiBaseUrl}/website-cms`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#1D4ED8] hover:text-[#1E40AF] underline underline-offset-4"
                  >
                    Edit CMS
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Core Capabilities / Structured Ledger Index */}
        <section className="py-20 bg-[#FFFFFF]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-12 pb-6 border-b border-[#D1D5DB]">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#1D4ED8] mb-2">
                SEC. 01 // INTEGRATED PRACTICE MODULES
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#111827] tracking-tight">
                {cms.features_section_title}
              </h2>
              <p className="text-base text-[#4B5563] mt-3 leading-relaxed">
                {cms.features_section_subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {(cms.features_json || []).map((feat, idx) => (
                <div
                  key={idx}
                  className={`group rounded-sm border border-[#D1D5DB] border-t-2 ${
                    idx % 2 === 0 ? "border-t-[#14262B]" : "border-t-[#1D4ED8]"
                  } bg-[#FFFFFF] p-6 hover:border-[#14262B] transition flex flex-col justify-between gap-4`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-[#D1D5DB]">
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#14262B]">
                        CLAUSE 0{idx + 1}
                      </span>
                      {feat.badge && (
                        <span className="font-mono text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-sm bg-[#B45309]/10 text-[#B45309] border border-[#B45309]/25">
                          {feat.badge}
                        </span>
                      )}
                    </div>
                    <h3 className="font-serif text-xl font-semibold text-[#111827]">
                      {feat.title}
                    </h3>
                    <p className="text-sm text-[#4B5563] mt-2.5 leading-relaxed">
                      {feat.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Live ERP Interactive Showcase Section */}
        <section
          id="erp-showcase"
          className="py-20 bg-[#F9F8F6] border-y border-[#D1D5DB]"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 pb-6 border-b border-[#D1D5DB]">
              <div className="max-w-3xl">
                <div className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#B45309] mb-2">
                  SEC. 02 // CONNECTED LARAVEL ERP DATA
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#111827] tracking-tight">
                  {cms.showcase_title}
                </h2>
                <p className="text-base text-[#4B5563] mt-2.5 leading-relaxed">
                  {cms.showcase_subtitle}
                </p>
              </div>
              <div className="font-mono text-[11px] text-[#4B5563] shrink-0">
                ENDPOINT:{" "}
                <code className="bg-[#FFFFFF] border border-[#D1D5DB] px-2.5 py-1 rounded-sm text-[#14262B]">
                  GET /api/public/erp-data
                </code>
              </div>
            </div>

            <ErpShowcase erp={erp} />
          </div>
        </section>

        {/* 4-Column Audit Engagement Protocol */}
        <section className="py-20 bg-[#F1F3F5] border-b border-[#D1D5DB]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-14">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#14262B] mb-2">
                SEC. 03 // AUDIT ENGAGEMENT PROTOCOL
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#111827] tracking-tight">
                How We Deliver Seamless Results
              </h2>
              <p className="text-[#4B5563] mt-2.5">
                Every stage connects cleanly between this storefront and our {cms.site_name} backend operations.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {APP_CONFIG.workflowSteps.map((ws) => (
                <div
                  key={ws.step}
                  className="bg-[#FFFFFF] rounded-sm border border-[#D1D5DB] p-6 relative"
                >
                  {/* Top Double Hairline Rule */}
                  <div className="border-t-2 border-[#14262B] pt-[3px] mb-5">
                    <div className="border-t border-[#14262B]/40" />
                  </div>
                  <div className="font-mono text-xs font-semibold uppercase tracking-widest text-[#B45309]">
                    PHASE // {ws.step}
                  </div>
                  <h3 className="font-serif font-semibold text-[#111827] text-lg mt-2.5">
                    {ws.title}
                  </h3>
                  <p className="text-sm text-[#4B5563] mt-2 leading-relaxed">
                    {ws.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Partner & Client Endorsements (Deep Pine-Slate) */}
        {(cms.testimonials_json || []).length > 0 && (
          <section className="py-20 bg-[#14262B] text-[#F9F8F6]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-2xl mb-12 pb-6 border-b border-white/15">
                <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-widest text-[#F59E0B] mb-2">
                  <ShieldCheck className="w-4 h-4" /> SEC. 04 // PARTNER &amp; CLIENT ENDORSEMENTS
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                  Trusted by Clients &amp; Stakeholders
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {cms.testimonials_json.map((t, idx) => (
                  <div
                    key={idx}
                    className="rounded-sm bg-[#0E1B1F]/70 border border-white/15 border-t-2 border-t-[#B45309] p-6 flex flex-col justify-between gap-6"
                  >
                    <div className="space-y-4">
                      <div className="flex gap-1 text-[#F59E0B]">
                        {Array.from({ length: t.rating || 5 }).map((_, s) => (
                          <Star key={s} className="w-3.5 h-3.5 fill-[#F59E0B]" />
                        ))}
                      </div>
                      <p className="font-serif italic text-base sm:text-lg text-[#F9F8F6]/95 leading-relaxed">
                        &ldquo;{t.quote}&rdquo;
                      </p>
                    </div>
                    <div className="pt-4 border-t border-white/15">
                      <div className="font-semibold text-white text-sm">
                        {t.name}
                      </div>
                      <div className="font-mono text-[11px] uppercase tracking-wider text-[#9CA3AF] mt-1">
                        {t.role} &middot; {t.organization}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Broadsheet Ruled FAQ Accordion */}
        <section className="py-20 bg-[#F9F8F6] border-b border-[#D1D5DB]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-10">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#1D4ED8] mb-2">
                SEC. 05 // PRACTICE INQUIRIES &amp; GOVERNANCE
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#111827]">
                Frequently Asked Questions
              </h2>
              <p className="text-[#4B5563] mt-2 text-sm sm:text-base">
                Answers managed directly from our Laravel Website CMS.
              </p>
            </div>
            <FaqAccordion items={cms.faq_json || []} />
          </div>
        </section>

        {/* Bottom Executive Engagement Brief CTA */}
        <section className="py-16 bg-[#FFFFFF]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-sm bg-[#FFFFFF] border border-[#D1D5DB] border-l-4 border-l-[#1D4ED8] p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
              <div className="max-w-2xl">
                <div className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#B45309] mb-2">
                  ENGAGEMENT BRIEF // FY 2026-27
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#111827] tracking-tight">
                  {cms.cta_banner_title}
                </h2>
                <p className="text-[#4B5563] mt-2 text-sm sm:text-base leading-relaxed">
                  {cms.cta_banner_subtitle}
                </p>
              </div>
              <Link
                href={cms.cta_banner_button_link || "/contact"}
                className="shrink-0 inline-flex items-center gap-2 px-6 py-3.5 rounded-sm bg-[#14262B] hover:bg-[#1D4ED8] text-white text-sm font-semibold tracking-wide transition"
              >
                {cms.cta_banner_button_text || "Contact Us"}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer cms={cms} apiBaseUrl={apiBaseUrl} />
    </div>
  );
}
