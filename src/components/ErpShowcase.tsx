"use client";

import { useState } from "react";
import Link from "next/link";
import { CalendarClock, FileSpreadsheet, ShieldCheck, ArrowRight } from "lucide-react";

export function ErpShowcase({ erp }: { erp: Record<string, any> }) {
  const [tab, setTab] = useState<"deadlines" | "rules" | "gst">("deadlines");
  const [typeFilter, setTypeFilter] = useState<string>("ALL");

  const deadlines: any[] = erp.deadlines || [];
  const rules: any[] = erp.compliance_rules || [];
  const gstTypes: any[] = erp.gst_return_types || [];
  const stats = erp.stats || {};

  const types = [
    "ALL",
    ...Array.from(new Set(deadlines.map((d) => String(d.compliance_type || "General")))),
  ];
  const filteredDeadlines =
    typeFilter === "ALL"
      ? deadlines
      : deadlines.filter((d) => String(d.compliance_type) === typeFilter);

  return (
    <div className="space-y-8">
      {/* Live ERP Telemetry Ledger Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-5 bg-[#FFFFFF] border border-[#D1D5DB] border-t-2 border-t-[#14262B] rounded-sm divide-y sm:divide-y-0 sm:divide-x divide-[#D1D5DB]">
        {[
          { code: "LGR-01", label: "Clients in ERP", value: stats.active_clients ?? 0 },
          { code: "LGR-02", label: "Audits Tracked", value: stats.audits_managed ?? 0 },
          { code: "LGR-03", label: "Sales & Use Returns", value: stats.gst_returns ?? 0 },
          { code: "LGR-04", label: "IRS Tax Filings", value: stats.itr_filings ?? 0 },
          { code: "LGR-05", label: "1099 / W-2 Filings", value: stats.tds_returns ?? 0 },
        ].map((s, i) => (
          <div key={i} className="p-4 sm:p-5 flex flex-col justify-between">
            <div className="font-mono text-[10px] uppercase tracking-widest text-[#4B5563]">
              {s.code}
            </div>
            <div className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-[#14262B] mt-2">
              {Number(s.value).toLocaleString("en-US")}
            </div>
            <div className="text-xs font-medium text-[#4B5563] mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Ruled Ledger Tabs & Statutory Filters */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b-2 border-[#14262B] pb-0">
        <div className="flex flex-wrap items-center gap-1">
          {[
            { id: "deadlines", label: "Tax & Audit Deadlines", icon: CalendarClock },
            { id: "gst", label: "Federal & State Forms", icon: FileSpreadsheet },
            { id: "rules", label: "Compliance Rules", icon: ShieldCheck },
          ].map((t) => {
            const Icon = t.icon;
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setTab(t.id as any)}
                className={`inline-flex items-center gap-2 px-4 py-3 text-xs sm:text-sm font-semibold border border-b-0 rounded-t-sm transition ${
                  active
                    ? "bg-[#14262B] text-white border-[#14262B]"
                    : "bg-[#FFFFFF] text-[#4B5563] border-[#D1D5DB] hover:text-[#111827] hover:bg-[#F1F3F5]"
                }`}
              >
                <Icon
                  className={`w-4 h-4 ${active ? "text-[#F59E0B]" : "text-[#1D4ED8]"}`}
                />
                {t.label}
              </button>
            );
          })}
        </div>

        {tab === "deadlines" && (
          <div className="flex flex-wrap items-center gap-1.5 pb-2.5">
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#4B5563] mr-1">
              Filter:
            </span>
            {types.map((tp) => (
              <button
                key={tp}
                onClick={() => setTypeFilter(tp)}
                className={`px-2.5 py-1 rounded-sm font-mono text-[11px] uppercase tracking-wider border transition ${
                  typeFilter === tp
                    ? "bg-[#1D4ED8] text-white border-[#1D4ED8]"
                    : "bg-[#FFFFFF] text-[#4B5563] border-[#D1D5DB] hover:border-[#14262B] hover:text-[#111827]"
                }`}
              >
                {tp}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Deadlines Schedule */}
      {tab === "deadlines" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredDeadlines.map((d) => {
            const isHigh = d.priority === "high";
            return (
              <div
                key={d.id}
                className={`bg-[#FFFFFF] rounded-sm border border-[#D1D5DB] border-t-2 ${
                  isHigh ? "border-t-[#B45309]" : "border-t-[#14262B]"
                } p-5 hover:border-[#14262B] transition flex flex-col justify-between gap-5`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-[#D1D5DB]">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-widest px-2 py-0.5 rounded-sm bg-[#1D4ED8]/8 text-[#1D4ED8] border border-[#1D4ED8]/25">
                      {d.compliance_type || "Compliance"}
                    </span>
                    <span
                      className={`font-mono text-[11px] font-semibold tabular-nums px-2 py-0.5 rounded-sm border ${
                        isHigh
                          ? "bg-[#B45309]/10 text-[#B45309] border-[#B45309]/30"
                          : "bg-[#F1F3F5] text-[#14262B] border-[#D1D5DB]"
                      }`}
                    >
                      DUE {d.due_date || "SCHEDULED"}
                    </span>
                  </div>
                  <h3 className="font-serif font-semibold text-[#111827] text-lg leading-snug">
                    {d.title}
                  </h3>
                  {d.description && (
                    <p className="text-xs text-[#4B5563] mt-2 leading-relaxed">
                      {d.description}
                    </p>
                  )}
                </div>
                <div className="pt-3 border-t border-[#D1D5DB]/70 flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#4B5563]">
                    {isHigh ? "Priority Filing" : "Scheduled Filing"}
                  </span>
                  <Link
                    href={`/contact?type=gst_compliance&subject=${encodeURIComponent(
                      `Filing Assistance: ${d.title}`
                    )}`}
                    className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#1D4ED8] hover:text-[#1E40AF] transition"
                  >
                    Request Partner Filing <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Federal & State Tax Forms */}
      {tab === "gst" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {gstTypes.map((g) => (
            <div
              key={g.id}
              className="bg-[#FFFFFF] rounded-sm border border-[#D1D5DB] border-t-2 border-t-[#14262B] p-5 flex items-start justify-between gap-4 hover:border-[#14262B] transition"
            >
              <div>
                <div className="font-mono text-xs font-semibold tracking-wider text-[#B45309] bg-[#B45309]/10 border border-[#B45309]/30 inline-block px-2.5 py-0.5 rounded-sm mb-2.5">
                  {g.code}
                </div>
                <h3 className="font-serif font-semibold text-lg text-[#111827]">
                  {g.name}
                </h3>
                <p className="text-sm text-[#4B5563] mt-1.5 leading-relaxed">
                  {g.description}
                </p>
              </div>
              <div className="text-right shrink-0 pl-4 border-l border-[#D1D5DB]">
                <div className="font-mono text-[10px] uppercase tracking-widest text-[#4B5563]">
                  {g.frequency}
                </div>
                <div className="font-mono tabular-nums text-base font-semibold text-[#14262B] mt-1">
                  DAY {String(g.default_due_day).padStart(2, "0")}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Compliance Rules */}
      {tab === "rules" && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {rules.map((r, idx) => (
            <div
              key={r.id}
              className="bg-[#FFFFFF] rounded-sm border border-[#D1D5DB] border-t-2 border-t-[#1D4ED8] p-5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 pb-2.5 mb-3 border-b border-[#D1D5DB]">
                  <span className="font-mono text-[11px] font-semibold text-[#1D4ED8] uppercase tracking-wider">
                    {r.compliance_type} &middot; {r.frequency}
                  </span>
                  <span className="font-mono text-[10px] text-[#4B5563]">
                    RULE 0{idx + 1}
                  </span>
                </div>
                <h3 className="font-serif font-semibold text-lg text-[#111827]">
                  {r.name}
                </h3>
                <p className="text-sm text-[#4B5563] mt-2 leading-relaxed">
                  {r.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
