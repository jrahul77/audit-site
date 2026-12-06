import type { CmsContent } from "./types";

export const BRAND_LOGO_TEXT =
  process.env.NEXT_PUBLIC_LOGO_TEXT?.trim() || "ThemeStacker Audit";

export const FOOTER_CREDITS =
  process.env.NEXT_PUBLIC_FOOTER_CREDITS?.trim() || "Copyright ThemeStacker";

export const APP_CONFIG = {
  slug: "audit",
  brand: BRAND_LOGO_TEXT,
  footerCredits: FOOTER_CREDITS,
  defaultApiUrl: "http://127.0.0.1:8001",
  frontendPort: 3001,
  navShowcaseLabel: "Compliance Calendar",
  theme: {
  "heroBg": "from-[#14262B] via-[#14262B] to-[#0E1B1F]",
  "accentBg": "bg-[#14262B] hover:bg-[#1D4ED8] text-white",
  "accentText": "text-[#1D4ED8]",
  "accentSoft": "bg-[#1D4ED8]/8 text-[#1D4ED8] border-[#1D4ED8]/25",
  "badgeDark": "bg-[#B45309]/10 text-[#B45309] border-[#B45309]/30",
  "surfaceTint": "bg-[#F1F3F5]",
  "primaryHex": "#14262B",
  "accentHex": "#1D4ED8"
},
  inquiryTypes: [
  {
    "value": "statutory_audit",
    "label": "Financial Statement / SOC 2 Audit Proposal"
  },
  {
    "value": "gst_compliance",
    "label": "Multi-State Sales & Use Tax Compliance"
  },
  {
    "value": "itr_tds",
    "label": "Federal IRS (1120/1065/1040) & 1099/W-2 Filings"
  },
  {
    "value": "advisory",
    "label": "Fractional CFO & US Tax Advisory"
  },
  {
    "value": "general",
    "label": "General CPA Practice Inquiry"
  }
],
  extraFields: [
  {
    "key": "entity_type",
    "label": "Business Entity Type",
    "placeholder": "C-Corp / S-Corp / LLC / Partnership"
  },
  {
    "key": "gstin_or_fy",
    "label": "EIN / Target Tax Year",
    "placeholder": "e.g., Tax Year 2026 or Multi-State Nexus"
  }
],
  workflowSteps: [
  {
    "step": "01",
    "title": "Scope & Nexus Review",
    "desc": `We map your EINs, multi-state sales tax nexus, GAAP audit scope, and pending IRS tax periods inside ${BRAND_LOGO_TEXT}.`
  },
  {
    "step": "02",
    "title": "Encrypted Vault Onboarding",
    "desc": "Receive isolated SOC 2 client portal access to upload trial balances, bank statements, and W-9/1099 records securely."
  },
  {
    "step": "03",
    "title": "Automated Deadline Execution",
    "desc": "Our CPA partners execute reconciliations, audit workpapers, and e-filings ahead of every IRS and state cutoff."
  },
  {
    "step": "04",
    "title": "Transcripts, Reports & Advisory",
    "desc": "Download IRS e-file confirmations, signed GAAP audit opinions, and tax planning memos anytime from your portal."
  }
],
} as const;

export const DEFAULT_CMS: CmsContent = {
  "site_name": BRAND_LOGO_TEXT,
  "tagline": "US CPA, Audit & Federal/State Tax Compliance ERP",
  "logo_text": BRAND_LOGO_TEXT,
  "announcement_bar": "Tax Year 2026 Financial Audit & Federal/State Filing Desk is now open \u2014 Schedule your CPA compliance review.",
  "announcement_active": true,
  "hero_badge": "AICPA & PCAOB Aligned Practice ERP \u2022 Live Compliance Engine",
  "hero_title": "Precision Audit, Tax & Regulatory Compliance \u2014 Powered by Real-Time ERP",
  "hero_subtitle": `From US GAAP Financial Audits and Federal Form 1120/1065 filings to Multi-State Sales & Use Tax, Form 1099/W-2 withholding, and encrypted client vaults, ${BRAND_LOGO_TEXT} connects your business directly to our CPA practice workflow.`,
  "hero_cta_text": "Schedule Audit Consultation",
  "hero_cta_link": "/contact",
  "hero_secondary_cta_text": "Explore Compliance Calendar",
  "hero_secondary_cta_link": "#erp-showcase",
  "hero_image_url": "",
  "stats_json": [
    {
      "label": "Corporate Clients Served",
      "value": "480",
      "suffix": "+"
    },
    {
      "label": "On-Time IRS & State Filings",
      "value": "99.7",
      "suffix": "%"
    },
    {
      "label": "GAAP & SOC 2 Audits Delivered",
      "value": "1,250",
      "suffix": "+"
    },
    {
      "label": "Licensed CPAs & Tax Advisors",
      "value": "65",
      "suffix": "+"
    }
  ],
  "features_section_title": "End-to-End CPA Practice Capabilities",
  "features_section_subtitle": "Every engagement runs on our auditable ERP with digital workpapers, IRS deadline automation, and client portal visibility.",
  "features_json": [
    {
      "title": "GAAP & SOC 2 Audits",
      "description": "Risk-based AICPA & PCAOB audit checklists, digital workpapers, control testing logs, and partner sign-off trails.",
      "icon": "shield-check",
      "badge": "Assurance"
    },
    {
      "title": "Sales & Use Tax Automation",
      "description": "End-to-end economic nexus tracking, state sales tax return filings, and exemption certificate reconciliation.",
      "icon": "file-spreadsheet",
      "badge": "State & Local"
    },
    {
      "title": "Federal & State Tax Filings",
      "description": "Corporate Form 1120, S-Corp 1120-S, Partnership 1065, and Individual 1040 preparation with e-file tracking.",
      "icon": "calculator",
      "badge": "Federal Tax"
    },
    {
      "title": "Payroll, 1099 & W-2 Compliance",
      "description": "Quarterly Form 941 payroll tax verification, EFTPS deposit logs, and timely annual W-2 and 1099-NEC filing.",
      "icon": "landmark",
      "badge": "Withholding"
    },
    {
      "title": "SOC 2 Encrypted Document Vault",
      "description": "Version-controlled client document exchange with role-based access and immutable audit trails.",
      "icon": "lock",
      "badge": "Security"
    },
    {
      "title": "Compliance Deadline Radar",
      "description": "Automated alerts ahead of IRS estimated tax, Form 941, franchise tax, and annual report due dates to eliminate penalties.",
      "icon": "calendar-clock",
      "badge": "Zero Penalty"
    }
  ],
  "showcase_title": "Live US Tax Compliance Calendar & Filing Engine",
  "showcase_subtitle": `Pulled directly from our ${BRAND_LOGO_TEXT} Laravel ERP \u2014 track active compliance rules, federal & state return schedules, and upcoming IRS filing deadlines.`,
  "testimonials_json": [
    {
      "name": "David Gallagher",
      "role": "CFO",
      "organization": "Midwest Precision Manufacturing LLC",
      "quote": `Having our US GAAP audits, multi-state sales tax reconciliations, and workpapers tracked on ${BRAND_LOGO_TEXT} cut our quarter-close turnaround in half.`,
      "rating": 5
    },
    {
      "name": "Rachel Delgado",
      "role": "Founder & CEO",
      "organization": "HarborCloud Logistics Inc.",
      "quote": "We never miss a Form 941 or estimated tax deadline anymore. Every EFTPS receipt, e-file confirmation, and audited financial statement is accessible in seconds.",
      "rating": 5
    },
    {
      "name": "Jonathan Whitaker",
      "role": "Managing Director",
      "organization": "Atlantic Infrastructure Partners",
      "quote": "Transparent billing, structured audit findings, and proactive federal tax advisory \u2014 this is how modern US CPA firms should operate.",
      "rating": 5
    }
  ],
  "faq_json": [
    {
      "question": "How does your portal connect to the ERP backend?",
      "answer": `All federal and state compliance deadlines, return types, and service inquiries sync directly with our ${BRAND_LOGO_TEXT} Laravel ERP database in real time.`
    },
    {
      "question": "Can we submit documents securely for IRS and audit filings?",
      "answer": "Yes. Once onboarded as a client, you receive isolated SOC 2 Client Portal credentials with versioned document uploads and engagement billing downloads."
    },
    {
      "question": "Do you support multi-state LLCs, C-Corps, and consolidated group audits?",
      "answer": "Yes, our practice ERP manages multi-entity corporate groups across all 50 US states, multiple EINs, and fiscal years."
    },
    {
      "question": "How quickly will a CPA Partner respond to my contact inquiry?",
      "answer": "Every inquiry submitted on our Contact page appears immediately in our Practice Admin Panel and is assigned within 4 business hours."
    }
  ],
  "cta_banner_title": "Ready for Stress-Free Federal & State Compliance?",
  "cta_banner_subtitle": "Speak directly with our CPA audit partners and tax directors for a tailored compliance roadmap.",
  "cta_banner_button_text": "Book a Partner Call",
  "cta_banner_button_link": "/contact",
  "about_title": `About ${BRAND_LOGO_TEXT} Practice`,
  "about_subtitle": "Combining US CPA rigor with real-time digital practice management.",
  "about_story": `Founded to modernize financial assurance and tax advisory for high-growth US enterprises, ${BRAND_LOGO_TEXT} unifies partner oversight, structured GAAP audit workpapers, federal/state tax lifecycle tracking, and transparent client communication inside one integrated ERP platform. Our team serves manufacturing, SaaS, healthcare, retail, and private equity clients nationwide with uncompromising adherence to AICPA and PCAOB standards.`,
  "mission": "To deliver zero-penalty federal and state tax compliance, transparent GAAP audit assurance, and actionable financial clarity powered by modern practice technology.",
  "vision": "To set the benchmark for digitally native US CPA and advisory practices where compliance is proactive, auditable, and effortless.",
  "values_json": [
    {
      "title": "Independence & Integrity",
      "description": "Unwavering adherence to AICPA/PCAOB standards, professional ethics, and transparent audit documentation."
    },
    {
      "title": "Deadline Discipline",
      "description": "Proactive IRS and state compliance calendars that prevent late fees, interest, and regulatory notices."
    },
    {
      "title": "Confidentiality First",
      "description": "Strict SOC 2 access controls and encrypted vaults protecting EINs, SSNs, payroll, and financial records."
    }
  ],
  "team_json": [
    {
      "name": "Arthur Henderson, CPA",
      "role": "Managing Partner \u2014 Assurance & Audit",
      "bio": "18+ years leading US GAAP financial statement audits, SOC 2 examinations, and ASC 606 transitions for mid-market companies."
    },
    {
      "name": "Catherine Miller, CPA, MST",
      "role": "Partner \u2014 Federal & State Tax",
      "bio": "Specialist in multi-state nexus compliance, corporate Form 1120/1065 structuring, and IRS controversy representation."
    },
    {
      "name": "Mark Reynolds, CPA",
      "role": "Director \u2014 Practice Automation",
      "bio": "Heads compliance calendar automation, 1099/W-2 workflows, and encrypted digital client onboarding."
    }
  ],
  "contact_email": "advisory@thrumble-audit.com",
  "contact_phone": "+1 (212) 555-0190",
  "contact_address": "Suite 1400, 350 Madison Avenue, New York, NY 10017",
  "business_hours": "Mon \u2013 Fri: 8:30 AM \u2013 6:00 PM EST",
  "map_embed_url": "",
  "privacy_policy_content": `## 1. Information We Collect\nWhen you submit an inquiry or engage ${BRAND_LOGO_TEXT} for CPA, tax, or audit services, we collect business and personal identification details including your name, email address, phone number, organization name, EIN, Federal Tax ID, and financial documents necessary to perform our engagement.\n\n## 2. How We Use Your Data\nWe process your information exclusively to:\n- Respond to audit, tax, and compliance consultation inquiries logged in our ERP admin panel.\n- Prepare and e-file Federal IRS returns (Form 1120, 1120-S, 1065, 1040), State Sales & Use Tax returns, 1099/W-2 statements, and GAAP audit reports.\n- Maintain audit workpapers and regulatory trails required by applicable US Federal law, AICPA, and PCAOB guidelines.\n\n## 3. Data Security & SOC 2 Vault Protection\nAll client documents, tax filings, and contact inquiries are stored inside SOC 2 Type II access-controlled environments with role-based permissions, audit logs, and encrypted transport (HTTPS/TLS).\n\n## 4. Confidentiality, CCPA & Retention\nWe never sell or rent client financial records. Audit workpapers and tax records are retained strictly in accordance with IRS, Sarbanes-Oxley (SOX), and CCPA/state privacy mandates.\n\n## 5. Your Rights & Contact\nTo request correction, export, or deletion of non-statutory inquiry data under CCPA or applicable state law, contact our Data Compliance Officer at advisory@thrumble-audit.com.`,
  "terms_of_service_content": `## 1. Scope of Platform & Advisory Services\nThis portal provides public information on our CPA practice, live federal and state compliance schedules sourced from ${BRAND_LOGO_TEXT} ERP, and direct inquiry channels. Submitting a contact form does not establish a formal CPA-client engagement until an Engagement Letter is executed.\n\n## 2. Accuracy of Compliance Calendars\nWhile our ERP compliance calendar is maintained in alignment with IRS, SEC, and State Department of Revenue announcements, filing deadlines may be extended or revised by official notices. Always confirm final filing dates with your assigned CPA partner.\n\n## 3. Client Portal & Credentials\nAuthorized clients granted portal access must safeguard login credentials and ensure timely submission of trial balances, bank statements, and reconciliations prior to filing cutoffs.\n\n## 4. Intellectual Property\nAll content, workflows, compliance trackers, and portal designs belong to ${BRAND_LOGO_TEXT} and its licensors and may not be redistributed without written consent.\n\n## 5. Governing Law\nThese Terms are governed by the laws of the State of New York and applicable US Federal law, with exclusive jurisdiction vested in the state and federal courts of New York County, New York.`,
  "footer_description": "US CPA & Practice Management ERP delivering GAAP audits, Federal/State tax compliance, and fractional CFO advisory.",
  "social_links_json": {
    "linkedin": "https://linkedin.com/company/audit-erp",
    "twitter": "https://x.com/audit_erp",
    "instagram": "https://instagram.com/audit.erp"
  },
  "primary_color": "#14262B",
  "accent_color": "#1D4ED8"
};

export const FALLBACK_ERP: Record<string, any> = {
  "domain": "audit",
  "stats": {
    "active_clients": 482,
    "audits_managed": 1248,
    "gst_returns": 5640,
    "itr_filings": 1890,
    "tds_returns": 1120
  },
  "deadlines": [
    {
      "id": 1,
      "title": "Q4 Corporate Estimated Tax Payment (Form 1120-W)",
      "compliance_type": "Federal Tax",
      "due_date": "2026-12-15",
      "status": "upcoming",
      "priority": "high",
      "description": "Fourth-quarter federal estimated income tax deposit for calendar-year C-Corporations."
    },
    {
      "id": 2,
      "title": "Multi-State Monthly Sales & Use Tax Return",
      "compliance_type": "Sales & Use Tax",
      "due_date": "2026-12-20",
      "status": "upcoming",
      "priority": "high",
      "description": "Monthly economic nexus sales tax reconciliation and remittance across registered US states."
    },
    {
      "id": 3,
      "title": "Year-End Payroll & Bonus Withholding Cutoff",
      "compliance_type": "Payroll / 1099",
      "due_date": "2026-12-31",
      "status": "in_progress",
      "priority": "medium",
      "description": "Final EFTPS federal payroll deposit and employee W-2 fringe benefit reconciliation for Tax Year 2026."
    },
    {
      "id": 4,
      "title": "Q4 Individual Estimated Tax (Form 1040-ES)",
      "compliance_type": "Federal Tax",
      "due_date": "2027-01-15",
      "status": "upcoming",
      "priority": "high",
      "description": "Fourth-quarter estimated tax payment for partners, S-Corp shareholders, and founders."
    },
    {
      "id": 5,
      "title": "Form W-2 & Form 1099-NEC Annual Filing",
      "compliance_type": "Payroll / 1099",
      "due_date": "2027-01-31",
      "status": "upcoming",
      "priority": "high",
      "description": "Furnish W-2s to employees and e-file Form 1099-NEC contractor statements with the IRS and SSA."
    },
    {
      "id": 6,
      "title": "Q4 Employer's Quarterly Tax Return (Form 941)",
      "compliance_type": "Payroll / 1099",
      "due_date": "2027-01-31",
      "status": "upcoming",
      "priority": "medium",
      "description": "Quarterly federal income tax, Social Security, and Medicare withholding return."
    }
  ],
  "compliance_rules": [
    {
      "id": 1,
      "name": "Multi-State Sales Tax Nexus Rule",
      "compliance_type": "Sales & Use Tax",
      "frequency": "Monthly",
      "due_day": 20,
      "description": "Automated state threshold monitoring, exemption certificate check, and return reconciliation."
    },
    {
      "id": 2,
      "name": "US GAAP Financial Audit Workpapers",
      "compliance_type": "Audit",
      "frequency": "Annual",
      "due_day": 30,
      "description": "AICPA/PCAOB risk assessment checklist, trial balance tie-out, and partner sign-off review."
    },
    {
      "id": 3,
      "name": "Quarterly Payroll & 1099 Compliance Rule",
      "compliance_type": "Payroll / 1099",
      "frequency": "Quarterly",
      "due_day": 31,
      "description": "EFTPS deposit matching, W-9/TIN validation, and Form 941/1099-NEC e-filing."
    }
  ],
  "gst_return_types": [
    {
      "id": 1,
      "code": "Form 1120",
      "name": "US Corporation Income Tax Return",
      "frequency": "Annual",
      "default_due_day": 15,
      "description": "Federal corporate income tax return for C-Corporations (due April 15)."
    },
    {
      "id": 2,
      "code": "Form 1065",
      "name": "Partnership & Multi-Member LLC Return",
      "frequency": "Annual",
      "default_due_day": 15,
      "description": "Pass-through entity return with Schedule K-1 issuance (due March 15)."
    },
    {
      "id": 3,
      "code": "Form 941",
      "name": "Employer's Quarterly Federal Tax Return",
      "frequency": "Quarterly",
      "default_due_day": 31,
      "description": "Quarterly reconciliation of wages, federal withholding, and FICA taxes."
    },
    {
      "id": 4,
      "code": "Sales & Use",
      "name": "State Sales & Use Tax Return",
      "frequency": "Monthly",
      "default_due_day": 20,
      "description": "Jurisdiction-level taxable sales reporting and state remittance."
    }
  ]
};
