import { Shield } from "lucide-react";
import { fetchPageData } from "@/lib/api";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";

export const dynamic = "force-dynamic";

export default async function PrivacyPolicyPage() {
  const { cms, connected, apiBaseUrl } = await fetchPageData("privacy-policy");

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F8F6] text-[#111827]">
      <Navbar cms={cms} connected={connected} apiBaseUrl={apiBaseUrl} />

      <main className="flex-1">
        <section className="bg-[#F9F8F6] border-b-2 border-[#14262B] py-14">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-widest text-[#B45309] mb-3">
              <Shield className="w-4 h-4" /> LEGAL &amp; PRIVACY GOVERNANCE
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#111827]">
              Privacy Policy
            </h1>
            <p className="font-mono text-xs uppercase tracking-wider text-[#4B5563] mt-2.5">
              {cms.site_name} &middot; Managed via Laravel Website CMS
            </p>
          </div>
        </section>

        <section className="py-12 bg-[#F1F3F5]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-[#FFFFFF] rounded-sm border border-[#D1D5DB] border-t-4 border-t-[#14262B] p-6 sm:p-10">
              <MarkdownRenderer content={cms.privacy_policy_content} />
            </div>
          </div>
        </section>
      </main>

      <Footer cms={cms} apiBaseUrl={apiBaseUrl} />
    </div>
  );
}
