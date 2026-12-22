export const FIRM_INFO = {
  name: 'ExpertPharma, LLC',
  tagline: 'Pharmaceutical Consulting & Expert Witness Services',
  principal: 'Frank A. Chrzanowski, Ph.D.',
  credentials: 'Ph.D., Pharmaceutical Sciences',
  phone: '+1 (555) 014-8200',
  email: 'consult@expertpharma-llc.example',
  location: 'United States • Nationwide & International Engagements',
};

export const SERVICES = [
  {
    id: 'expert-witness',
    title: 'Expert Witness',
    shortTag: 'Litigation Reports',
    image: '/service-witness.jpg',
    shortDesc: 'Litigation support, technical reports, depositions, and trial testimony for patent and regulatory matters.',
    details: [
      'ANDA / Hatch-Waxman patent litigation support',
      'Formulation equivalence, bioavailability, and stability analysis',
      'Deposition preparation, expert reports, and courtroom testimony',
      'Independent technical review for plaintiff or defense counsel',
    ],
    deliverables: ['Rule 26 Expert Reports', 'Rebuttal Declarations', 'Deposition & Trial Testimony'],
  },
  {
    id: 'regulatory-documents',
    title: 'Regulatory Documents',
    shortTag: 'FDA & CMC Filings',
    image: '/service-lab.jpg',
    shortDesc: 'Preparation and technical review of CMC sections, IND/NDA/ANDA submissions, and FDA briefing packages.',
    details: [
      'Chemistry, Manufacturing, and Controls (CMC) authoring & review',
      'Pre-IND, End-of-Phase 2, and Pre-NDA briefing packages',
      'Response to FDA Information Requests and Complete Response Letters',
      'Quality Overall Summary (QOS) and Module 3 alignment',
    ],
    deliverables: ['Module 3 CMC Sections', 'FDA Briefing Books', 'Deficiency Response Packages'],
  },
  {
    id: 'product-development',
    title: 'Product Development',
    shortTag: 'Formulation & QbD',
    image: '/rx-vitamin-d3.jpg',
    shortDesc: 'Formulation design, excipient selection, process optimization, and scale-up strategy.',
    details: [
      'Solid oral, parenteral, and topical dosage form development',
      'Pre-formulation characterization and excipient compatibility',
      'Quality by Design (QbD) and Design of Experiments (DoE)',
      'Tech transfer and CDMO scale-up troubleshooting',
    ],
    deliverables: ['Formulation Development Reports', 'QbD Risk Assessments', 'Tech Transfer Protocols'],
  },
  {
    id: 'project-management',
    title: 'Project Management',
    shortTag: 'CDMO & Timelines',
    image: '/hero-bg.jpg',
    shortDesc: 'Cross-functional CMC and R&D program leadership from early development through commercial readiness.',
    details: [
      'Integrated CMC timelines and critical-path tracking',
      'CDMO and CRO vendor selection and oversight',
      'Milestone gating and regulatory submission readiness',
      'Risk mitigation and resource alignment',
    ],
    deliverables: ['Integrated Project Plans', 'CDMO Oversight Reports', 'Milestone Readiness Reviews'],
  },
  {
    id: 'due-diligence',
    title: 'Due Diligence',
    shortTag: 'M&A Risk Review',
    image: '/hero-lab.jpg',
    shortDesc: 'Technical and regulatory risk assessment for licensing, M&A, and pharmaceutical asset evaluation.',
    details: [
      'Data room audit of CMC, stability, and manufacturing records',
      'Intellectual property and formulation defensibility review',
      'Regulatory pathway and approval timeline risk evaluation',
      'Executive summary and actionable gap-remediation roadmap',
    ],
    deliverables: ['Technical Due Diligence Report', 'CMC Risk Matrix', 'Remediation Roadmap'],
  },
  {
    id: 'cmc-audits',
    title: 'CMC & Stability Audits',
    shortTag: 'ICH & Batch Audits',
    image: '/rx-probiotic.jpg',
    shortDesc: 'Independent review of stability protocols, analytical methods, and CDMO batch records.',
    details: [
      'ICH stability data & shelf-life justification review',
      'Analytical method validation & OOS investigation support',
      'CDMO quality systems & batch record technical audit',
      'Pre-approval inspection (PAI) technical readiness',
    ],
    deliverables: ['CMC Audit Report', 'Stability Gap Summary', 'CAPA Recommendations'],
  },
];

export const EXPERT_PROFILE = {
  name: 'Frank A. Chrzanowski, Ph.D.',
  role: 'Principal Consultant & Expert Witness',
  summary:
    'Pharmaceutical scientist and consultant with decades of industry and litigation experience in formulation development, CMC regulatory strategy, and expert witness testimony for law firms and pharmaceutical sponsors.',
  experience: [
    {
      period: 'Present',
      title: 'Principal, ExpertPharma, LLC',
      org: 'Pharmaceutical Consulting & Expert Witness',
      desc: 'Advising law firms and pharmaceutical companies on complex formulation, CMC regulatory submissions, and patent litigation.',
    },
    {
      period: 'Prior Industry Leadership',
      title: 'Senior Pharmaceutical R&D & CMC Executive',
      org: 'Pharmaceutical & Biopharma Organizations',
      desc: 'Led formulation development, analytical characterization, and global regulatory CMC filings across multiple dosage forms.',
    },
  ],
  education: [
    {
      degree: 'Ph.D. in Pharmaceutical Sciences',
      institution: 'Accredited School of Pharmacy',
      focus: 'Pharmaceutics, Physical Pharmacy & Formulation Science',
    },
    {
      degree: 'B.S. in Pharmacy / Pharmaceutical Sciences',
      institution: 'Accredited University',
      focus: 'Pharmaceutical Chemistry & Dosage Form Design',
    },
  ],
  affiliations: [
    'American Association of Pharmaceutical Scientists (AAPS)',
    'Controlled Release Society (CRS)',
    'Regulatory Affairs Professionals Society (RAPS)',
  ],
};

export const INITIAL_NOTIFICATIONS = [
  {
    id: 'n1',
    title: 'Conflict Check Cleared',
    body: 'Matter #EP-2026-041 has cleared initial conflict screening.',
    time: '15m ago',
    read: false,
  },
  {
    id: 'n2',
    title: 'New Document Uploaded',
    body: 'CMC_Module3_Draft_v2.pdf was added to the secure data room.',
    time: '2h ago',
    read: false,
  },
  {
    id: 'n3',
    title: 'Upcoming Consultation',
    body: 'Scheduled call on Dec 24, 2026 at 10:00 AM EST.',
    time: '1d ago',
    read: true,
  },
];

export const INITIAL_PROJECTS = [
  {
    id: 'EP-2026-041',
    title: 'ANDA Formulation & Bioequivalence Review',
    clientType: 'Law Firm',
    service: 'Expert Witness',
    status: 'In Progress',
    nextCall: 'Dec 24, 2026 • 10:00 AM EST',
    milestones: [
      { id: 'm1', label: 'Conflict Check & Engagement Letter', done: true },
      { id: 'm2', label: 'Prior Art & Formulation Data Review', done: true },
      { id: 'm3', label: 'Draft Technical Expert Report', done: false },
      { id: 'm4', label: 'Deposition Preparation', done: false },
    ],
  },
  {
    id: 'EP-2026-038',
    title: 'Module 3 CMC Briefing Package',
    clientType: 'Pharma Company',
    service: 'Regulatory Documents',
    status: 'Review',
    nextCall: 'Dec 29, 2026 • 2:00 PM EST',
    milestones: [
      { id: 'm1', label: 'Gap Analysis of Stability Data', done: true },
      { id: 'm2', label: 'Draft QOS & Control Strategy', done: true },
      { id: 'm3', label: 'Sponsor Final Sign-off', done: false },
    ],
  },
];

export const INITIAL_APPOINTMENTS = [
  {
    id: 'apt-1',
    matterId: 'EP-2026-041',
    title: 'Expert Report Strategy Call',
    date: '2026-12-24',
    time: '10:00 AM',
    timezone: 'America/New_York (EST)',
    status: 'Confirmed',
  },
  {
    id: 'apt-2',
    matterId: 'EP-2026-038',
    title: 'CMC Briefing Package Walkthrough',
    date: '2026-12-29',
    time: '02:00 PM',
    timezone: 'America/New_York (EST)',
    status: 'Confirmed',
  },
];

export const INITIAL_DOCUMENTS = [
  {
    id: 'doc-1',
    name: 'CMC_Module3_Draft_v2.pdf',
    size: '2.4 MB',
    uploadedBy: 'Sponsor Regulatory Team',
    date: 'Dec 21, 2026',
    access: 'Sponsor & Consultant',
    history: [
      'Uploaded by Sponsor Regulatory Team (Dec 21, 2026)',
      'Reviewed by Frank A. Chrzanowski, Ph.D. (Dec 22, 2026)',
    ],
  },
  {
    id: 'doc-2',
    name: 'Prior_Art_Formulation_Matrix.xlsx',
    size: '840 KB',
    uploadedBy: 'Lead Litigation Counsel',
    date: 'Dec 18, 2026',
    access: 'Confidential - Counsel Only',
    history: ['Uploaded by Lead Litigation Counsel (Dec 18, 2026)'],
  },
  {
    id: 'doc-3',
    name: 'Stability_Protocol_Summary.pdf',
    size: '1.1 MB',
    uploadedBy: 'Frank A. Chrzanowski, Ph.D.',
    date: 'Dec 15, 2026',
    access: 'Sponsor & Consultant',
    history: ['Uploaded by Frank A. Chrzanowski, Ph.D. (Dec 15, 2026)'],
  },
];

export const INITIAL_MESSAGES = [
  {
    id: 'msg-1',
    sender: 'Frank A. Chrzanowski, Ph.D.',
    role: 'consultant',
    text: 'Good morning. I have completed the initial review of the dissolution profiles in Matter #EP-2026-041.',
    time: '09:15 AM',
  },
  {
    id: 'msg-2',
    sender: 'Client Team',
    role: 'client',
    text: 'Thank you, Dr. Chrzanowski. Could we focus on the excipient grade differences during Thursday’s call?',
    time: '09:42 AM',
  },
  {
    id: 'msg-3',
    sender: 'Frank A. Chrzanowski, Ph.D.',
    role: 'consultant',
    text: 'Yes, I have prepared a comparison table for our call and will upload the annotated notes to Documents.',
    time: '10:05 AM',
  },
];

export const INITIAL_INVOICES = [
  {
    id: 'INV-2026-104',
    matterId: 'EP-2026-041',
    period: 'Dec 1 – Dec 15, 2026',
    hours: '14.5 hrs',
    amountLabel: 'Per Engagement Agreement',
    status: 'Pending',
  },
  {
    id: 'INV-2026-098',
    matterId: 'EP-2026-038',
    period: 'Nov 16 – Nov 30, 2026',
    hours: '10.0 hrs',
    amountLabel: 'Per Retainer Statement',
    status: 'Paid',
  },
];

export const INITIAL_ARTICLES = [
  {
    id: 'art-1',
    category: 'Expert Witness',
    title: 'Evaluating Excipient Equivalence in Hatch-Waxman Litigation',
    date: 'Dec 2026',
    readTime: '5 min read',
    summary:
      'Key scientific considerations when assessing qualitative and quantitative (Q1/Q2) sameness and functional excipient behavior.',
    content:
      'In Hatch-Waxman patent and regulatory disputes, small differences in excipient grade, particle size distribution, or polymer molecular weight can materially affect drug release kinetics. A rigorous physical-pharmacy analysis helps counsel distinguish routine formulation adjustments from non-obvious technical differences.',
  },
  {
    id: 'art-2',
    category: 'Regulatory',
    title: 'Structuring Module 3 CMC Sections to Minimize FDA Information Requests',
    date: 'Nov 2026',
    readTime: '4 min read',
    summary:
      'Practical strategies for aligning specifications, analytical method validation, and stability commitments prior to submission.',
    content:
      'Incomplete justification of specification limits and disconnected stability protocols are among the most common triggers for CMC Information Requests. Early cross-functional alignment between analytical, formulation, and regulatory teams streamlines review cycles.',
  },
  {
    id: 'art-3',
    category: 'Formulation',
    title: 'Quality by Design (QbD) in Solid Oral Dosage Scale-Up',
    date: 'Oct 2026',
    readTime: '6 min read',
    summary:
      'Defining critical process parameters and design space boundaries before transferring a formulation to a commercial CDMO.',
    content:
      'Technology transfer from lab scale to commercial manufacturing frequently exposes sensitivities in blending uniformity, granulation endpoint, and tablet compression. Establishing a data-driven design space reduces batch failure risk.',
  },
];

export const INITIAL_ENQUIRIES = [
  {
    id: 'ENQ-2026-019',
    clientType: 'Law Firm',
    service: 'Expert Witness',
    parties: 'Confidential Matter — Conflict Check Pending',
    deadline: '2027-01-15',
    description: 'Requesting technical evaluation of sustained-release matrix formulation.',
    status: 'Pending Review',
  },
  {
    id: 'ENQ-2026-018',
    clientType: 'Pharma Company',
    service: 'Due Diligence',
    parties: 'Target Asset CMC Data Room',
    deadline: '2027-01-08',
    description: 'Independent CMC and stability risk assessment prior to licensing.',
    status: 'Conflict Cleared',
  },
];

export const PHARMACY_CATEGORIES = ['All', 'Pain & Fever', 'Vitamins', 'First Aid', 'Digestive'];

export const PHARMACY_PRODUCTS = [
  {
    id: 'rx-1',
    name: 'Acetaminophen 500mg',
    category: 'Pain & Fever',
    pack: '24 Caplets',
    image: '/rx-pain.jpg',
    rxRequired: false,
    desc: 'Temporary relief of minor aches, pains, and fever.',
  },
  {
    id: 'rx-2',
    name: 'Vitamin D3 1000 IU',
    category: 'Vitamins',
    pack: '60 Softgels',
    image: '/rx-vitamin-d3.jpg',
    rxRequired: false,
    desc: 'Daily bone and immune health support supplement.',
  },
  {
    id: 'rx-3',
    name: 'Antiseptic Wound Wash',
    category: 'First Aid',
    pack: '150 mL Spray',
    image: '/rx-spray.jpg',
    rxRequired: false,
    desc: 'Gentle cleansing solution for minor cuts and scrapes.',
  },
  {
    id: 'rx-4',
    name: 'Probiotic Daily Balance',
    category: 'Digestive',
    pack: '30 Capsules',
    image: '/rx-probiotic.jpg',
    rxRequired: false,
    desc: 'Supports digestive comfort and gut microbiome balance.',
  },
];
