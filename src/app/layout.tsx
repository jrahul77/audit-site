import type { Metadata } from "next";
import { Newsreader, Public_Sans, Fira_Code } from "next/font/google";
import "./globals.css";
import { BRAND_LOGO_TEXT } from "@/lib/defaults";

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
});

const publicSans = Public_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-public-sans",
});

const firaCode = Fira_Code({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-fira-code",
});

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
      className={`${newsreader.variable} ${publicSans.variable} ${firaCode.variable}`}
    >
      <body className="font-sans bg-[#F9F8F6] text-[#111827] antialiased selection:bg-[#1D4ED8]/15 selection:text-[#14262B]">
        {children}
      </body>
    </html>
  );
}
