import Link from "next/link";
import { Target, Eye, HeartHandshake, Users, ArrowRight } from "lucide-react";
import { fetchPageData } from "@/lib/api";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const { cms, connected, apiBaseUrl } = await fetchPageData("about");

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F8F6] text-[#111827]">
      <Navbar cms={cms} connected={connected} apiBaseUrl={apiBaseUrl} />

      <main className="flex-1">
        {/* Broadsheet Practice Dossier Header */}
        <section className="bg-[#F9F8F6] border-b-2 border-[#14262B] py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-widest text-[#B45309] mb-3">
                <span className="w-2 h-2 rounded-full bg-[#B45309]" />
                PRACTICE DOSSIER // ABOUT {cms.site_name}
              </div>
              <h1 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-[#111827]">
                {cms.about_title}
              </h1>
              <p className="text-lg text-[#4B5563] mt-4 leading-relaxed max-w-3xl">
                {cms.about_subtitle}
              </p>
            </div>
          </div>
        </section>

        {/* Story, Key Metrics & Mission/Vision */}
        <section className="py-16 bg-[#FFFFFF]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-6">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-widest text-[#1D4ED8] mb-1.5">
                  SEC. 01 // PRACTICE HERITAGE
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#111827]">
                  Our Story
                </h2>
              </div>
              <p className="text-[#4B5563] leading-relaxed text-base whitespace-pre-line">
                {cms.about_story}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 border border-[#D1D5DB] border-t-2 border-t-[#14262B] bg-[#F9F8F6] divide-y sm:divide-y-0 sm:divide-x divide-[#D1D5DB] rounded-sm mt-6">
                {(cms.stats_json || []).map((s, idx) => (
                  <div key={idx} className="p-4">
                    <div className="font-mono tabular-nums text-2xl font-semibold text-[#14262B]">
                      {s.value}
                      <span className="text-[#B45309]">{s.suffix || ""}</span>
                    </div>
                    <div className="text-xs text-[#4B5563] mt-1">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-sm border border-[#D1D5DB] border-t-2 border-t-[#14262B] p-6 bg-[#F9F8F6]">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#14262B] mb-2.5">
                  <Target className="w-4 h-4 text-[#1D4ED8]" /> Our Mission
                </div>
                <p className="text-sm text-[#4B5563] leading-relaxed">
                  {cms.mission}
                </p>
              </div>
              <div className="rounded-sm border border-[#D1D5DB] border-t-2 border-t-[#1D4ED8] p-6 bg-[#F9F8F6]">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#14262B] mb-2.5">
                  <Eye className="w-4 h-4 text-[#B45309]" /> Our Vision
                </div>
                <p className="text-sm text-[#4B5563] leading-relaxed">
                  {cms.vision}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Core Values */}
        {(cms.values_json || []).length > 0 && (
          <section className="py-16 border-y border-[#D1D5DB] bg-[#F1F3F5]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-widest text-[#B45309] mb-2">
                <HeartHandshake className="w-4 h-4" /> SEC. 02 // GUIDING PRINCIPLES
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#111827] mb-8">
                Core Values We Live By
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {cms.values_json.map((v, i) => (
                  <div
                    key={i}
                    className="bg-[#FFFFFF] rounded-sm border border-[#D1D5DB] border-t-2 border-t-[#14262B] p-6"
                  >
                    <div className="font-mono text-[10px] uppercase tracking-widest text-[#4B5563] mb-2">
                      PRINCIPLE 0{i + 1}
                    </div>
                    <h3 className="font-serif font-semibold text-[#111827] text-xl">
                      {v.title}
                    </h3>
                    <p className="text-sm text-[#4B5563] mt-2 leading-relaxed">
                      {v.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Leadership Team */}
        {(cms.team_json || []).length > 0 && (
          <section className="py-16 bg-[#FFFFFF]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-widest text-[#1D4ED8] mb-2">
                <Users className="w-4 h-4" /> SEC. 03 // LEADERSHIP
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#111827] mb-8">
                Meet Our Leadership Team
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {cms.team_json.map((member, idx) => (
                  <div
                    key={idx}
                    className="rounded-sm border border-[#D1D5DB] border-t-2 border-t-[#14262B] p-6 bg-[#FFFFFF]"
                  >
                    <div className="w-11 h-11 rounded-sm bg-[#14262B] flex items-center justify-center text-[#F9F8F6] font-mono font-semibold text-sm tracking-wider mb-4">
                      {member.name
                        .split(" ")
                        .map((w) => w[0])
                        .join("")
                        .slice(0, 2)
                        .toUpperCase()}
                    </div>
                    <h3 className="font-serif font-semibold text-[#111827] text-xl">
                      {member.name}
                    </h3>
                    <div className="font-mono text-[11px] uppercase tracking-wider font-medium mt-1 text-[#1D4ED8]">
                      {member.role}
                    </div>
                    <p className="text-sm text-[#4B5563] mt-3 leading-relaxed">
                      {member.bio}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-12 pt-8 border-t border-[#D1D5DB] text-center">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-sm bg-[#14262B] hover:bg-[#1D4ED8] text-white text-sm font-semibold tracking-wide transition"
                >
                  Connect With Our Team <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer cms={cms} apiBaseUrl={apiBaseUrl} />
    </div>
  );
}
