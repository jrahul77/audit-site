import { Suspense } from "react";
import { Mail, Phone, MapPin, Clock, ShieldCheck } from "lucide-react";
import { fetchPageData } from "@/lib/api";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ContactForm } from "@/components/ContactForm";

export const dynamic = "force-dynamic";

export default async function ContactPage() {
  const { cms, connected, apiBaseUrl } = await fetchPageData("contact");

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F8F6] text-[#111827]">
      <Navbar cms={cms} connected={connected} apiBaseUrl={apiBaseUrl} />

      <main className="flex-1">
        {/* Broadsheet Contact Header */}
        <section className="bg-[#F9F8F6] border-b-2 border-[#14262B] py-14 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-widest text-[#B45309] mb-3">
              <span className="w-2 h-2 rounded-full bg-[#B45309]" />
              DIRECT ERP CONTACT DESK
            </div>
            <h1 className="font-serif text-3xl sm:text-5xl font-semibold tracking-tight text-[#111827]">
              Contact {cms.site_name}
            </h1>
            <p className="text-[#4B5563] mt-3 max-w-2xl text-base leading-relaxed">
              Submit your inquiry below &mdash; it is delivered straight to our Laravel ERP Admin Panel with a unique tracking reference.
            </p>
          </div>
        </section>

        <section className="py-14 bg-[#F1F3F5]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-5">
              <div className="bg-[#FFFFFF] rounded-sm border border-[#D1D5DB] border-t-4 border-t-[#14262B] p-6 space-y-5">
                <div className="pb-3 border-b border-[#D1D5DB]">
                  <div className="font-mono text-[10px] uppercase tracking-widest text-[#1D4ED8] mb-1">
                    CHAMBERS &amp; DIRECTORY
                  </div>
                  <h2 className="font-serif text-xl font-semibold text-[#111827]">
                    Reach Us Directly
                  </h2>
                </div>

                <div className="divide-y divide-[#D1D5DB] text-sm">
                  <div className="flex items-start gap-3 py-3.5 first:pt-0">
                    <Mail className="w-4 h-4 mt-1 shrink-0 text-[#1D4ED8]" />
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-wider text-[#4B5563]">
                        Email
                      </div>
                      <a
                        href={`mailto:${cms.contact_email}`}
                        className="font-semibold text-[#111827] hover:text-[#1D4ED8] hover:underline"
                      >
                        {cms.contact_email}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 py-3.5">
                    <Phone className="w-4 h-4 mt-1 shrink-0 text-[#1D4ED8]" />
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-wider text-[#4B5563]">
                        Phone
                      </div>
                      <div className="font-mono text-sm font-medium text-[#111827]">
                        {cms.contact_phone}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 py-3.5">
                    <MapPin className="w-4 h-4 mt-1 shrink-0 text-[#1D4ED8]" />
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-wider text-[#4B5563]">
                        Address
                      </div>
                      <div className="text-[#4B5563] leading-relaxed">
                        {cms.contact_address}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 pt-3.5">
                    <Clock className="w-4 h-4 mt-1 shrink-0 text-[#1D4ED8]" />
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-wider text-[#4B5563]">
                        Operating Hours
                      </div>
                      <div className="text-[#4B5563]">{cms.business_hours}</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-[#FFFFFF] rounded-sm border border-[#D1D5DB] border-l-4 border-l-[#1D4ED8] p-6 space-y-2">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#14262B]">
                  <ShieldCheck className="w-4 h-4 text-[#B45309]" /> Admin Panel Integration
                </div>
                <p className="text-xs text-[#4B5563] leading-relaxed">
                  Messages submitted here POST to{" "}
                  <code className="bg-[#F1F3F5] border border-[#D1D5DB] px-1.5 py-0.5 rounded-sm font-mono text-[#14262B]">
                    /api/public/contact
                  </code>{" "}
                  on the Laravel backend and appear immediately in the{" "}
                  <strong className="text-[#111827]">Contact Inquiries</strong> inbox inside the ERP Admin Panel.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="bg-[#FFFFFF] rounded-sm border border-[#D1D5DB] p-8 font-mono text-xs uppercase tracking-wider text-[#4B5563]">
                    Loading contact form...
                  </div>
                }
              >
                <ContactForm />
              </Suspense>
            </div>
          </div>
        </section>
      </main>

      <Footer cms={cms} apiBaseUrl={apiBaseUrl} />
    </div>
  );
}
