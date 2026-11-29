export type TrackType = 'Tech & Engineering' | 'Non-Tech & Ops';

export interface RoleCategory {
  category: string;
  roles: string[];
}

export const ROLE_CATALOG: Record<TrackType, RoleCategory[]> = {
  'Tech & Engineering': [
    {
      category: 'Software & Web',
      roles: [
        'Backend Engineer',
        'Frontend Engineer',
        'Full-Stack Engineer',
        'Mobile Engineer (Android / Kotlin)',
        'Mobile Engineer (iOS / Swift)',
        'React Native / Flutter Developer',
        'API & Integration Engineer',
        'Embedded Systems / Firmware Engineer',
        'Game Developer',
        'Blockchain / Web3 Engineer',
      ],
    },
    {
      category: 'AI, Data & Analytics',
      roles: [
        'AI / LLM Engineer',
        'Machine Learning Engineer',
        'Data Engineer',
        'Data Scientist',
        'Data Analyst / BI Developer',
        'Analytics Engineer',
        'MLOps Engineer',
        'Computer Vision / NLP Engineer',
      ],
    },
    {
      category: 'Cloud, DevOps & Infra',
      roles: [
        'Cloud Architect (Azure / AWS / GCP)',
        'DevOps Engineer',
        'Site Reliability Engineer (SRE)',
        'Platform Engineer',
        'Kubernetes / Infra Engineer',
        'Network Engineer',
        'Systems Administrator',
        'Database Administrator (DBA)',
      ],
    },
    {
      category: 'Cybersecurity & Compliance',
      roles: [
        'Cybersecurity Engineer',
        'SOC Analyst',
        'Penetration Tester / Ethical Hacker',
        'Cloud Security Engineer',
        'Application Security (AppSec) Engineer',
        'GRC & NDPA Security Specialist',
      ],
    },
    {
      category: 'Quality Assurance (QA)',
      roles: [
        'QA Automation Engineer',
        'Manual QA / Software Tester',
        'Performance / Load Test Engineer',
        'SDET (Software Dev in Test)',
      ],
    },
    {
      category: 'Design & Technical Advisory',
      roles: [
        'UI/UX Designer',
        'Product Designer',
        'Design Systems Engineer',
        'Solutions Architect',
        'Technical Support Engineer',
        'Technical Writer',
      ],
    },
  ],
  'Non-Tech & Ops': [
    {
      category: 'Product & Project Leadership',
      roles: [
        'Product Manager',
        'Technical Product Manager',
        'Associate Product Manager',
        'Project Manager',
        'Program Manager',
        'Scrum Master / Agile Coach',
        'Product Owner',
        'PMO Lead',
      ],
    },
    {
      category: 'Finance, Accounting & Tax',
      roles: [
        'Chartered Accountant (ICAN / ACCA)',
        'Financial Controller',
        'FinOps Specialist',
        'Payroll & Tax Compliance Specialist',
        'Bookkeeper / AP-AR Specialist',
        'Financial Analyst (FP&A)',
        'Internal Audit & Risk Analyst',
        'Treasury & Cashflow Analyst',
      ],
    },
    {
      category: 'Operations & People',
      roles: [
        'Business Operations Manager',
        'Chief of Staff',
        'Procurement & Vendor Ops',
        'Supply Chain & Logistics Coordinator',
        'Revenue Operations (RevOps)',
        'People Ops / HR Generalist',
        'Technical Recruiter / Talent Partner',
        'Training & L&D Specialist',
      ],
    },
    {
      category: 'Customer, Sales & Growth',
      roles: [
        'Customer Success Manager',
        'Customer Support / CX Lead',
        'Technical Account Manager',
        'Sales Development Rep (SDR / BDR)',
        'Account Executive (B2B SaaS)',
        'Partnerships & BD Manager',
        'Growth Marketer',
        'Performance / Paid Ads Specialist',
        'Content & SEO Strategist',
        'Social Media & Community Manager',
      ],
    },
    {
      category: 'Legal & Executive Admin',
      roles: [
        'Legal & Compliance Counsel',
        'Contract & IP Administrator',
        'Executive Assistant / Virtual Ops',
        'Data Entry & Back-Office Specialist',
      ],
    },
  ],
};

export const SECTOR_LIST: string[] = [
  'Fintech & Payments',
  'SaaS & AI',
  'Banking & Audit',
  'Energy & Climate',
  'E-Commerce & Retail',
  'Healthcare & Biotech',
  'Logistics & Supply Chain',
  'Telecoms',
  'EdTech',
  'PropTech / Real Estate',
  'Media & Creator',
  'GovTech / NGO',
  'Manufacturing',
  'Consulting / Agency',
];

export const AFRICAN_COUNTRIES = [
  { name: 'Nigeria', dial: '+234', flag: '🇳🇬', tz: 'WAT (UTC+1)' },
  { name: 'Ghana', dial: '+233', flag: '🇬🇭', tz: 'GMT (UTC+0)' },
  { name: 'Kenya', dial: '+254', flag: '🇰🇪', tz: 'EAT (UTC+3)' },
  { name: 'South Africa', dial: '+27', flag: '🇿🇦', tz: 'SAST (UTC+2)' },
  { name: 'Rwanda', dial: '+250', flag: '🇷🇼', tz: 'CAT (UTC+2)' },
  { name: 'Egypt', dial: '+20', flag: '🇪🇬', tz: 'EET (UTC+2)' },
  { name: 'Uganda', dial: '+256', flag: '🇺🇬', tz: 'EAT (UTC+3)' },
  { name: 'Cameroon', dial: '+237', flag: '🇨🇲', tz: 'WAT (UTC+1)' },
];
