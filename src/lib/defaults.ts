import type { CmsContent } from "./types";

export const APP_CONFIG = {
  slug: "audit",
  brand: "thrumble.audit",
  defaultApiUrl: "http://127.0.0.1:8001",
  frontendPort: 3001,
  navShowcaseLabel: "Compliance Calendar",
  theme: {
  "heroBg": "from-[#071529] via-[#0B1F3A] to-[#0F2D4A]",
  "accentBg": "bg-emerald-600 hover:bg-emerald-700",
  "accentText": "text-emerald-600",
  "accentSoft": "bg-emerald-50 text-emerald-800 border-emerald-200",
  "badgeDark": "bg-emerald-500/15 text-emerald-300 border-emerald-400/30",
  "surfaceTint": "bg-slate-50",
  "primaryHex": "#0B1F3A",
  "accentHex": "#059669"
},
  inquiryTypes: [
  {
    "value": "statutory_audit",
    "label": "Statutory / Internal Audit Proposal"
  },
  {
    "value": "gst_compliance",
    "label": "GST Return & Reconciliation"
  },
  {
    "value": "itr_tds",
    "label": "Income Tax (ITR) & TDS Compliance"
  },
  {
    "value": "advisory",
    "label": "Virtual CFO & Tax Advisory"
  },
  {
    "value": "general",
    "label": "General Practice Inquiry"
  }
],
  extraFields: [
  {
    "key": "entity_type",
    "label": "Business Entity Type",
    "placeholder": "Pvt Ltd / LLP / Partnership / Individual"
  },
  {
    "key": "gstin_or_fy",
    "label": "GSTIN / Target Financial Year",
    "placeholder": "e.g., FY 2026-27 or Multi-GSTIN"
  }
],
  workflowSteps: [
  {
    "step": "01",
    "title": "Scope & Compliance Audit",
    "desc": "We map your GSTINs, TANs, statutory audit scope, and pending tax periods inside thrumble.audit."
  },
  {
    "step": "02",
    "title": "Encrypted Vault Onboarding",
    "desc": "Receive isolated client portal access to upload ledgers, bank statements, and invoices securely."
  },
  {
    "step": "03",
    "title": "Automated Deadline Execution",
    "desc": "Our partners execute reconciliations, working papers, and filings ahead of every statutory cutoff."
  },
  {
    "step": "04",
    "title": "ARN, Reports & Advisory",
    "desc": "Download filed acknowledgements, signed audit reports, and GST invoices anytime from your portal."
  }
],
} as const;

export const DEFAULT_CMS: CmsContent = {
  "site_name": "thrumble.audit",
  "tagline": "Chartered Accountancy, Tax & Statutory Compliance ERP",
  "logo_text": "thrumble.audit",
  "announcement_bar": "FY 2026-27 Statutory Audit & GST Reconciliation Desk is now open \u2014 Schedule your compliance review.",
  "announcement_active": true,
  "hero_badge": "ICAI-Aligned Practice ERP \u2022 Live Statutory Engine",
  "hero_title": "Precision Audit, Tax & Regulatory Compliance \u2014 Powered by Real-Time ERP",
  "hero_subtitle": "From Statutory Audits and GST GSTR-1/3B/9 filings to ITR, TDS returns, and encrypted client document vaults, thrumble.audit connects your business directly to our chartered practice workflow.",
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
      "label": "On-Time GST & ITR Filings",
      "value": "99.7",
      "suffix": "%"
    },
    {
      "label": "Statutory Audits Delivered",
      "value": "1,250",
      "suffix": "+"
    },
    {
      "label": "Dedicated CA Partners & Staff",
      "value": "65",
      "suffix": "+"
    }
  ],
  "features_section_title": "End-to-End Accounting Practice Capabilities",
  "features_section_subtitle": "Every engagement runs on our auditable ERP with working papers, deadline automation, and client portal visibility.",
  "features_json": [
    {
      "title": "Statutory & Internal Audits",
      "description": "Risk-based audit checklists, digital working papers, observation logs, and partner sign-off trails.",
      "icon": "shield-check",
      "badge": "Assurance"
    },
    {
      "title": "GST Return Automation",
      "description": "End-to-end GSTR-1, GSTR-3B, GSTR-9, and ITC reconciliation tracked by tax period and ARN.",
      "icon": "file-spreadsheet",
      "badge": "Indirect Tax"
    },
    {
      "title": "Income Tax & ITR Filings",
      "description": "Corporate, LLP, and individual ITR computation with acknowledgement tracking and refund monitoring.",
      "icon": "calculator",
      "badge": "Direct Tax"
    },
    {
      "title": "TDS Quarterly Compliance",
      "description": "Form 24Q, 26Q, 27Q challan verification, BSR code logs, and timely quarterly return filing.",
      "icon": "landmark",
      "badge": "Withholding"
    },
    {
      "title": "Encrypted Document Vault",
      "description": "Version-controlled client document exchange with role-based access and immutable audit trails.",
      "icon": "lock",
      "badge": "Security"
    },
    {
      "title": "Compliance Deadline Radar",
      "description": "Automated alerts ahead of MCA, GST, TDS, and Advance Tax due dates to eliminate penalties.",
      "icon": "calendar-clock",
      "badge": "Zero Penalty"
    }
  ],
  "showcase_title": "Live Statutory Compliance Calendar & Return Engine",
  "showcase_subtitle": "Pulled directly from our thrumble.audit Laravel ERP \u2014 track active compliance rules, GST return schedules, and upcoming filing deadlines.",
  "testimonials_json": [
    {
      "name": "Rajeshwar Kulkarni",
      "role": "CFO",
      "organization": "Deccan Precision Manufacturing",
      "quote": "Having our statutory audits, GST reconciliations, and working papers tracked on thrumble.audit cut our quarter-close turnaround in half.",
      "rating": 5
    },
    {
      "name": "Meera Deshmukh",
      "role": "Founder",
      "organization": "VayuCloud Logistics Pvt. Ltd.",
      "quote": "We never miss a TDS or GST due date anymore. Every challan, ARN, and signed financial statement is accessible in seconds.",
      "rating": 5
    },
    {
      "name": "Anand Narayanan",
      "role": "Director",
      "organization": "Kaveri Infrastructure Group",
      "quote": "Transparent billing, structured audit observations, and proactive tax advisory \u2014 this is how modern CA practices should operate.",
      "rating": 5
    }
  ],
  "faq_json": [
    {
      "question": "How does your portal connect to the ERP backend?",
      "answer": "All compliance deadlines, return types, and service inquiries sync directly with our thrumble.audit Laravel ERP database in real time."
    },
    {
      "question": "Can we submit documents securely for GST and ITR filings?",
      "answer": "Yes. Once onboarded as a client, you receive isolated Client Portal credentials with versioned document uploads and invoice downloads."
    },
    {
      "question": "Do you support multi-GSTIN enterprises and group audits?",
      "answer": "Yes, our practice ERP manages multi-entity corporate groups across multiple states, GSTINs, TANs, and financial years."
    },
    {
      "question": "How quickly will a Partner respond to my contact inquiry?",
      "answer": "Every inquiry submitted on our Contact page appears immediately in our Practice Admin Panel and is assigned within 4 business hours."
    }
  ],
  "cta_banner_title": "Ready for Stress-Free Statutory Compliance?",
  "cta_banner_subtitle": "Speak directly with our audit partners and tax specialists for a tailored compliance roadmap.",
  "cta_banner_button_text": "Book a Partner Call",
  "cta_banner_button_link": "/contact",
  "about_title": "About thrumble.audit Practice",
  "about_subtitle": "Combining Chartered Accountancy rigor with real-time digital practice management.",
  "about_story": "Founded to modernize statutory assurance and tax advisory for growing Indian enterprises, thrumble.audit unifies partner oversight, structured audit working papers, GST/ITR/TDS lifecycle tracking, and transparent client communication inside one integrated ERP platform. Our team serves manufacturing, SaaS, healthcare, retail, and infrastructure clients with uncompromising adherence to ICAI standards.",
  "mission": "To deliver zero-penalty statutory compliance, transparent audit assurance, and actionable financial clarity powered by modern practice technology.",
  "vision": "To set the benchmark for digitally native accounting and advisory practices where compliance is proactive, auditable, and effortless.",
  "values_json": [
    {
      "title": "Independence & Integrity",
      "description": "Unwavering adherence to statutory standards, ethics, and transparent audit documentation."
    },
    {
      "title": "Deadline Discipline",
      "description": "Proactive compliance calendars that prevent late fees, interest, and regulatory notices."
    },
    {
      "title": "Confidentiality First",
      "description": "Strict access controls and encrypted vaults protecting PAN, GSTIN, and financial records."
    }
  ],
  "team_json": [
    {
      "name": "CA Arvind Sharma, FCA",
      "role": "Managing Partner \u2014 Statutory Audit",
      "bio": "18+ years leading statutory audits and Ind-AS transitions for mid-market corporates."
    },
    {
      "name": "CA Kavita Menon, FCA",
      "role": "Partner \u2014 Direct & Indirect Tax",
      "bio": "Specialist in GST litigation, multi-state reconciliation, and corporate tax structuring."
    },
    {
      "name": "CA Rohan Joshi, ACA",
      "role": "Director \u2014 Practice Automation",
      "bio": "Heads compliance calendar automation, TDS workflows, and digital client onboarding."
    }
  ],
  "contact_email": "advisory@thrumble-audit.com",
  "contact_phone": "+91 22 4890 2100",
  "contact_address": "Suite 604, Regent Financial Chambers, BKC, Mumbai, Maharashtra 400051",
  "business_hours": "Mon \u2013 Sat: 9:30 AM \u2013 6:30 PM IST",
  "map_embed_url": "",
  "privacy_policy_content": "## 1. Information We Collect\nWhen you submit an inquiry or engage thrumble.audit for accounting, tax, or audit services, we collect business and personal identification details including your name, email address, phone number, organization name, PAN, GSTIN, TAN, and statutory financial documents necessary to perform our engagement.\n\n## 2. How We Use Your Data\nWe process your information exclusively to:\n- Respond to audit, tax, and compliance consultation inquiries logged in our ERP admin panel.\n- Prepare and file GST returns, Income Tax Returns (ITR), TDS statements, and statutory audit reports.\n- Maintain statutory working papers and regulatory audit trails required by applicable Indian law and ICAI guidelines.\n\n## 3. Data Security & Document Vault Protection\nAll client documents, tax filings, and contact inquiries are stored inside access-controlled environments with role-based permissions, audit logs, and encrypted transport (HTTPS/TLS).\n\n## 4. Confidentiality & Retention\nWe never sell or rent client financial records. Statutory working papers and tax records are retained strictly in accordance with the Companies Act, Income Tax Act, and GST retention mandates.\n\n## 5. Your Rights & Contact\nTo request correction, export, or deletion of non-statutory inquiry data, contact our Data Compliance Officer at advisory@thrumble-audit.com.",
  "terms_of_service_content": "## 1. Scope of Platform & Advisory Services\nThis portal provides public information on our accounting practice, live statutory compliance schedules sourced from thrumble.audit ERP, and direct inquiry channels. Submitting a contact form does not establish a formal auditor-client engagement until an Engagement Letter is executed.\n\n## 2. Accuracy of Compliance Calendars\nWhile our ERP compliance calendar is maintained in alignment with CBIC, CBDT, and MCA notifications, statutory due dates may be extended or revised by government circulars. Always confirm final filing dates with your assigned CA partner.\n\n## 3. Client Portal & Credentials\nAuthorized clients granted portal access must safeguard login credentials and ensure timely submission of invoices, bank statements, and reconciliations prior to statutory cutoffs.\n\n## 4. Intellectual Property\nAll content, workflows, compliance trackers, and portal designs belong to thrumble.audit and its licensors and may not be redistributed without written consent.\n\n## 5. Governing Law\nThese Terms are governed by the laws of India, with exclusive jurisdiction vested in the courts of Mumbai, Maharashtra.",
  "footer_description": "Chartered Accountancy & Practice Management ERP delivering statutory audits, GST/ITR/TDS compliance, and corporate advisory.",
  "social_links_json": {
    "linkedin": "https://linkedin.com/company/audit-erp",
    "twitter": "https://x.com/audit_erp",
    "instagram": "https://instagram.com/audit.erp"
  },
  "primary_color": "#0B1F3A",
  "accent_color": "#059669"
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
      "title": "GSTR-1 Monthly Outward Supplies Filing",
      "compliance_type": "GST",
      "due_date": "2026-12-11",
      "status": "upcoming",
      "priority": "high",
      "description": "Monthly B2B and B2C invoice reporting for regular taxpayers."
    },
    {
      "id": 2,
      "title": "Advance Tax \u2014 3rd Installment (75%)",
      "compliance_type": "Income Tax",
      "due_date": "2026-12-15",
      "status": "upcoming",
      "priority": "high",
      "description": "Quarterly advance income tax deposit for corporate and non-corporate assessees."
    },
    {
      "id": 3,
      "title": "GSTR-3B Monthly Summary & Tax Payment",
      "compliance_type": "GST",
      "due_date": "2026-12-20",
      "status": "upcoming",
      "priority": "high",
      "description": "ITC reconciliation against GSTR-2B and net GST liability discharge."
    },
    {
      "id": 4,
      "title": "GSTR-9 & GSTR-9C Annual GST Reconciliation",
      "compliance_type": "GST Annual",
      "due_date": "2026-12-31",
      "status": "in_progress",
      "priority": "medium",
      "description": "Annual return and self-certified reconciliation statement for FY 2025-26."
    },
    {
      "id": 5,
      "title": "TDS Monthly Deposit Challan (ITNS 281)",
      "compliance_type": "TDS",
      "due_date": "2027-01-07",
      "status": "upcoming",
      "priority": "medium",
      "description": "Deposit of tax deducted at source for December deductions."
    },
    {
      "id": 6,
      "title": "Q3 TDS Quarterly Return (Form 24Q / 26Q)",
      "compliance_type": "TDS",
      "due_date": "2027-01-31",
      "status": "upcoming",
      "priority": "medium",
      "description": "Quarterly salary and non-salary TDS statement filing."
    }
  ],
  "compliance_rules": [
    {
      "id": 1,
      "name": "Monthly GST Reconciliation Rule",
      "compliance_type": "GST",
      "frequency": "Monthly",
      "due_day": 20,
      "description": "2B vs Purchase Register reconciliation before GSTR-3B offset."
    },
    {
      "id": 2,
      "name": "Statutory Audit Working Papers",
      "compliance_type": "Audit",
      "frequency": "Annual",
      "due_day": 30,
      "description": "CARO 2020 checklist, trial balance verification, and partner review."
    },
    {
      "id": 3,
      "name": "Quarterly TDS Compliance Rule",
      "compliance_type": "TDS",
      "frequency": "Quarterly",
      "due_day": 31,
      "description": "Challan mapping, PAN validation, and Form 16/16A issuance."
    }
  ],
  "gst_return_types": [
    {
      "id": 1,
      "code": "GSTR-1",
      "name": "Statement of Outward Supplies",
      "frequency": "Monthly",
      "default_due_day": 11,
      "description": "Invoice-level sales declaration."
    },
    {
      "id": 2,
      "code": "GSTR-3B",
      "name": "Monthly Tax Summary Return",
      "frequency": "Monthly",
      "default_due_day": 20,
      "description": "Summary return with ITC offset & payment."
    },
    {
      "id": 3,
      "code": "GSTR-9",
      "name": "Annual GST Return",
      "frequency": "Annual",
      "default_due_day": 31,
      "description": "Consolidated annual GST reconciliation."
    },
    {
      "id": 4,
      "code": "GSTR-9C",
      "name": "GST Reconciliation Statement",
      "frequency": "Annual",
      "default_due_day": 31,
      "description": "Audited turnover vs GST returns match."
    }
  ]
};
