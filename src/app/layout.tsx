import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const fontSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "thrumble.audit — Chartered Accountancy, Tax & Statutory Compliance ERP",
  description: "From Statutory Audits and GST GSTR-1/3B/9 filings to ITR, TDS returns, and encrypted client document vaults, thrumble.audit connects your business directly to our chartered practice workflow.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${fontSans.className} bg-white text-slate-900 antialiased`}>
        {children}
      </body>
    </html>
  );
}
