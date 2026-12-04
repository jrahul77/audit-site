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

  const types = ["ALL", ...Array.from(new Set(deadlines.map((d) => String(d.compliance_type || "General"))))];
  const filteredDeadlines =
    typeFilter === "ALL" ? deadlines : deadlines.filter((d) => String(d.compliance_type) === typeFilter);

  return (
    <div className="space-y-8">
      {/* Live ERP Telemetry Counters */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        {[
          { label: "Clients in ERP", value: stats.active_clients ?? 0 },
          { label: "Audits Tracked", value: stats.audits_managed ?? 0 },
          { label: "GST Returns", value: stats.gst_returns ?? 0 },
          { label: "ITR Filings", value: stats.itr_filings ?? 0 },
          { label: "TDS Returns", value: stats.tds_returns ?? 0 },
        ].map((s, i) => (
          <div key={i} className="rounded-xl bg-white border border-slate-200 p-4 text-center shadow-xs">
            <div className="text-2xl font-extrabold text-[#0B1F3A]">{Number(s.value).toLocaleString()}</div>
            <div className="text-xs font-medium text-slate-500 mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-xl bg-slate-100 p-1">
          {[
            { id: "deadlines", label: "Statutory Deadlines", icon: CalendarClock },
            { id: "gst", label: "GST Return Schedule", icon: FileSpreadsheet },
            { id: "rules", label: "Compliance Rules", icon: ShieldCheck },
          ].map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                onClick={() => setTab(t.id as any)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition ${
                  tab === t.id ? "bg-white text-[#0B1F3A] shadow-xs" : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <Icon className="w-4 h-4 text-emerald-600" />
                {t.label}
              </button>
            );
          })}
        </div>

        {tab === "deadlines" && (
          <div className="flex flex-wrap gap-1.5">
            {types.map((tp) => (
              <button
                key={tp}
                onClick={() => setTypeFilter(tp)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition ${
                  typeFilter === tp
                    ? "bg-[#0B1F3A] text-white border-[#0B1F3A]"
                    : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                }`}
              >
                {tp}
              </button>
            ))}
          </div>
        )}
      </div>

      {tab === "deadlines" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredDeadlines.map((d) => (
            <div key={d.id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs hover:shadow-md transition flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                    {d.compliance_type || "Compliance"}
                  </span>
                  <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                    d.priority === "high" ? "bg-rose-50 text-rose-700" : "bg-amber-50 text-amber-800"
                  }`}>
                    Due {d.due_date || "Scheduled"}
                  </span>
                </div>
                <h3 className="font-bold text-slate-900 text-base">{d.title}</h3>
                {d.description && <p className="text-xs text-slate-600 mt-2 leading-relaxed">{d.description}</p>}
              </div>
              <Link
                href={`/contact?type=gst_compliance&subject=${encodeURIComponent(`Filing Assistance: ${d.title}`)}`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 hover:text-emerald-800"
              >
                Request Partner Filing <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ))}
        </div>
      )}

      {tab === "gst" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {gstTypes.map((g) => (
            <div key={g.id} className="bg-white rounded-2xl border border-slate-200 p-5 flex items-start justify-between gap-4">
              <div>
                <div className="font-mono text-xs font-bold text-emerald-700 bg-emerald-50 inline-block px-2.5 py-0.5 rounded-md mb-2">
                  {g.code}
                </div>
                <h3 className="font-bold text-slate-900">{g.name}</h3>
                <p className="text-sm text-slate-600 mt-1">{g.description}</p>
              </div>
              <div className="text-right shrink-0">
                <div className="text-xs font-semibold text-slate-500">{g.frequency}</div>
                <div className="text-sm font-bold text-[#0B1F3A] mt-1">Day {g.default_due_day}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === "rules" && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {rules.map((r) => (
            <div key={r.id} className="bg-white rounded-2xl border border-slate-200 p-5">
              <div className="text-xs font-semibold text-emerald-700 uppercase">{r.compliance_type} · {r.frequency}</div>
              <h3 className="font-bold text-slate-900 mt-1.5">{r.name}</h3>
              <p className="text-sm text-slate-600 mt-2">{r.description}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
