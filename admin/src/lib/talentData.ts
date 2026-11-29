export interface AdminTalent {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  country: string;
  city: string;
  timezone: string;
  track: 'Tech & Engineering' | 'Non-Tech & Ops';
  primaryRole: string;
  openToRoles: string[];
  sectors: string[];
  professionalSummary: string;
  cvFileName: string;
  credentials: string[];
  expectedComp: string;
  vettingStatus: 'Applied' | 'Screening' | 'Vetted';
}

export const INITIAL_TALENTS: AdminTalent[] = [
  {
    id: 't-1',
    fullName: 'Chinedu Okafor',
    email: 'chinedu.okafor@example.com',
    phone: '+234 803 456 7890',
    country: 'Nigeria',
    city: 'Lagos',
    timezone: 'WAT (UTC+1)',
    track: 'Tech & Engineering',
    primaryRole: 'Senior Python / AI Engineer',
    openToRoles: ['Backend Engineer', 'AI / LLM Engineer', 'API & Integration Engineer'],
    sectors: ['Fintech & Payments', 'SaaS & AI'],
    professionalSummary:
      'Senior Python & FastAPI engineer with 6+ years building high-throughput fintech APIs, LLM workflows, and cloud microservices on Azure & AWS.',
    cvFileName: 'Chinedu_Okafor_CV_2026.pdf',
    credentials: ['Microsoft Azure AI Engineer', 'B.Sc. Computer Science (UNILAG)'],
    expectedComp: '$3,500/mo',
    vettingStatus: 'Vetted',
  },
  {
    id: 't-2',
    fullName: 'Amina Yusuf',
    email: 'amina.yusuf@example.com',
    phone: '+234 809 221 4410',
    country: 'Nigeria',
    city: 'Abuja',
    timezone: 'WAT (UTC+1)',
    track: 'Non-Tech & Ops',
    primaryRole: 'Chartered Accountant (ICAN) & FinOps',
    openToRoles: ['Chartered Accountant (ICAN / ACCA)', 'FinOps Specialist', 'Payroll & Tax Compliance Specialist'],
    sectors: ['Banking & Audit', 'Fintech & Payments'],
    professionalSummary:
      'ICAN-certified Chartered Accountant with 7 years in multi-currency SaaS accounting, NTA 2025 payroll reconciliation, and audit readiness.',
    cvFileName: 'Amina_Yusuf_ICAN_CV.pdf',
    credentials: ['ICAN Chartered Accountant', 'IFRS Financial Reporting Cert'],
    expectedComp: '$2,400/mo',
    vettingStatus: 'Vetted',
  },
  {
    id: 't-3',
    fullName: 'Kwame Mensah',
    email: 'kwame.mensah@example.com',
    phone: '+233 24 881 1022',
    country: 'Ghana',
    city: 'Accra',
    timezone: 'GMT (UTC+0)',
    track: 'Non-Tech & Ops',
    primaryRole: 'Technical Project Manager (PMP)',
    openToRoles: ['Project Manager', 'Program Manager', 'Scrum Master / Agile Coach', 'Product Manager'],
    sectors: ['SaaS & AI', 'Logistics & Supply Chain'],
    professionalSummary:
      'PMP-certified Technical Project Manager experienced running cross-border Agile delivery squads across Accra, Lagos, and London.',
    cvFileName: 'Kwame_Mensah_PMP_CV.pdf',
    credentials: ['PMP Certified', 'Certified ScrumMaster (CSM)'],
    expectedComp: '$2,700/mo',
    vettingStatus: 'Screening',
  },
  {
    id: 't-4',
    fullName: 'Tolu Adeyemi',
    email: 'tolu.adeyemi@example.com',
    phone: '+234 812 334 9087',
    country: 'Nigeria',
    city: 'Uyo',
    timezone: 'WAT (UTC+1)',
    track: 'Tech & Engineering',
    primaryRole: 'QA Automation & Cloud DevOps Engineer',
    openToRoles: ['QA Automation Engineer', 'DevOps Engineer', 'Cloud Architect (Azure / AWS / GCP)'],
    sectors: ['Fintech & Payments', 'Energy & Climate'],
    professionalSummary:
      'DevOps & QA Automation specialist skilled in Playwright, Cypress, GitHub Actions, Terraform, and Microsoft Azure production clusters.',
    cvFileName: 'Tolu_Adeyemi_DevOps_QA.pdf',
    credentials: ['Azure Solutions Architect', 'ISTQB Certified Tester'],
    expectedComp: '$3,100/mo',
    vettingStatus: 'Vetted',
  },
  {
    id: 't-5',
    fullName: 'Wanjiku Kamau',
    email: 'wanjiku.kamau@example.com',
    phone: '+254 712 440 918',
    country: 'Kenya',
    city: 'Nairobi',
    timezone: 'EAT (UTC+3)',
    track: 'Non-Tech & Ops',
    primaryRole: 'Customer Success & Procurement Ops Lead',
    openToRoles: ['Customer Success Manager', 'Procurement & Vendor Ops', 'Business Operations Manager'],
    sectors: ['E-Commerce & Retail', 'Logistics & Supply Chain'],
    professionalSummary:
      'Operations and CX leader with 5 years scaling B2B onboarding, vendor procurement workflows, and high-retention SaaS accounts.',
    cvFileName: 'Wanjiku_Kamau_Ops_CV.pdf',
    credentials: ['B.Com Operations Management (UoN)'],
    expectedComp: '$2,100/mo',
    vettingStatus: 'Applied',
  },
];
