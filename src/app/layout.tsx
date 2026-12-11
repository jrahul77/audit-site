import type { Metadata } from "next";
import "./globals.css";
import { BRAND_LOGO_TEXT } from "@/lib/defaults";

export const metadata: Metadata = {
  title: `${BRAND_LOGO_TEXT} — US CPA, Audit & Federal/State Tax Compliance ERP`,
  description:
    `From Financial Statement Audits and Federal Form 1120/1065 filings to Multi-State Sales & Use Tax, 1099/W-2 withholding, and encrypted client vaults, ${BRAND_LOGO_TEXT} connects your business directly to our CPA practice workflow.`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Newsreader:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600;1,700&family=Public+Sans:wght@400;500;600;700&family=Fira+Code:wght@400;500;600&display=swap" rel="stylesheet" />
      </head>
      <body className="font-sans bg-[#F9F8F6] text-[#111827] antialiased selection:bg-[#1D4ED8]/15 selection:text-[#14262B]">
        {children}
      </body>
    </html>
  );
}
