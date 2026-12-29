/**
 * Centralized content module for Mhambrey & Co. (Est. 2018).
 *
 * Includes initial draft copy for Complainant, About Us, and Accused pages.
 * Edit any text here to update the site without touching component code.
 */

export type MatterCategory = "criminal" | "cyber" | "regulatory";

export interface PracticePillar {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  summary: string;
  detailedOverview: string;
  statuteRef: string;
  ctaLabel: string;
  accent?: boolean;
  focusAreas: Array<{
    label: string;
    statute: string;
    description: string;
  }>;
}

export interface MatterRecord {
  id: string;
  category: MatterCategory;
  docket: string;
  title: string;
  statute: string;
  jurisdiction: string;
  disposition: string;
  summary: string;
}

export interface PartnerProfile {
  id: string;
  image: string;
  imageAlt: string;
  roleEyebrow: string;
  name: string;
  shortBio: string;
  fullBio: string;
  admissions: string;
  courts: string;
  education: string;
  focusAreas: string[];
  email: string;
}

export interface OfficeLocation {
  id: string;
  city: string;
  addressLine1: string;
  addressLine2: string;
  phone: string;
  hours: string;
}

export interface ProtocolStep {
  index: string;
  title: string;
  description: string;
}

export interface CounselRosterEntry {
  id: string;
  name: string;
  role: string;
  practice: string;
  admission: string;
}

export interface KpiItem {
  id: string;
  index: string;
  eyebrow: string;
  value: string;
  valuePlaceholder: string;
  label: string;
  sublabel: string;
  linkLabel: string;
  href: string;
  accent?: boolean;
}

export interface AwardItem {
  id: string;
  index: string;
  year: string;
  body: string;
  recognition: string;
  practice: string;
}

export interface PressItem {
  id: string;
  date: string;
  tag: string;
  title: string;
  excerpt: string;
  href: string;
}

export interface TriptychPanel {
  id: "complainant" | "about" | "accused";
  label: string;
  href: string;
  transitionTitle: string;
  accent?: boolean;
}

export interface CaseBlogPost {
  id: string;
  tag: string;
  readTime: string;
  date: string;
  title: string;
  excerpt: string;
  takeaway: string;
  href: string;
}

export interface ServiceModule {
  id: string;
  tag: string;
  title: string;
  statute: string;
  summary: string;
  deliverables: string[];
}

export const siteContent = {
  brand: {
    name: "Mhambrey & Co.",
    legalName: "Mhambrey & Co.",
    established: "2018",
    metaDescription:
      "Mhambrey & Co. (Est. 2018) — Criminal Law, Cyber Crime & Fraud Litigation across Complainant Recovery and Accused Defense.",
  },

  /**
   * The three clickable vertical spaces of the pure homepage logo (no numbers).
   */
  triptychPanels: [
    {
      id: "complainant",
      label: "Complainant",
      href: "/complainant",
      transitionTitle: "Complainant",
      accent: false,
    },
    {
      id: "about",
      label: "Our Team",
      href: "/partners",
      transitionTitle: "Our Team",
      accent: true,
    },
    {
      id: "accused",
      label: "Accused",
      href: "/accused",
      transitionTitle: "Accused",
      accent: false,
    },
  ] satisfies TriptychPanel[],

  /**
   * LEFT PANEL — Complainant (Cyber Criminality, CPGRAMS, Infibeam Process, ROP)
   */
  complainantPage: {
    eyebrow: "Complainant Desk // Cyber Criminality",
    title: "Victim Advocacy & Cyber Fund Recovery.",
    lead: "Strategic representation for individuals, founders, and enterprises harmed by online financial fraud, payment-gateway diversion, phishing, and digital impersonation—moving swiftly from grievance escalation to court-ordered recovery.",
    metaTag: "CYBER FRAUD // RECOVERY",
    servicesHeading: "Core Complainant Remedies",
    servicesIntro:
      "Structured legal action across nodal portals, payment aggregators, cyber police stations, and Magistrate Courts.",
    services: [
      {
        id: "cpgrams",
        tag: "Grievance Escalation",
        title: "CPGRAMS Filing & Escalation",
        statute: "Public Grievance Redress",
        summary:
          "Drafting and prosecuting structured grievance dossiers on the Centralized Public Grievance Redress and Monitoring System (CPGRAMS) when banking ombudsmen, cyber cells, or nodal agencies stall on urgent cyber-fraud complaints.",
        deliverables: [
          "Evidence-indexed grievance drafting for ministerial escalation",
          "Chronological transaction & UTR trail documentation",
          "Follow-up representations against delayed FIR or lien action",
          "Appellate grievance submissions with supporting cyber filings",
        ],
      },
      {
        id: "infibeam",
        tag: "Payment Gateway Process",
        title: "Infibeam Process & Merchant Disputes",
        statute: "Payment Settlement Protocol",
        summary:
          "Targeted legal notices and compliance coordination under the Infibeam Avenues and payment-aggregator nodal workflow to trace routed funds, preserve merchant settlement records, and request immediate hold/chargeback intervention.",
        deliverables: [
          "Formal nodal officer representations & preservation notices",
          "Requesting merchant KYC, IP logs, and settlement trail disclosure",
          "Parallel cyber-cell requisition coordination for payment holds",
          "Structured chargeback and disputed-transaction recovery briefs",
        ],
      },
      {
        id: "rop",
        tag: "Judicial Recovery",
        title: "Return of Property (ROP)",
        statute: "BNSS § 497 / CrPC § 451–457",
        summary:
          "Preparing and arguing Return of Property applications before the jurisdictional Magistrate to secure court-directed release of traced fraud proceeds, frozen bank balances, seized electronic devices, and recovered assets.",
        deliverables: [
          "ROP petition drafting with audited bank & trail annexures",
          "Coordination with Investigating Officers on status reports",
          "Bond, indemnity, and court-condition compliance framing",
          "Appeals or revisions against adverse or delayed release orders",
        ],
      },
      {
        id: "cyber-criminality",
        tag: "General Cyber Criminality",
        title: "Cyber Crime Complaints & Prosecution",
        statute: "IT Act 2000 // BNS",
        summary:
          "End-to-end complainant representation in UPI scams, investment frauds, task frauds, business email compromise, identity theft, and digital-arrest extortion—from initial 1930/NCRP filing through FIR monitoring and Magistrate proceedings.",
        deliverables: [
          "NCRP (1930) & written cyber police complaint preparation",
          "Digital evidence preservation & BSA § 63 certification",
          "Applications for direction to register FIR / monitor probe",
          "Victim representation during bail opposition & trial stages",
        ],
      },
    ] satisfies ServiceModule[],
    protocolHeading: "Complainant Action Protocol",
    protocolIntro:
      "Time-critical steps designed to lock payment trails and convert complaints into enforceable recovery orders.",
    protocol: [
      {
        index: "01",
        title: "Preserve Digital Trail",
        description:
          "Compile UTRs, bank statements, screenshots, headers, call logs, and merchant IDs immediately before logs rotate or platforms purge data.",
      },
      {
        index: "02",
        title: "Portal & Gateway Action",
        description:
          "Submit coordinated NCRP records, CPGRAMS escalations, and Infibeam/payment-gateway nodal notices to halt secondary diversion.",
      },
      {
        index: "03",
        title: "Investigating Officer Follow-Up",
        description:
          "Track formal requisitions, bank lien placements, KYC preservation, and FIR registration before Cyber Police Stations and economic offences units.",
      },
      {
        index: "04",
        title: "ROP & Judicial Recovery",
        description:
          "Move the Magistrate Court for Return of Property orders and enforce verified release of recovered sums back to the complainant's account.",
      },
    ] satisfies ProtocolStep[],
  },

  /**
   * CENTER PANEL — About Us (Est. 2018)
   */
  aboutPage: {
    eyebrow: "About Mhambrey & Co.",
    title: "Established in 2018. Built for Criminal & Cyber Litigation.",
    lead: "Mhambrey & Co. is a focused litigation chambers founded in 2018 to address the widening convergence of traditional criminal law and complex digital crime. We represent both defrauded complainants seeking recovery and accused individuals seeking rigorous defense.",
    metaTag: "EST. 2018 // CHAMBERS",
    narrativeTitle: "Precision Between Courtroom & Code.",
    paragraphs: [
      "Founded in 2018, Mhambrey & Co. grew out of a straightforward observation: modern criminal disputes rarely exist solely on paper. Bank liens, payment-gateway settlement trails, encrypted messaging logs, and statutory cyber notices now sit at the center of everyday FIRs and trials.",
      "Our chambers operate across two symmetrical desks reflected in our emblem—the Complainant Desk for victims pursuing CPGRAMS escalations, Infibeam and gateway nodal procedures, and Return of Property orders; and the Accused Desk for urgent account defreezing, regular and anticipatory bail, discharge applications, and criminal defense.",
      "By practicing on both sides of the criminal and cyber docket, our counsel maintain realistic, unsentimental insight into how investigating agencies trace transactions, how banks impose holds, and how courts scrutinize digital evidence.",
    ],
    figures: [
      { value: "2018", label: "Year Established", note: "Independent Litigation Chambers" },
      { value: "02", label: "Core Desks", note: "Complainant & Accused" },
      { value: "08", label: "Years Active", note: "Focused Criminal & Cyber Practice" },
      { value: "04", label: "Key Forums", note: "Cyber Cell, Magistrate, Sessions, High Court" },
    ],
    pillarsHeading: "Operating Principles",
    pillars: [
      {
        index: "01",
        title: "Dual-Desk Perspective",
        description:
          "Fluency in both victim recovery workflows and defense strategy sharper than single-track advocacy.",
      },
      {
        index: "02",
        title: "Evidence First",
        description:
          "Every notice, bail plea, or ROP application is anchored in verifiable transaction trails and admissible electronic records.",
      },
      {
        index: "03",
        title: "Speed & Discretion",
        description:
          "Whether freezing diverted funds or protecting liberty prior to arrest, urgent filings move without procedural drift.",
      },
    ],
    timelineHeading: "Chambers Timeline",
    timeline: [
      {
        year: "2018",
        title: "Founding of Mhambrey & Co.",
        description:
          "Established as an independent criminal litigation practice focused on trial advocacy, bail, and white-collar inquiries.",
      },
      {
        year: "2020",
        title: "Cyber Crime & Fraud Desk",
        description:
          "Expanded dedicated representation for IT Act offences, online banking frauds, UPI scams, and digital evidence challenges.",
      },
      {
        year: "2023",
        title: "Payment Gateway & Recovery Practice",
        description:
          "Built structured SOPs for CPGRAMS escalations, Infibeam/nodal gateway notices, account defreeze motions, and Return of Property orders.",
      },
      {
        year: "2026",
        title: "Integrated BNS / BNSS Practice",
        description:
          "Full alignment across the Bharatiya Nyaya Sanhita, BNSS, and BSA frameworks for complainant recovery and criminal defense.",
      },
    ],
  },

  /**
   * RIGHT PANEL — Accused (Account Defreeze, Bail, ABA, Discharge, General Criminal Law)
   */
  accusedPage: {
    eyebrow: "Accused Desk // Criminal Defense",
    title: "Liberty Protection & Criminal Defense.",
    lead: "Decisive representation for individuals, professionals, and businesses facing cyber-cell notices, frozen bank accounts, FIRs, and criminal prosecution—focused on immediate relief, statutory safeguards, and principled courtroom defense.",
    metaTag: "DEFENSE // BAIL // DEFREEZE",
    servicesHeading: "Core Defense Remedies",
    servicesIntro:
      "Immediate intervention from pre-arrest protection and bank-account defreezing through discharge and trial defense.",
    services: [
      {
        id: "defreeze",
        tag: "Bank & Lien Relief",
        title: "Defreeze of Bank Account",
        statute: "BNSS § 106 / CrPC § 102",
        summary:
          "Representing account holders and legitimate merchants hit with sudden cyber-cell debit freezes or multi-layer liens. We engage investigating officers and move the Magistrate or High Court to lift unlawful holds or confine them strictly to disputed sums.",
        deliverables: [
          "Written representation to Cyber Cell / IO with bonafide proof",
          "Applications to lift full debit freezes into limited lien holds",
          "Magistrate & High Court writs for arbitrary or endless freezes",
          "Compliance documentation for bank nodal release execution",
        ],
      },
      {
        id: "bail",
        tag: "Custody Relief",
        title: "Regular & Interim Bail",
        statute: "BNSS § 480 / § 483",
        summary:
          "Urgent, record-driven bail advocacy before Magistrate Courts, Sessions Courts, and High Courts in cyber-fraud, cheating, criminal breach of trust, economic offences, and general criminal cases.",
        deliverables: [
          "First-production & default bail applications",
          "Contested Sessions and High Court bail briefing",
          "Challenge to mechanical remand or non-compliance with notice",
          "Bail condition modification and surety compliance support",
        ],
      },
      {
        id: "aba",
        tag: "Pre-Arrest Shield",
        title: "Anticipatory Bail (ABA)",
        statute: "BNSS § 482 / CrPC § 438",
        summary:
          "Proactive protection against arrest upon receipt of police notices, cyber-cell summons, or apprehension of implication in an FIR—preserving personal liberty while demonstrating structured cooperation with the inquiry.",
        deliverables: [
          "Urgent interim anticipatory bail petitions",
          "Structured replies to BNSS § 35(3) / CrPC § 41A notices",
          "Risk review of bank trail, digital, and documentary records",
          "Representation through final confirmation of protection",
        ],
      },
      {
        id: "discharge",
        tag: "Pre-Trial Termination",
        title: "Discharge Applications",
        statute: "BNSS § 250 / § 262",
        summary:
          "Rigorous scrutiny of chargesheets to terminate unsustainable prosecutions before trial—exposing missing ingredients of alleged offences, civil disputes dressed as crime, or uncertified electronic evidence.",
        deliverables: [
          "Line-by-line chargesheet and annexure audit",
          "Discharge petitions prior to framing of charge",
          "Challenges to defective BSA § 63 / IT Act digital records",
          "Revision & quashing coordination for groundless FIRs",
        ],
      },
    ] satisfies ServiceModule[],
    protocolHeading: "Defense Strategy Protocol",
    protocolIntro:
      "Immediate steps engineered to stabilize risk, protect liberty, and contest weak allegations early.",
    protocol: [
      {
        index: "01",
        title: "Notice & Freeze Audit",
        description:
          "Verify the originating FIR, cyber acknowledgement number, lien layer, and exact disputed amount before making written statements.",
      },
      {
        index: "02",
        title: "Protect Liberty First",
        description:
          "Move swiftly for Anticipatory Bail (ABA) or regular bail where arrest risk exists, paired with disciplined compliance replies.",
      },
      {
        index: "03",
        title: "Restore Operations",
        description:
          "Pursue IO representations or judicial defreeze orders so personal savings and genuine business accounts regain functionality.",
      },
      {
        index: "04",
        title: "Discharge & Trial Defense",
        description:
          "Press for pre-trial discharge on record defects or conduct focused cross-examination and legal defense through verdict.",
      },
    ] satisfies ProtocolStep[],
  },

  hero: {
    locationTag: "India",
    disciplineTag: "Criminal Law & Cyber Litigation",
    headline: "Dual-Desk Counsel for Cyber Fraud & Criminal Defense.",
    lead: "Mhambrey & Co. (Est. 2018) represents complainants seeking recovery and accused individuals defending liberty across cyber cells, Magistrate Courts, Sessions Courts, and High Courts.",
    imageSrc: "/images/image_1.png",
    imageAlt: "Monochrome architectural courthouse placeholder",
    imageCaption: "Mhambrey & Co. — Est. 2018",
    establishedTag: "EST. 2018",
  },

  kpis: [
    {
      id: "kpi-complainant",
      index: "01",
      eyebrow: "Complainant",
      value: "04",
      valuePlaceholder: "KPI",
      label: "Recovery Remedies",
      sublabel: "CPGRAMS • Infibeam • ROP • FIR",
      linkLabel: "Open Complainant",
      href: "/complainant",
      accent: false,
    },
    {
      id: "kpi-accused",
      index: "02",
      eyebrow: "Accused",
      value: "04",
      valuePlaceholder: "KPI",
      label: "Defense Remedies",
      sublabel: "Defreeze • Bail • ABA • Discharge",
      linkLabel: "Open Accused",
      href: "/accused",
      accent: false,
    },
    {
      id: "kpi-team",
      index: "03",
      eyebrow: "Our Team",
      value: "03",
      valuePlaceholder: "KPI",
      label: "Trial & Cyber Counsel",
      sublabel: "Partner-Led Representation",
      linkLabel: "Meet Our Team",
      href: "/partners",
      accent: false,
    },
    {
      id: "kpi-about",
      index: "04",
      eyebrow: "About Us",
      value: "2018",
      valuePlaceholder: "KPI",
      label: "Chambers Established",
      sublabel: "Criminal Law & Cyber Litigation",
      linkLabel: "About Chambers",
      href: "/about",
      accent: true,
    },
  ] satisfies KpiItem[],

  practiceSection: {
    eyebrow: "Areas of Practice",
    heading: "Two Desks. One Trial Standard.",
    intro:
      "Representation spanning both complainant cyber-fraud recovery and accused criminal defense.",
  },

  practicePillars: [
    {
      id: "criminal-defense",
      index: "01",
      eyebrow: "01 // Accused & Criminal Defense",
      title: "Criminal Law & Liberty Defense",
      summary:
        "Focused defense across bank-account defreeze applications, regular and interim bail, anticipatory bail (ABA), discharge petitions, and contested criminal trials.",
      detailedOverview:
        "From initial police summons and sudden bank freezes to chargesheet discharge arguments, our criminal defense practice safeguards procedural rights and personal liberty across Magistrate, Sessions, and High Courts.",
      statuteRef: "BNS // BNSS // IT ACT",
      ctaLabel: "Review Criminal Docket",
      accent: false,
      focusAreas: [
        {
          label: "Defreeze of Account",
          statute: "BNSS § 106",
          description:
            "Lifting arbitrary bank debit freezes and narrowing multi-layer cyber liens to disputed sums.",
        },
        {
          label: "Regular & Interim Bail",
          statute: "BNSS § 480 / § 483",
          description:
            "Urgent custody-relief advocacy before Magistrate, Sessions, and High Courts.",
        },
        {
          label: "Anticipatory Bail (ABA)",
          statute: "BNSS § 482",
          description:
            "Pre-arrest protection and structured replies to investigating-agency notices.",
        },
        {
          label: "Discharge Applications",
          statute: "BNSS § 250 / § 262",
          description:
            "Pre-trial termination of unsustainable chargesheets and defective electronic claims.",
        },
      ],
    },
    {
      id: "cyber-fraud",
      index: "02",
      eyebrow: "02 // Complainant & Cyber Criminality",
      title: "Cyber Crime & Fraud Recovery",
      summary:
        "Structured action for victims of online financial fraud via CPGRAMS escalations, Infibeam and payment-gateway nodal processes, cyber FIRs, and Return of Property orders.",
      detailedOverview:
        "When funds are diverted online, recovery depends on synchronized administrative, gateway, and judicial filings. We convert raw transaction logs into actionable notices and Magistrate recovery orders.",
      statuteRef: "IT ACT // BNSS § 497",
      ctaLabel: "Review Cyber Docket",
      accent: true,
      focusAreas: [
        {
          label: "CPGRAMS Escalation",
          statute: "Grievance Portal",
          description:
            "Formal ministerial escalations for stalled banking, nodal, or police cyber complaints.",
        },
        {
          label: "Infibeam Process",
          statute: "Gateway Nodal",
          description:
            "Preservation notices, KYC/log requests, and coordinated holds with payment aggregators.",
        },
        {
          label: "Return of Property (ROP)",
          statute: "BNSS § 497",
          description:
            "Judicial release petitions recovering frozen fraud proceeds and seized digital property.",
        },
        {
          label: "Cyber FIR & Evidence",
          statute: "BSA § 63",
          description:
            "NCRP filing, FIR tracking, and admissible electronic evidence certification.",
        },
      ],
    },
  ] satisfies PracticePillar[],

  responseProtocol: {
    eyebrow: "Engagement Standard",
    heading: "Response Protocol",
    intro: "Disciplined four-stage workflow from first intake to court resolution.",
    steps: [
      {
        index: "01",
        title: "Conflict & Record Check",
        description:
          "Confirm absence of conflicts and review notices, FIRs, bank statements, or transaction trails.",
      },
      {
        index: "02",
        title: "Urgent Stabilization",
        description:
          "Execute immediate protective step—pre-arrest relief, freeze response, or gateway preservation notice.",
      },
      {
        index: "03",
        title: "Structured Filings",
        description:
          "File evidence-indexed CPGRAMS escalations, ROP petitions, defreeze motions, or bail applications.",
      },
      {
        index: "04",
        title: "Hearing & Closure",
        description:
          "Appear before Cyber Cells, Magistrate Courts, Sessions Courts, and High Courts through final order.",
      },
    ] satisfies ProtocolStep[],
  },

  mattersSection: {
    eyebrow: "Representative Record",
    heading: "Selected Matters",
    intro: "Illustrative docket categories handled by the chambers (replace with actual case records).",
    note: "Illustrative placeholder entries shown for layout preview. Update with verified firm records before publishing.",
  },

  matters: [
    {
      id: "matter-01",
      category: "cyber",
      docket: "SAMPLE-CY-01",
      title: "Online Payment Diversion — Infibeam Nodal Hold & ROP Recovery",
      statute: "IT Act § 66D // BNSS § 497",
      jurisdiction: "Magistrate Court",
      disposition: "Placeholder — Replace Record",
      summary:
        "Coordinated nodal preservation notice, NCRP complaint, and Return of Property application for traced merchant settlement funds.",
    },
    {
      id: "matter-02",
      category: "criminal",
      docket: "SAMPLE-CR-02",
      title: "Multi-Layer Bank Lien — Commercial Account Defreeze Petition",
      statute: "BNSS § 106 / CrPC § 102",
      jurisdiction: "High Court / Magistrate",
      disposition: "Placeholder — Replace Record",
      summary:
        "Application challenging blanket debit freeze on business operating account and seeking confinement strictly to disputed transaction value.",
    },
    {
      id: "matter-03",
      category: "cyber",
      docket: "SAMPLE-CY-03",
      title: "Stalled Cyber Grievance — CPGRAMS Escalation & Trail Tracking",
      statute: "CPGRAMS // IT Act 2000",
      jurisdiction: "Nodal / Cyber Cell",
      disposition: "Placeholder — Replace Record",
      summary:
        "Escalated grievance dossier documenting delayed banking freeze execution and seeking formal investigation status.",
    },
    {
      id: "matter-04",
      category: "criminal",
      docket: "SAMPLE-CR-04",
      title: "Pre-Arrest Protection — Anticipatory Bail (ABA) Application",
      statute: "BNSS § 482 / CrPC § 438",
      jurisdiction: "Sessions Court",
      disposition: "Placeholder — Replace Record",
      summary:
        "Representation following cyber-cell notice with structured documentary explanation and interim protection prayer.",
    },
    {
      id: "matter-05",
      category: "criminal",
      docket: "SAMPLE-CR-05",
      title: "Unsustainable Chargesheet — Pre-Trial Discharge Application",
      statute: "BNSS § 250 / BSA § 63",
      jurisdiction: "Trial Court",
      disposition: "Placeholder — Replace Record",
      summary:
        "Drafting discharge grounds challenging absence of prima facie role and lack of certified electronic evidence.",
    },
    {
      id: "matter-06",
      category: "regulatory",
      docket: "SAMPLE-RG-06",
      title: "Cross-Agency Inquiry — Notice Reply & Compliance Filing",
      statute: "BNSS § 35(3) // IT Rules",
      jurisdiction: "Economic Offences",
      disposition: "Placeholder — Replace Record",
      summary:
        "Structured documentary reply and privilege-protected preservation briefing for corporate personnel.",
    },
  ] satisfies MatterRecord[],

  partnersSection: {
    eyebrow: "Leadership",
    heading: "Trial Partners",
    intro: "Placeholder partner profiles ready to be updated with your actual chambers roster.",
  },

  partners: [
    {
      id: "partner-01",
      image: "/images/image_2.png",
      imageAlt: "Monochrome portrait placeholder — Founding Partner",
      roleEyebrow: "Managing Partner // Criminal Trials",
      name: "Founding Partner",
      shortBio:
        "Leads trial advocacy, regular and anticipatory bail strategy, and discharge arguments in complex criminal prosecutions. [Replace with actual partner name and bio.]",
      fullBio:
        "Placeholder profile for the founding partner of Mhambrey & Co. (Est. 2018). Focuses on criminal defense, bail jurisprudence, discharge proceedings, and appellate representation before Trial Courts, Sessions Courts, and High Courts.",
      admissions: "[Bar Council / Year]",
      courts: "Magistrate, Sessions & High Court",
      education: "[LL.B. / Institution]",
      focusAreas: ["Bail & ABA", "Discharge", "Criminal Trials"],
      email: "",
    },
    {
      id: "partner-02",
      image: "/images/image_3.png",
      imageAlt: "Monochrome portrait placeholder — Cyber Partner",
      roleEyebrow: "Partner // Cyber Criminality",
      name: "Cyber Litigation Partner",
      shortBio:
        "Handles CPGRAMS escalations, Infibeam and payment-gateway nodal notices, account defreeze motions, and Return of Property orders. [Replace with actual name.]",
      fullBio:
        "Placeholder profile for the cyber litigation lead at Mhambrey & Co. Coordinates digital transaction tracing, nodal gateway preservation workflows, cyber-cell representations, and court-ordered fund recovery.",
      admissions: "[Bar Council / Year]",
      courts: "Cyber Cells, Magistrate & High Court",
      education: "[LL.B. / Cyber Law Cert]",
      focusAreas: ["CPGRAMS", "Infibeam Process", "Account Defreeze"],
      email: "",
    },
    {
      id: "partner-03",
      image: "/images/image_4.png",
      imageAlt: "Monochrome portrait placeholder — Appellate Partner",
      roleEyebrow: "Partner // Recovery & Appeals",
      name: "Appellate & ROP Partner",
      shortBio:
        "Directs Return of Property petitions, electronic evidence certification, revision filings, and complainant advisory. [Replace with actual name.]",
      fullBio:
        "Placeholder profile for the recovery and appellate partner at Mhambrey & Co. Advises complainants and corporations on digital evidence admissibility, judicial release petitions, and appellate criminal remedies.",
      admissions: "[Bar Council / Year]",
      courts: "Sessions & High Court",
      education: "[LL.M. / Institution]",
      focusAreas: ["Return of Property", "BSA § 63 Evidence", "Appeals"],
      email: "",
    },
  ] satisfies PartnerProfile[],

  counselRoster: {
    eyebrow: "Extended Chambers",
    heading: "Of Counsel & Associates",
    entries: [
      { id: "counsel-01", name: "", role: "", practice: "", admission: "" },
      { id: "counsel-02", name: "", role: "", practice: "", admission: "" },
      { id: "counsel-03", name: "", role: "", practice: "", admission: "" },
    ] satisfies CounselRosterEntry[],
  },

  intake: {
    eyebrow: "Privileged Intake",
    heading: "Request Consultation.",
    notice:
      "Do not transmit sensitive case files or account credentials prior to conflict clearance. Contact details can be updated anytime in src/data/site-content.ts.",
    directLineLabel: "Direct Partner Line",
    phone: "",
    email: "",
    responseNote: "",
  },

  offices: [
    {
      id: "office-01",
      city: "",
      addressLine1: "",
      addressLine2: "",
      phone: "",
      hours: "",
    },
    {
      id: "office-02",
      city: "",
      addressLine1: "",
      addressLine2: "",
      phone: "",
      hours: "",
    },
  ] satisfies OfficeLocation[],

  footer: {
    disclaimerLabel: "Disclaimer",
    disclaimerText:
      "Informational content only. Edit draft content in src/data/site-content.ts.",
    copyrightYear: "2026",
  },

  awardsSection: {
    eyebrow: "Recognitions",
    heading: "Directories & Honors",
    intro: "",
  },

  awards: [
    { id: "award-01", index: "01", year: "", body: "", recognition: "", practice: "" },
    { id: "award-02", index: "02", year: "", body: "", recognition: "", practice: "" },
    { id: "award-03", index: "03", year: "", body: "", recognition: "", practice: "" },
    { id: "award-04", index: "04", year: "", body: "", recognition: "", practice: "" },
  ] satisfies AwardItem[],

  caseBlogsSection: {
    eyebrow: "Case Blogs & Notes",
    heading: "Recent Case Analysis",
    intro:
      "Illustrative AI-generated case notes covering cyber recovery, bank freezes, and criminal defense. Edit anytime in src/data/site-content.ts.",
  },

  caseBlogs: [
    {
      id: "blog-infibeam-rop",
      tag: "Cyber Recovery",
      readTime: "4 min read",
      date: "Sample Note",
      title: "Tracing Diverted Payments via Infibeam Nodal Notices & ROP",
      excerpt:
        "When online funds pass through a payment aggregator, rapid nodal preservation notices paired with a Magistrate Return of Property (BNSS § 497) petition help lock settlement trails before secondary withdrawals.",
      takeaway: "Key step: preserve UTR, timestamp & merchant ID before escalating.",
      href: "/complainant#rop",
    },
    {
      id: "blog-account-defreeze",
      tag: "Account Defreeze",
      readTime: "3 min read",
      date: "Sample Note",
      title: "Narrowing Blanket Bank Freezes to a Disputed Lien Amount",
      excerpt:
        "Legitimate businesses and salaried individuals caught in multi-layer cyber-cell freezes can contest full debit blocks under BNSS § 106 / CrPC § 102, requesting proportionality so only the alleged trail remains held.",
      takeaway: "Key step: obtain cyber acknowledgement no. & exact lien figure first.",
      href: "/accused#defreeze",
    },
    {
      id: "blog-aba-discharge",
      tag: "Bail & Discharge",
      readTime: "4 min read",
      date: "Sample Note",
      title: "Pre-Arrest Protection (ABA) & Challenging Uncertified Logs",
      excerpt:
        "In economic and cyber FIRs, timely Anticipatory Bail safeguards liberty upon police notice, while scrutiny of BSA § 63 certification and role specificity often forms the backbone of pre-trial discharge.",
      takeaway: "Key step: audit notice terms & electronic record certificates early.",
      href: "/accused#aba",
    },
  ] satisfies CaseBlogPost[],

  pressSection: {
    eyebrow: "Press Center",
    heading: "Briefings & Legal Updates",
    intro: "",
  },

  press: [
    {
      id: "press-01",
      date: "",
      tag: "Complainant",
      title: "CPGRAMS & Payment Gateway Recovery Basics",
      excerpt: "Placeholder advisory overview on escalating stalled cyber complaints and preserving settlement logs.",
      href: "/complainant",
    },
    {
      id: "press-02",
      date: "",
      tag: "Accused",
      title: "Responding to Sudden Cyber-Cell Bank Freezes",
      excerpt: "Placeholder advisory overview on lien scope, IO representations, and judicial defreeze applications.",
      href: "/accused",
    },
    {
      id: "press-03",
      date: "",
      tag: "Chambers",
      title: "Mhambrey & Co. — Established 2018",
      excerpt: "Placeholder note introducing the firm's dual-desk structure across cyber criminality and criminal defense.",
      href: "/about",
    },
  ] satisfies PressItem[],
};
