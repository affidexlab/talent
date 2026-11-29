import React, { createContext, useContext, useState } from 'react';
import { TrackType } from '../constants/roles';
import { isSupabaseConfigured, supabase } from '../lib/supabase';

export interface CredentialItem {
  id: string;
  title: string;
  issuer: string;
  fileName: string;
  verified: boolean;
}

export interface EmployerMatch {
  id: string;
  clientLabel: string;
  clientLocation: string;
  roleTitle: string;
  compensationRange: string;
  matchPercentage: number;
  tags: string[];
  roleBrief: string;
  response: 'Pending' | 'Accepted' | 'Declined';
}

export interface TalentProfile {
  fullName: string;
  email: string;
  countryCode: string;
  phoneNumber: string;
  country: string;
  city: string;
  timezone: string;
  track: TrackType;
  primaryRole: string;
  openToRoles: string[];
  sectorsWorked: string[];
  professionalSummary: string;
  linkedinUrl: string;
  portfolioUrl: string;
  cvFileName: string;
  credentials: CredentialItem[];
  vettingStatus: 'Applied' | 'Screening' | 'Vetted';
  availableForMatching: boolean;
  pushAlerts: boolean;
  whatsappAlerts: boolean;
  emailAlerts: boolean;
}

interface TalentContextValue {
  profile: TalentProfile;
  matches: EmployerMatch[];
  isAuthenticated: boolean;
  updateProfile: (patch: Partial<TalentProfile>) => void;
  addCredential: (item: CredentialItem) => void;
  respondToMatch: (id: string, response: 'Accepted' | 'Declined') => void;
  completeRegistration: () => Promise<void>;
  signIn: (identifier: string) => Promise<void>;
  signOut: () => void;
}

const DEFAULT_PROFILE: TalentProfile = {
  fullName: 'Chinedu Okafor',
  email: 'chinedu.okafor@example.com',
  countryCode: '+234',
  phoneNumber: '803 456 7890',
  country: 'Nigeria',
  city: 'Lagos',
  timezone: 'WAT (UTC+1)',
  track: 'Tech & Engineering',
  primaryRole: 'Senior Python / AI Engineer',
  openToRoles: ['Backend Engineer', 'AI / LLM Engineer', 'API & Integration Engineer'],
  sectorsWorked: ['Fintech & Payments', 'SaaS & AI'],
  professionalSummary:
    'Senior Python & FastAPI engineer with 6+ years building high-throughput fintech APIs, LLM workflows, and cloud microservices on Azure & AWS.',
  linkedinUrl: 'https://linkedin.com/in/chinedu-okafor',
  portfolioUrl: 'https://github.com/chinedu-okafor',
  cvFileName: 'Chinedu_Okafor_CV_2026.pdf',
  credentials: [
    {
      id: 'cred-1',
      title: 'Microsoft Azure AI Engineer Associate',
      issuer: 'Microsoft',
      fileName: 'Azure_AI_Cert.pdf',
      verified: true,
    },
    {
      id: 'cred-2',
      title: 'B.Sc. Computer Science',
      issuer: 'University of Lagos',
      fileName: 'UNILAG_Degree.pdf',
      verified: true,
    },
  ],
  vettingStatus: 'Vetted',
  availableForMatching: true,
  pushAlerts: true,
  whatsappAlerts: true,
  emailAlerts: true,
};

const DEFAULT_MATCHES: EmployerMatch[] = [
  {
    id: 'match-1',
    clientLabel: 'UK Seed AI Startup ($4.7M backed)',
    clientLocation: '🇬🇧 London · 0–1hr WAT Overlap',
    roleTitle: 'Senior Python / AI Engineer',
    compensationRange: '$3,200 – $4,000/mo',
    matchPercentage: 96,
    tags: ['Full-Time EOR', 'Paid in USD/GBP', 'NTA 2025 Compliant'],
    roleBrief:
      'Build autonomous diligence workflows and LLM evaluation pipelines alongside a London-based CTO.',
    response: 'Pending',
  },
  {
    id: 'match-2',
    clientLabel: 'German Series A Fintech (€18M backed)',
    clientLocation: '🇩🇪 Berlin · Exact UTC+1 Overlap',
    roleTitle: 'Backend & API Integration Engineer',
    compensationRange: '€2,800 – €3,500/mo',
    matchPercentage: 91,
    tags: ['Full-Time EOR', 'EUR Payroll', 'Remote Nigeria'],
    roleBrief:
      'Scale financial API connectors and automated reconciliation pipelines for European SMEs.',
    response: 'Pending',
  },
];

const TalentContext = createContext<TalentContextValue | undefined>(undefined);

export const TalentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [profile, setProfile] = useState<TalentProfile>(DEFAULT_PROFILE);
  const [matches, setMatches] = useState<EmployerMatch[]>(DEFAULT_MATCHES);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const updateProfile = (patch: Partial<TalentProfile>) => {
    setProfile((prev) => ({ ...prev, ...patch }));
  };

  const addCredential = (item: CredentialItem) => {
    setProfile((prev) => ({ ...prev, credentials: [item, ...prev.credentials] }));
  };

  const respondToMatch = (id: string, response: 'Accepted' | 'Declined') => {
    setMatches((prev) => prev.map((m) => (m.id === id ? { ...m, response } : m)));
  };

  const completeRegistration = async () => {
    if (isSupabaseConfigured && supabase) {
      const { data: userData } = await supabase.auth.getUser();
      if (userData?.user) {
        await supabase.from('talent_profiles').upsert({
          id: userData.user.id,
          full_name: profile.fullName,
          email: profile.email,
          country_code: profile.countryCode,
          phone_number: profile.phoneNumber,
          country: profile.country,
          city: profile.city,
          timezone: profile.timezone,
          track: profile.track,
          primary_role: profile.primaryRole,
          open_to_roles: profile.openToRoles,
          sectors_worked: profile.sectorsWorked,
          professional_summary: profile.professionalSummary,
          linkedin_url: profile.linkedinUrl,
          portfolio_url: profile.portfolioUrl,
          cv_file_name: profile.cvFileName,
        });
      }
    }
    setIsAuthenticated(true);
  };

  const signIn = async (identifier: string) => {
    if (identifier.includes('@')) {
      setProfile((prev) => ({ ...prev, email: identifier }));
    }
    setIsAuthenticated(true);
  };

  const signOut = () => {
    setIsAuthenticated(false);
  };

  return (
    <TalentContext.Provider
      value={{
        profile,
        matches,
        isAuthenticated,
        updateProfile,
        addCredential,
        respondToMatch,
        completeRegistration,
        signIn,
        signOut,
      }}
    >
      {children}
    </TalentContext.Provider>
  );
};

export const useTalent = () => {
  const ctx = useContext(TalentContext);
  if (!ctx) throw new Error('useTalent must be used inside TalentProvider');
  return ctx;
};
