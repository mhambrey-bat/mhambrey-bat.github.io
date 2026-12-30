/**
 * Centralized content module for Mhambrey & Co. (Est. 2018).
 *
 * Populated directly from the firm's official About Us, Scope of Work,
 * and Cyber Fraud Recovery / Account De-Freezing proposal documents.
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

export interface ActionPhase {
  roman: string;
  title: string;
  points: Array<{
    label: string;
    text: string;
  }>;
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
    legalName: "Mhambrey And Co.",
    subtitle: "Advocates & Legal Consultants",
    established: "2018",
    principal: "Adv. Ateet Mhambrey",
    metaDescription:
      "Mhambrey & Co. (Est. 2018) — Advocates & Legal Consultants led by Adv. Ateet Mhambrey. Cyber Law, Cyber Security, GRC, Cyber Fraud Recovery, and Account De-Freezing across India.",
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
   * LEFT PANEL — Complainant (Proposal for Legal Representation in Cyber Fraud Recovery Matters)
   */
  complainantPage: {
    eyebrow: "Complainant Desk // Cyber Fraud Recovery",
    title: "Proposal for Legal Representation in Cyber Fraud Recovery Matters.",
    lead: "Comprehensive representation to ensure all requisite statutory procedures and judicial processes are executed expeditiously—combining court-ordered recovery under Section 503 BNSS, 2023 with rigorous follow-ups across police stations, bank nodal officers, grievance portals, and the NCRP Money Restoration Module.",
    metaTag: "BNSS § 503 // NCRP // CPGRAMS",
    servicesHeading: "Core Recovery & Compliance Pillars",
    servicesIntro:
      "End-to-end execution backed by a dedicated back-end team and a specialised liaisoning department with a footprint across India.",
    services: [
      {
        id: "rop",
        tag: "Pre Court Order",
        title: "Return of Property (ROP)",
        statute: "Section 503 & 106, BNSS 2023",
        summary:
          "Drafting and filing applications for Return of Property under Section 503 of the Bharatiya Nagarik Suraksha Sanhita, 2023 (BNSS) for reversal of amounts liened and secured by the police, along with all hearing compliances.",
        deliverables: [
          "Drafting & filing ROP application under Section 503 BNSS, 2023",
          "Securing report under Section 106 BNSS, 2023 (Say of the I.O.)",
          "Obtaining subsequent NOC of the APP without undue delay",
          "Court appearance for an expeditious favourable order",
        ],
      },
      {
        id: "post-order-nodal",
        tag: "Post Court Order",
        title: "Police & Bank Nodal Execution",
        statute: "Nodal Officer Protocol",
        summary:
          "Rapid post-order execution ensuring the Hon'ble Court's Order is communicated to concerned banks through their Nodal Officers via police-station visits, formal emails, and legal notices.",
        deliverables: [
          "Visiting the Police Station to communicate Court Orders promptly",
          "Simultaneous emails & legal notices to bank Nodal Officers",
          "Expediting compliance and lien reversal instructions",
          "Immediate team dispatch to banks / branches if delays persist",
        ],
      },
      {
        id: "cpgrams",
        tag: "Grievance Redressal",
        title: "CPGRAMS & RBI Ombudsman",
        statute: "Grievance Redressal Forums",
        summary:
          "Raising formal queries and escalations over Grievance Redressal Mechanism forums—including CPGRAMS and the RBI Ombudsman portal—against banks and branches delaying compliance with Court Orders.",
        deliverables: [
          "CPGRAMS portal filings against non-compliant authorities",
          "RBI Ombudsman escalations for delayed bank execution",
          "Structured records of notices, orders, and branch follow-ups",
          "Continuous escalation tracking until compliance closure",
        ],
      },
      {
        id: "sop-compliance",
        tag: "Compliance & Follow-ups",
        title: "NCRP Restoration & MHA / I4C SOP",
        statute: "NCRP (CFCFRMS) SOP",
        summary:
          "Ensuring rescindment of liens and reversal of amounts into source accounts through the NCRP Money Restoration Module, while putting investigating machinery and banks to strict proof of adherence to the MHA & I4C SOP.",
        deliverables: [
          "Rescindment of liens & reversal via NCRP Money Restoration Module",
          "Pan-India back-end team & specialised liaisoning department",
          "Educating IOs & banks on MHA / I4C (NCRP-CFCFRMS) SOP",
          "Enforcing strict adherence for custody, restoration & redressal",
        ],
      },
    ] satisfies ServiceModule[],
    planHeading: "Plan of Action",
    planIntro:
      "Structured three-phase execution for cyber fraud recovery matters—from Pre Court Order filings through post-order NCRP compliance.",
    phases: [
      {
        roman: "I.",
        title: "Pre Court Order",
        points: [
          {
            label: "a.",
            text: "Drafting and filing an application for Return of Property under Section 503 of the Bharatiya Nagarik Suraksha Sanhita, 2023 (BNSS) for ensuing reversal of the amounts liened and secured by the police till date.",
          },
          {
            label: "b.",
            text: "In pursuance of the aforestated, ensuring that the necessary compliances incidental to the hearing, including the report under Section 106 of the BNSS, 2023 (Say of the I.O.), are filed and the subsequent NOC of the APP is obtained without undue delay.",
          },
          {
            label: "c.",
            text: "Appearing before the Hon'ble Court and ensuring that a favourable order is passed expeditiously.",
          },
        ],
      },
      {
        roman: "II.",
        title: "Post Court Order",
        points: [
          {
            label: "a.",
            text: "Visiting the Police Station and ensuring that the Court Order is communicated to the concerned banks through their Nodal Officers at the earliest.",
          },
          {
            label: "b.",
            text: "Simultaneously preferring emails / legal notices to the concerned Nodal Officers of the banks in order to further expedite compliance with the order passed.",
          },
          {
            label: "c.",
            text: "Raising queries over Grievance Redressal Mechanism forums, including but not limited to CPGRAMS and the RBI Ombudsman portal, against banks and/or their branches should there be a delay in complying with the Court Order.",
          },
        ],
      },
      {
        roman: "III.",
        title: "Compliance and Follow-ups",
        points: [
          {
            label: "a.",
            text: "Our firm comprises a dedicated back-end team and a specialised liaisoning department with a footprint all over the country, which ensures that the amounts fraudulently procured are recovered and justice is met.",
          },
          {
            label: "b.",
            text: "A team shall be immediately delegated and dispatched to the banks / branches should there be a delay in executing the Court Order.",
          },
          {
            label: "c.",
            text: "Ensuring rescindment of liens and facilitating reversal of the amounts into the source account through the NCRP portals, including the Money Restoration Module made specifically available for banks and the investigation machinery.",
          },
          {
            label: "d.",
            text: "Assisting and educating the investigation machinery and the banks on the provisions made available by statutory bodies with respect to mitigating cyber frauds, including but not limited to the Standard Operating Procedure authored by the Ministry of Home Affairs and the Indian Cyber Crime Coordination Centre (NCRP)-(CFCFRMS) for Custody, Restoration of Money and Grievance Redressal, and putting them to strict proof of adherence thereto.",
          },
        ],
      },
    ] satisfies ActionPhase[],
    feesNote:
      "A comprehensive schedule of fees against the above scope of work shall be communicated separately.",
  },

  /**
   * CENTER PANEL — About Us (Established 2018 under Adv. Ateet Mhambrey)
   */
  aboutPage: {
    eyebrow: "About Us // Mhambrey And Co.",
    title: "Established in 2018 Under Adv. Ateet Mhambrey.",
    lead: "Mhambrey And Co. has evolved into a distinguished leader in the field of Cyber Law within India—spanning over ten years of expertise in Cyber Law and Cyber Security, and synonymous with GRC in cyber-criminal jurisprudence.",
    metaTag: "EST. 2018 // MUMBAI",
    narrativeTitle: "Cyber Law, Cyber Security & Litigation.",
    paragraphs: [
      "Established in 2018 under the aegis and able leadership of Adv. Ateet Mhambrey, Mhambrey And Co. has evolved into a distinguished leader in the field of Cyber Law within India. Spanning over ten years of expertise in the field of Cyber Law and Cyber Security, the firm has grown synonymous with GRC in the ever-evolving sphere of Cyber-criminal jurisprudence. Today, the firm handles a wide array of matters pertaining to cyber frauds and is renowned for an unwavering commitment to integrity, excellence and unparalleled expertise, making it one of the more enduring and growing Cyber Law firms.",
      "Adv. Ateet Mhambrey is the Proprietor of Mhambrey And Co., with over ten years of experience in cyber law. He enjoys the distinction of being an exceptional litigator and a lecturer for the Mumbai Police, with extensive experience in cyber law and cyber security. The firm boasts a diverse clientele comprising prominent fin-tech giants, including several payment gateways, who rely on his expertise for due diligence and grievance redressal.",
      "For every client, Adv. Ateet Mhambrey personally curates a comprehensive and bespoke scope of work tailored to address the specific exigencies and requirements put forth—structured not merely to remedy immediate grievances, but also to proactively anticipate, mitigate, and safeguard against potential legal and operational vulnerabilities in the future.",
    ],
    figures: [
      { value: "2018", label: "Established", note: "Mhambrey And Co., Mumbai" },
      { value: "10+", label: "Years Expertise", note: "Cyber Law & Cyber Security" },
      { value: "02", label: "Core Desks", note: "Complainant & Accused" },
      { value: "Pan-India", label: "Liaison Footprint", note: "Back-End & Field Teams" },
    ],
    pillarsHeading: "Scope of Work Philosophy",
    pillars: [
      {
        index: "I.",
        title: "Bespoke Curation",
        description:
          "Every mandate is personally curated by Adv. Ateet Mhambrey to address the specific legal exigencies and operational needs of each client.",
      },
      {
        index: "II.",
        title: "Statutory Rigour",
        description:
          "All statutory procedures and judicial processes are executed alongside continuous follow-ups with law enforcement agencies and banking institutions.",
      },
      {
        index: "III.",
        title: "Proactive Safeguards",
        description:
          "Representation extends beyond immediate disputes to anticipate, mitigate, and insulate clients against prospective legal and fraud vulnerabilities.",
      },
    ],
    timelineHeading: "Institutional Profile",
    timeline: [
      {
        year: "2018",
        title: "Founding Under Adv. Ateet Mhambrey",
        description:
          "Mhambrey And Co. established as a dedicated Cyber Law and legal consultancy practice in Santacruz West, Mumbai.",
      },
      {
        year: "10+ Yrs",
        title: "Cyber Law, Security & GRC",
        description:
          "Over ten years of specialised expertise across cyber-criminal jurisprudence, cyber fraud matters, and regulatory GRC.",
      },
      {
        year: "Police",
        title: "Lecturer for Mumbai Police",
        description:
          "Distinction of lecturing for the Mumbai Police on cyber law, digital offences, and statutory cyber-fraud procedure.",
      },
      {
        year: "Fin-Tech",
        title: "Payment Gateways & Enterprise Advisory",
        description:
          "Trusted by prominent fin-tech enterprises and payment gateways for due diligence, nodal compliance, and grievance redressal.",
      },
    ],
  },

  /**
   * RIGHT PANEL — Accused (Account De-Freezing, Lien Removal, BNSS § 106 & Closure)
   */
  accusedPage: {
    eyebrow: "Accused Desk // Account De-Freezing & Criminal Defense",
    title: "Planning & Recon, Tactical Execution & Closure.",
    lead: "Each matter taken up by our firm is akin to a battlefield engagement—calling for meticulous planning and recon, precise tactical execution, and rigorous consolidation to remove arbitrary liens, de-freeze bank accounts, protect bona fide entities, and achieve full closure.",
    metaTag: "BNSS § 106 // LIEN REMOVAL // CLOSURE",
    servicesHeading: "Core Defense & De-Freezing Remedies",
    servicesIntro:
      "Bespoke representation spanning bank-account de-freezing, IO & Dy SP/ACP coordination, grievance escalations, and Court-sealed closure.",
    services: [
      {
        id: "defreeze",
        tag: "Section 106, BNSS 2023",
        title: "De-Freezing & Removal of Lien",
        statute: "BNSS § 106 / MHA–I4C SOP",
        summary:
          "Securing removal of arbitrary liens and debit freezes over bank accounts through police-station visits, bank nodal notices, bona fide evidentiary submissions, and—where necessary—judicial orders under Section 106 of the Bharatiya Nagarik Suraksha Sanhita, 2023.",
        deliverables: [
          "Detailed worksheet of disputed amounts, police stations & IOs",
          "Comprehensive responses evidencing bona fides to PS / Banks",
          "Legal notices & branch visits to raise nodal de-freeze queries",
          "Court orders under Section 106 BNSS, 2023 for risk insulation",
        ],
      },
      {
        id: "liaison-dgo",
        tag: "Authority Liaison",
        title: "IO & Dy SP / ACP Coordination",
        statute: "District Grievance Officer",
        summary:
          "Simultaneous liaison with Investigating Officers and coordination with the District Grievance Officer (rank of Dy SP or ACP) to set statutory de-freezing and lien-removal procedures in motion speedily.",
        deliverables: [
          "Coordinating with District Grievance Officer (Dy SP / ACP)",
          "Structured liaison between Grievance Officer & concerned IO",
          "Educating agencies on MHA & I4C (NCRP-CFCFRMS) SOP",
          "Exculpating clients from unwarranted reparations or restitution",
        ],
      },
      {
        id: "grievance-defreeze",
        tag: "Escalation Forums",
        title: "CPGRAMS & RBI Ombudsman",
        statute: "Grievance Redressal Mechanism",
        summary:
          "Raising formal queries and complaints on CPGRAMS and the RBI Ombudsman portal against banks and branches when there is delay in removing liens or executing de-freezing instructions.",
        deliverables: [
          "CPGRAMS grievance filings for stalled lien removals",
          "RBI Ombudsman complaints against delayed bank action",
          "Strict proof of adherence to MHA / I4C SOP guidelines",
          "Documented escalation trail for subsequent judicial relief",
        ],
      },
      {
        id: "closure-noc",
        tag: "Consolidation & Closure",
        title: "Exoneration, APP NOC & IO Closure",
        statute: "BNSS Hearing Compliance",
        summary:
          "Executing complete closure paperwork to insulate your operations against recurring holds—obtaining the Say of the Investigating Officer, the NOC of the Assistant Public Prosecutor (APP), and final IO NOC.",
        deliverables: [
          "Complete exoneration, compliance & risk-insulation paperwork",
          "Filing Say of the Investigating Officer during court hearing",
          "Obtaining subsequent NOC of the APP without undue delay",
          "Procuring final IO NOC to resume day-to-day business",
        ],
      },
    ] satisfies ServiceModule[],
    planHeading: "Scope of Work & Plan of Action",
    planIntro:
      "Three-stage engagement model engineered to lift arbitrary freezes, insulate risk, and close the matter under the seal of the Court.",
    phases: [
      {
        roman: "I.",
        title: "Planning and Recon",
        points: [
          {
            label: "a.",
            text: "Our firm comprises a dedicated back-end team and a specialised liaisoning department having footprints all over the country that ensures that amounts fraudulently liened / frozen over bank accounts are recovered and justice is met.",
          },
          {
            label: "b.",
            text: "A team shall be immediately delegated to conduct a thorough rendition of data including but not limited to a detailed worksheet comprising the disputed amounts and the police stations / officers concerned in order to promptly identify and chalk out the required Plan of Action (POA).",
          },
          {
            label: "c.",
            text: "Our back-end team further assists and educates the investigation machinery and banks on the provisions made available by statutory bodies with respect to mitigating cyber frauds and ensuring that bona fide entities are not harassed, as per the Standard Operating Procedure authored by the Ministry of Home Affairs and Indian Cyber Crime Coordination Centre (NCRP)-(CFCFRMS) for Custody, Restoration of Money and Grievance Redressal, putting them to strict proof towards adherence thereof.",
          },
        ],
      },
      {
        roman: "II.",
        title: "Tactical Execution",
        points: [
          {
            label: "a.",
            text: "Visiting the concerned Police Station/s / Banks that have arbitrarily imposed lien and/or debit frozen bank accounts with an overarching and comprehensive response pertaining to the contentious transaction evidencing bona fides.",
          },
          {
            label: "b.",
            text: "Simultaneously undertaking to liaise with the concerned Investigation Officer by leveraging our firm's infrastructure and institutional resources for the purpose of exculpating clients from any unwarranted reparations and/or financial restitution.",
          },
          {
            label: "c.",
            text: "Contemporaneously preferring emails / legal notices to the concerned nodal officers of banks alongside visiting the concerned branches in order to ensure that queries for removal of lien / de-freezing are raised by the Bank's end upon the concerned police officer as per the statutory procedures stipulated in the MHA & I4C SOP.",
          },
          {
            label: "d.",
            text: "Coordinating with the District Grievance Officer of the rank of Deputy Superintendent of Police (Dy SP) or Assistant Commissioner of Police (ACP), and undertaking liaison between the former and the concerned Investigation Officer so statutory procedures required for removal of lien / de-freezing are set forth speedily.",
          },
          {
            label: "e.",
            text: "Raising queries over Grievance Redressal Mechanism forums including but not limited to CPGRAMS and the RBI Ombudsman portal against banks and/or their branches should there be a delay in removal of lien / de-freezing of accounts.",
          },
        ],
      },
      {
        roman: "III.",
        title: "Consolidation and Closure",
        points: [
          {
            label: "a.",
            text: "Once the activities mentioned supra are executed, ensuring that all other paperwork requiring exoneration is carried out at the earliest—comprising risk insulation, compliance and closure of the matter in hand.",
          },
          {
            label: "b.",
            text: "Where necessary, visiting the concerned Court bearing jurisdiction over the matter and obtaining an order for de-freezing / removal of lien under Section 106 of the Bharatiya Nagarik Suraksha Sanhita, 2023, so that all activities are ratified with the seal of the concerned Court as a measure of risk insulation.",
          },
          {
            label: "c.",
            text: "Ensuring the necessary compliances incidental to the Court hearing, including filing the Say of the Investigation Officer and obtaining the subsequent NOC of the APP without undue delay.",
          },
          {
            label: "d.",
            text: "Procuring a NOC from the concerned Investigation Officer, thereby completely closing the matter and enabling day-to-day business activities to resume.",
          },
        ],
      },
    ] satisfies ActionPhase[],
    feesNote:
      "The scope of work can be structured as a retainer for timely recovery, anticipation, and mitigation of future frauds. A comprehensive schedule of fees shall be communicated separately.",
  },

  hero: {
    locationTag: "Mumbai, India",
    disciplineTag: "Cyber Law, Cyber Security & GRC",
    headline: "Cyber Law & Cyber Fraud Representation.",
    lead: "Established in 2018 under Adv. Ateet Mhambrey, Mhambrey And Co. delivers bespoke cyber fraud recovery, bank-account de-freezing, and statutory litigation across India.",
    imageSrc: "/images/image_1.png",
    imageAlt: "Monochrome architectural courthouse",
    imageCaption: "Mhambrey And Co. — Santacruz West, Mumbai",
    establishedTag: "EST. 2018",
  },

  kpis: [
    {
      id: "kpi-complainant",
      index: "01",
      eyebrow: "Complainant",
      value: "03",
      valuePlaceholder: "KPI",
      label: "Recovery Phases",
      sublabel: "BNSS § 503 • Nodal • NCRP Module",
      linkLabel: "Open Complainant",
      href: "/complainant",
      accent: false,
    },
    {
      id: "kpi-accused",
      index: "02",
      eyebrow: "Accused",
      value: "03",
      valuePlaceholder: "KPI",
      label: "De-Freeze Phases",
      sublabel: "Recon • Execution • BNSS § 106",
      linkLabel: "Open Accused",
      href: "/accused",
      accent: false,
    },
    {
      id: "kpi-experience",
      index: "03",
      eyebrow: "Our Team",
      value: "10+",
      valuePlaceholder: "KPI",
      label: "Years in Cyber Law",
      sublabel: "Led by Adv. Ateet Mhambrey",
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
      label: "Established",
      sublabel: "Advocates & Legal Consultants",
      linkLabel: "About Chambers",
      href: "/about",
      accent: true,
    },
  ] satisfies KpiItem[],

  practiceSection: {
    eyebrow: "Areas of Practice",
    heading: "Two Desks. One Standard.",
    intro:
      "Bespoke representation across cyber fraud recovery (Complainant) and account de-freezing / lien removal (Accused).",
  },

  practicePillars: [
    {
      id: "criminal-defense",
      index: "01",
      eyebrow: "01 // Accused & Account De-Freezing",
      title: "De-Freezing & Lien Removal",
      summary:
        "Planning & recon, tactical execution across police stations, banks, Dy SP/ACP grievance officers, and Court-sealed closure under Section 106 BNSS, 2023.",
      detailedOverview:
        "Comprehensive response evidencing bona fides, institutional IO liaison, CPGRAMS / RBI Ombudsman escalations, and Court orders under Section 106 of the Bharatiya Nagarik Suraksha Sanhita, 2023 with APP & IO NOC closure.",
      statuteRef: "BNSS § 106 // MHA–I4C SOP",
      ctaLabel: "Review Scope of Work",
      accent: false,
      focusAreas: [
        {
          label: "Planning & Recon",
          statute: "POA Worksheet",
          description:
            "Immediate data rendition covering disputed amounts, police stations, and IOs.",
        },
        {
          label: "PS & Bank Nodal Visits",
          statute: "Tactical Execution",
          description:
            "Comprehensive bona fide responses, legal notices, and branch-level follow-ups.",
        },
        {
          label: "Dy SP / ACP & Forums",
          statute: "CPGRAMS // RBI",
          description:
            "District Grievance Officer coordination and portal escalations for delayed action.",
        },
        {
          label: "Closure & Court Seal",
          statute: "BNSS § 106 // NOC",
          description:
            "Court de-freeze orders, IO Say, APP NOC, and final IO closure documentation.",
        },
      ],
    },
    {
      id: "cyber-fraud",
      index: "02",
      eyebrow: "02 // Complainant & Cyber Fraud Recovery",
      title: "Cyber Fraud Recovery & ROP",
      summary:
        "Pre-court Return of Property petitions under Section 503 BNSS, 2023, post-order bank nodal execution, CPGRAMS / RBI escalations, and NCRP Money Restoration.",
      detailedOverview:
        "End-to-end recovery moving from Return of Property applications and Section 106 IO reports through nodal compliance, physical branch dispatch, and reversal via the NCRP Money Restoration Module.",
      statuteRef: "BNSS § 503 // NCRP",
      ctaLabel: "Review Recovery Plan",
      accent: true,
      focusAreas: [
        {
          label: "Return of Property (ROP)",
          statute: "BNSS § 503",
          description:
            "Drafting and arguing petitions for reversal of liened and police-secured funds.",
        },
        {
          label: "IO Report & APP NOC",
          statute: "BNSS § 106",
          description:
            "Securing timely Say of the Investigating Officer and subsequent APP NOC.",
        },
        {
          label: "Post-Order Compliance",
          statute: "CPGRAMS // RBI",
          description:
            "Bank nodal notices, police-station dispatch, and grievance-portal escalation.",
        },
        {
          label: "Money Restoration Module",
          statute: "MHA / I4C SOP",
          description:
            "Rescindment of liens and source-account reversal under the NCRP-CFCFRMS SOP.",
        },
      ],
    },
  ] satisfies PracticePillar[],

  responseProtocol: {
    eyebrow: "Engagement Standard",
    heading: "Execution Framework",
    intro: "Meticulous planning, tactical execution, and Court-sealed closure across India.",
    steps: [
      {
        index: "01",
        title: "Planning & Recon",
        description:
          "Detailed worksheet of disputed amounts, police stations, investigating officers, and statutory SOP mapping.",
      },
      {
        index: "02",
        title: "Court & Statutory Action",
        description:
          "Filing ROP petitions (BNSS § 503) or de-freeze proceedings (BNSS § 106) with timely IO Say and APP NOC.",
      },
      {
        index: "03",
        title: "Liaison & Escalation",
        description:
          "Visiting police stations and bank branches, coordinating with Dy SP / ACP officers, CPGRAMS, and RBI Ombudsman.",
      },
      {
        index: "04",
        title: "Restoration & Closure",
        description:
          "NCRP Money Restoration reversal, strict SOP adherence, risk insulation paperwork, and final IO NOC.",
      },
    ] satisfies ProtocolStep[],
  },

  caseBlogsSection: {
    eyebrow: "Practice Briefings",
    heading: "Statutory Procedures & Notes",
    intro:
      "Key statutory frameworks and grievance mechanisms applied by Mhambrey And Co. across cyber fraud recovery and account de-freezing mandates.",
  },

  caseBlogs: [
    {
      id: "note-rop-503",
      tag: "Complainant",
      readTime: "BNSS § 503",
      date: "Recovery",
      title: "Return of Property Under Section 503 BNSS, 2023",
      excerpt:
        "Filing ROP applications for reversal of liened funds, paired with the Section 106 report (Say of the I.O.), NOC of the APP, and post-order execution via bank Nodal Officers and the NCRP Money Restoration Module.",
      takeaway: "Covers Pre Court Order, Post Court Order & Compliance Follow-ups.",
      href: "/complainant#rop",
    },
    {
      id: "note-defreeze-106",
      tag: "Accused",
      readTime: "BNSS § 106",
      date: "De-Freezing",
      title: "De-Freezing Bank Accounts & Lien Removal Under Section 106 BNSS",
      excerpt:
        "Structured Planning & Recon, comprehensive bona fide responses to Police Stations and Banks, coordination with Dy SP / ACP District Grievance Officers, and Court-sealed closure ratified with IO & APP NOCs.",
      takeaway: "Risk insulation and full exoneration paperwork for bona fide entities.",
      href: "/accused#defreeze",
    },
    {
      id: "note-mha-sop",
      tag: "Compliance",
      readTime: "MHA / I4C",
      date: "SOP & Forums",
      title: "MHA / I4C (CFCFRMS) SOP, CPGRAMS & RBI Ombudsman",
      excerpt:
        "Assisting and putting investigating authorities and banks to strict proof of adherence under the MHA & I4C SOP for Custody, Restoration of Money and Grievance Redressal—escalating delays through CPGRAMS and RBI Ombudsman.",
      takeaway: "Pan-India back-end and specialised liaisoning team support.",
      href: "/complainant#sop-compliance",
    },
  ] satisfies CaseBlogPost[],

  mattersSection: {
    eyebrow: "Scope of Representation",
    heading: "Core Mandate Categories",
    intro:
      "Representative mandate types executed by Mhambrey And Co. under the Bharatiya Nagarik Suraksha Sanhita, 2023 and MHA / I4C cyber-fraud frameworks.",
    note: "A comprehensive schedule of fees against any bespoke scope of work is communicated separately upon consultation.",
  },

  matters: [
    {
      id: "matter-01",
      category: "cyber",
      docket: "ROP // BNSS § 503",
      title: "Return of Property for Cyber Fraud Proceeds",
      statute: "Sections 503 & 106, BNSS 2023",
      jurisdiction: "Jurisdictional Court",
      disposition: "Reversal & Release Order",
      summary:
        "Drafting and arguing ROP petitions for liened funds, securing IO report (Section 106) and APP NOC, and executing orders with bank Nodal Officers.",
    },
    {
      id: "matter-02",
      category: "criminal",
      docket: "DEFREEZE // § 106",
      title: "Bank Account De-Freezing & Removal of Lien",
      statute: "Section 106, BNSS 2023",
      jurisdiction: "Police Station / Court",
      disposition: "Lien Removal & IO NOC",
      summary:
        "Bona fide transaction responses, IO and Dy SP / ACP coordination, Court orders under Section 106 BNSS, APP NOC, and complete closure documentation.",
    },
    {
      id: "matter-03",
      category: "cyber",
      docket: "NCRP // CFCFRMS",
      title: "Money Restoration Module & Lien Rescindment",
      statute: "MHA & I4C SOP",
      jurisdiction: "NCRP / Bank Nodal",
      disposition: "Source-Account Reversal",
      summary:
        "Facilitating rescindment of liens and reversal of recovered funds into source accounts through the NCRP Money Restoration Module.",
    },
    {
      id: "matter-04",
      category: "regulatory",
      docket: "CPGRAMS // RBI",
      title: "Delayed Compliance & Grievance Escalations",
      statute: "CPGRAMS / RBI Ombudsman",
      jurisdiction: "Grievance Portals",
      disposition: "Statutory Escalation",
      summary:
        "Raising formal queries and complaints against banks or branches delaying removal of liens, de-freezing, or execution of Court Orders.",
    },
    {
      id: "matter-05",
      category: "regulatory",
      docket: "GRC // FIN-TECH",
      title: "Payment Gateway Due Diligence & Redressal",
      statute: "Cyber Law & Security",
      jurisdiction: "Enterprise Advisory",
      disposition: "Retainer / Advisory",
      summary:
        "Due diligence, grievance redressal, and proactive cyber-fraud vulnerability mitigation for fin-tech companies and payment gateways.",
    },
    {
      id: "matter-06",
      category: "criminal",
      docket: "DGO // Dy SP–ACP",
      title: "District Grievance Officer Liaison & Proof of SOP",
      statute: "MHA / I4C Guidelines",
      jurisdiction: "District Police HQ",
      disposition: "Statutory Compliance",
      summary:
        "Coordinating between District Grievance Officers (Dy SP / ACP) and Investigating Officers so statutory lien-removal procedures proceed promptly.",
    },
  ] satisfies MatterRecord[],

  partnersSection: {
    eyebrow: "Leadership & Chambers",
    heading: "Our Team",
    intro:
      "Led personally by Proprietor Adv. Ateet Mhambrey, supported by a dedicated back-end team and a specialised liaisoning department with a footprint across India.",
  },

  partners: [
    {
      id: "partner-01",
      image: "/images/image_2.png",
      imageAlt: "Adv. Ateet Mhambrey — Proprietor, Mhambrey And Co.",
      roleEyebrow: "Proprietor & Principal // Cyber Law",
      name: "Adv. Ateet Mhambrey",
      shortBio:
        "Over ten years of experience in Cyber Law, Cyber Security, and GRC. Exceptional litigator and lecturer for the Mumbai Police, advising prominent fin-tech giants and payment gateways.",
      fullBio:
        "Adv. Ateet Mhambrey is the Proprietor of Mhambrey And Co., established in 2018. With over ten years of experience in Cyber Law and Cyber Security, he enjoys the distinction of being an exceptional litigator and a lecturer for the Mumbai Police. He personally curates bespoke scopes of work for every client, including prominent fin-tech giants and payment gateways relying on his expertise for due diligence, grievance redressal, cyber fraud recovery, and account de-freezing litigation.",
      admissions: "Advocate — India",
      courts: "Jurisdictional Courts & Cyber Authorities",
      education: "Lecturer — Mumbai Police",
      focusAreas: ["Cyber Law & GRC", "BNSS § 503 / § 106", "Fin-Tech & Gateways"],
      email: "contact@mhambreyandco.com",
    },
    {
      id: "partner-02",
      image: "/images/image_3.png",
      imageAlt: "Dedicated Back-End Team — Mhambrey And Co.",
      roleEyebrow: "Operations // Data & Compliance",
      name: "Back-End Team",
      shortBio:
        "Conducts immediate data rendition, disputed-amount worksheets, police station mapping, and assists authorities with MHA / I4C (NCRP-CFCFRMS) SOP compliance.",
      fullBio:
        "Our dedicated back-end team prepares thorough renditions of transaction data—including detailed worksheets of disputed amounts and concerned police stations / officers—to promptly identify and formulate the Plan of Action (POA). They further assist and educate investigating machinery and banks on statutory provisions under the MHA and Indian Cyber Crime Coordination Centre (NCRP)-(CFCFRMS) SOP.",
      admissions: "Internal Chambers Unit",
      courts: "Pre-Litigation & SOP Support",
      education: "Data, GRC & Portal Documentation",
      focusAreas: ["POA Worksheets", "CPGRAMS & RBI", "NCRP Module"],
      email: "contact@mhambreyandco.com",
    },
    {
      id: "partner-03",
      image: "/images/image_4.png",
      imageAlt: "Specialised Liaisoning Department — Mhambrey And Co.",
      roleEyebrow: "Field Network // Pan-India",
      name: "Liaisoning Department",
      shortBio:
        "Specialised department with a footprint all over the country coordinating Police Stations, Dy SP / ACP Grievance Officers, bank Nodal Officers, and branch compliance.",
      fullBio:
        "Mhambrey And Co.'s specialised liaisoning department operates with a footprint across India—visiting Police Stations, bank branches, and nodal offices to communicate Court Orders, submit bona fide responses, liaise with Investigating Officers and District Grievance Officers (Dy SP / ACP), and ensure timely execution of lien removal and money restoration.",
      admissions: "Pan-India Field Footprint",
      courts: "Police Stations & Bank Branches",
      education: "Statutory Follow-up & Execution",
      focusAreas: ["IO Liaison", "Dy SP / ACP", "Bank Nodal Execution"],
      email: "contact@mhambreyandco.com",
    },
  ] satisfies PartnerProfile[],

  counselRoster: {
    eyebrow: "Retainer & Engagement",
    heading: "Key Authorities & Forums Covered",
    entries: [
      {
        id: "forum-01",
        name: "Hon'ble Courts",
        role: "Judicial Orders",
        practice: "BNSS § 503 (ROP) & § 106 (De-Freeze)",
        admission: "IO Say & APP NOC",
      },
      {
        id: "forum-02",
        name: "District Grievance Officers",
        role: "Dy SP / ACP Rank",
        practice: "Liaison & Statutory De-Freezing",
        admission: "Pan-India Coordination",
      },
      {
        id: "forum-03",
        name: "Grievance Portals & NCRP",
        role: "Escalation & Restoration",
        practice: "CPGRAMS, RBI Ombudsman & Money Restoration",
        admission: "MHA / I4C SOP",
      },
    ] satisfies CounselRosterEntry[],
  },

  intake: {
    eyebrow: "Privileged Intake",
    heading: "Request Consultation.",
    notice:
      "Do not transmit sensitive case files prior to conflict clearance. A comprehensive schedule of fees against the bespoke scope of work shall be communicated separately.",
    directLineLabel: "Direct Office Desk",
    phone: "+91 97694 21030",
    email: "contact@mhambreyandco.com",
    responseNote:
      "Bespoke scope of work curated under Adv. Ateet Mhambrey, Proprietor — Mhambrey And Co.",
  },

  offices: [
    {
      id: "office-mumbai",
      city: "Santacruz West, Mumbai",
      addressLine1: "Office: C-02, Ramanika Building, Near Shastri Nagar Circle,",
      addressLine2: "Linking Road Extn, Daulat Nagar, Santacruz West, Mumbai – 400054.",
      phone: "+91 97694 21030",
      hours: "By Appointment",
    },
  ] satisfies OfficeLocation[],

  footer: {
    disclaimerLabel: "Engagement & Fees",
    disclaimerText:
      "A comprehensive schedule of fees against the bespoke scope of work is communicated separately.",
    copyrightYear: "2026",
  },

  awardsSection: {
    eyebrow: "Distinctions",
    heading: "Credentials & Practice",
    intro: "Key institutional strengths reflected in Mhambrey And Co.'s practice.",
  },

  awards: [
    {
      id: "award-01",
      index: "01",
      year: "2018",
      body: "Mhambrey And Co.",
      recognition: "Established in Mumbai",
      practice: "Cyber Law & GRC",
    },
    {
      id: "award-02",
      index: "02",
      year: "10+ Yrs",
      body: "Adv. Ateet Mhambrey",
      recognition: "Principal & Proprietor",
      practice: "Cyber Law & Security",
    },
    {
      id: "award-03",
      index: "03",
      year: "Faculty",
      body: "Mumbai Police",
      recognition: "Guest Lecturer",
      practice: "Cyber Crime Jurisprudence",
    },
    {
      id: "award-04",
      index: "04",
      year: "Clients",
      body: "Fin-Tech & Gateways",
      recognition: "Due Diligence & Redressal",
      practice: "Pan-India Liaison",
    },
  ] satisfies AwardItem[],

  pressSection: {
    eyebrow: "Statutory Focus",
    heading: "Core Frameworks",
    intro: "",
  },

  press: [
    {
      id: "press-01",
      date: "BNSS § 503",
      tag: "Complainant",
      title: "Return of Property & NCRP Restoration",
      excerpt: "Pre-court and post-order recovery executed through bank Nodal Officers and the NCRP Money Restoration Module.",
      href: "/complainant",
    },
    {
      id: "press-02",
      date: "BNSS § 106",
      tag: "Accused",
      title: "Account De-Freezing & Lien Removal",
      excerpt: "Planning & Recon, tactical execution with Dy SP/ACP & banks, and Court-sealed closure with IO & APP NOCs.",
      href: "/accused",
    },
    {
      id: "press-03",
      date: "Est. 2018",
      tag: "About Us",
      title: "Mhambrey And Co. — Santacruz West, Mumbai",
      excerpt: "Led by Adv. Ateet Mhambrey with over ten years of expertise in Cyber Law, Cyber Security, and GRC.",
      href: "/about",
    },
  ] satisfies PressItem[],
};
