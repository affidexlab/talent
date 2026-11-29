import React, { createContext, useContext, useEffect, useState } from 'react';
import { TrackType } from '../constants/roles';
import { supabase } from '../lib/supabase';

export interface CredentialItem {
  id: string;
  title: string;
  issuer: string;
  fileName: string;
  fileUrl?: string;
  verified: boolean;
}

export interface EmployerMatch {
  id: string;
  clientLabel: string;
  clientLocation: string;
  roleTitle: string;
  compensationRange: string;
  matchPercentage: number;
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
  cvFileUrl: string;
  credentials: CredentialItem[];
  vettingStatus: 'Applied' | 'Screening' | 'Vetted' | 'Placed';
  availableForMatching: boolean;
  pushAlerts: boolean;
  whatsappAlerts: boolean;
  emailAlerts: boolean;
}

export interface AuthResult {
  ok: boolean;
  error?: string;
  needsVerification?: boolean;
}

interface TalentContextValue {
  profile: TalentProfile;
  matches: EmployerMatch[];
  isAuthenticated: boolean;
  isLoadingSession: boolean;
  showQuickTour: boolean;
  setShowQuickTour: (v: boolean) => void;
  updateProfile: (patch: Partial<TalentProfile>) => void;
  addCredential: (item: CredentialItem) => Promise<void>;
  signUpWithEmail: (email: string, password: string) => Promise<AuthResult>;
  verifySignupOtp: (email: string, token: string) => Promise<AuthResult>;
  resendSignupOtp: (email: string) => Promise<AuthResult>;
  signInWithPassword: (email: string, password: string) => Promise<AuthResult>;
  sendPasswordReset: (email: string) => Promise<AuthResult>;
  verifyRecoveryAndReset: (email: string, token: string, newPassword: string) => Promise<AuthResult>;
  saveFullProfile: () => Promise<AuthResult>;
  respondToMatch: (id: string, response: 'Accepted' | 'Declined') => Promise<void>;
  signOut: () => Promise<void>;
}

const EMPTY_PROFILE: TalentProfile = {
  fullName: '',
  email: '',
  countryCode: '+234',
  phoneNumber: '',
  country: 'Nigeria',
  city: '',
  timezone: 'WAT (UTC+1)',
  track: 'Tech & Engineering',
  primaryRole: '',
  openToRoles: [],
  sectorsWorked: [],
  professionalSummary: '',
  linkedinUrl: '',
  portfolioUrl: '',
  cvFileName: '',
  cvFileUrl: '',
  credentials: [],
  vettingStatus: 'Applied',
  availableForMatching: true,
  pushAlerts: true,
  whatsappAlerts: true,
  emailAlerts: true,
};

const TalentContext = createContext<TalentContextValue | undefined>(undefined);

export const TalentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [profile, setProfile] = useState<TalentProfile>(EMPTY_PROFILE);
  const [matches, setMatches] = useState<EmployerMatch[]>([]);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoadingSession, setIsLoadingSession] = useState(true);
  const [showQuickTour, setShowQuickTour] = useState(false);

  const loadUserData = async (userId: string, userEmail?: string, metaFullName?: string) => {
    if (!supabase) return;
    const { data: row } = await supabase
      .from('talent_profiles')
      .select('*')
      .eq('id', userId)
      .maybeSingle();

    const { data: creds } = await supabase
      .from('talent_credentials')
      .select('*')
      .eq('talent_id', userId)
      .order('created_at', { ascending: false });

    const { data: matchRows } = await supabase
      .from('employer_matches')
      .select('*')
      .eq('talent_id', userId)
      .order('created_at', { ascending: false });

    if (row) {
      setProfile((prev) => ({
        fullName: row.full_name || metaFullName || prev.fullName || '',
        email: row.email || userEmail || prev.email || '',
        countryCode: row.country_code || prev.countryCode || '+234',
        phoneNumber: row.phone_number || prev.phoneNumber || '',
        country: row.country || prev.country || 'Nigeria',
        city: row.city || prev.city || '',
        timezone: row.timezone || prev.timezone || 'WAT (UTC+1)',
        track: (row.track as TrackType) || prev.track || 'Tech & Engineering',
        primaryRole: row.primary_role || prev.primaryRole || '',
        openToRoles: row.open_to_roles || prev.openToRoles || [],
        sectorsWorked: row.sectors_worked || prev.sectorsWorked || [],
        professionalSummary: row.professional_summary || prev.professionalSummary || '',
        linkedinUrl: row.linkedin_url || prev.linkedinUrl || '',
        portfolioUrl: row.portfolio_url || prev.portfolioUrl || '',
        cvFileName: row.cv_file_name || prev.cvFileName || '',
        cvFileUrl: row.cv_file_url || prev.cvFileUrl || '',
        credentials: (creds || []).map((c: any) => ({
          id: c.id,
          title: c.title,
          issuer: c.issuer || '',
          fileName: c.file_name,
          fileUrl: c.file_url,
          verified: Boolean(c.verified),
        })),
        vettingStatus: row.vetting_status || 'Applied',
        availableForMatching: row.available_for_matching ?? true,
        pushAlerts: row.push_alerts ?? true,
        whatsappAlerts: row.whatsapp_alerts ?? true,
        emailAlerts: row.email_alerts ?? true,
      }));
    } else {
      setProfile((prev) => ({
        ...prev,
        fullName: prev.fullName || metaFullName || '',
        email: prev.email || userEmail || '',
      }));
    }

    setMatches(
      (matchRows || []).map((m: any) => ({
        id: m.id,
        clientLabel: m.client_label,
        clientLocation: m.client_location,
        roleTitle: m.role_title,
        compensationRange: m.compensation_range,
        matchPercentage: m.match_percentage,
        roleBrief: m.role_brief || '',
        response: m.talent_response || 'Pending',
      }))
    );
  };

  useEffect(() => {
    let mounted = true;
    const init = async () => {
      if (!supabase) {
        if (mounted) setIsLoadingSession(false);
        return;
      }
      const { data } = await supabase.auth.getSession();
      if (data.session?.user && mounted) {
        await loadUserData(
          data.session.user.id,
          data.session.user.email,
          data.session.user.user_metadata?.full_name
        );
        setIsAuthenticated(true);
      }
      if (mounted) setIsLoadingSession(false);
    };
    init();

    if (!supabase) return;
    const { data: sub } = supabase.auth.onAuthStateChange(async (_event, session) => {
      if (session?.user) {
        await loadUserData(
          session.user.id,
          session.user.email,
          session.user.user_metadata?.full_name
        );
      } else {
        setIsAuthenticated(false);
        setProfile(EMPTY_PROFILE);
        setMatches([]);
      }
    });

    return () => {
      mounted = false;
      sub.subscription.unsubscribe();
    };
  }, []);

  const updateProfile = (patch: Partial<TalentProfile>) => {
    setProfile((prev) => ({ ...prev, ...patch }));
  };

  const signUpWithEmail = async (email: string, password: string): Promise<AuthResult> => {
    if (!supabase) return { ok: false, error: 'Authentication service is not configured.' };
    const cleanEmail = email.trim().toLowerCase();
    const { data, error } = await supabase.auth.signUp({
      email: cleanEmail,
      password,
      options: {
        data: {
          full_name: profile.fullName.trim(),
          phone: `${profile.countryCode}${profile.phoneNumber.trim()}`,
        },
      },
    });
    if (error) return { ok: false, error: error.message };
    updateProfile({ email: cleanEmail });
    // If email confirmation is enabled on Supabase, session will be null until OTP is verified
    return { ok: true, needsVerification: !data.session };
  };

  const verifySignupOtp = async (email: string, token: string): Promise<AuthResult> => {
    if (!supabase) return { ok: false, error: 'Authentication service is not configured.' };
    const { data, error } = await supabase.auth.verifyOtp({
      email: email.trim().toLowerCase(),
      token: token.trim(),
      type: 'signup',
    });
    if (error) return { ok: false, error: error.message };
    if (!data.session) return { ok: false, error: 'Verification failed. Please request a new code.' };
    return { ok: true };
  };

  const resendSignupOtp = async (email: string): Promise<AuthResult> => {
    if (!supabase) return { ok: false, error: 'Authentication service is not configured.' };
    const { error } = await supabase.auth.resend({
      type: 'signup',
      email: email.trim().toLowerCase(),
    });
    if (error) return { ok: false, error: error.message };
    return { ok: true };
  };

  const signInWithPassword = async (email: string, password: string): Promise<AuthResult> => {
    if (!supabase) return { ok: false, error: 'Authentication service is not configured.' };
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !password) {
      return { ok: false, error: 'Please enter both your email address and password.' };
    }
    const { data, error } = await supabase.auth.signInWithPassword({
      email: cleanEmail,
      password,
    });
    if (error) return { ok: false, error: error.message };
    if (!data.session?.user) return { ok: false, error: 'Unable to start session.' };
    await loadUserData(
      data.session.user.id,
      data.session.user.email,
      data.session.user.user_metadata?.full_name
    );
    setIsAuthenticated(true);
    return { ok: true };
  };

  const sendPasswordReset = async (email: string): Promise<AuthResult> => {
    if (!supabase) return { ok: false, error: 'Authentication service is not configured.' };
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim().toLowerCase());
    if (error) return { ok: false, error: error.message };
    return { ok: true };
  };

  const verifyRecoveryAndReset = async (
    email: string,
    token: string,
    newPassword: string
  ): Promise<AuthResult> => {
    if (!supabase) return { ok: false, error: 'Authentication service is not configured.' };
    const { error: verifyErr } = await supabase.auth.verifyOtp({
      email: email.trim().toLowerCase(),
      token: token.trim(),
      type: 'recovery',
    });
    if (verifyErr) return { ok: false, error: verifyErr.message };

    const { error: updateErr } = await supabase.auth.updateUser({ password: newPassword });
    if (updateErr) return { ok: false, error: updateErr.message };

    const { data } = await supabase.auth.getUser();
    if (data.user) {
      await loadUserData(data.user.id, data.user.email);
      setIsAuthenticated(true);
    }
    return { ok: true };
  };

  const saveFullProfile = async (): Promise<AuthResult> => {
    if (!supabase) return { ok: false, error: 'Database connection unavailable.' };
    const { data: userData } = await supabase.auth.getUser();
    if (!userData.user) {
      return { ok: false, error: 'Please verify your email and sign in first.' };
    }

    const resolvedName =
      profile.fullName.trim() ||
      (userData.user.user_metadata?.full_name as string) ||
      (profile.email || userData.user.email || '').split('@')[0] ||
      '';

    const { error } = await supabase.from('talent_profiles').upsert({
      id: userData.user.id,
      full_name: resolvedName,
      email: (profile.email || userData.user.email || '').trim().toLowerCase(),
      country_code: profile.countryCode,
      phone_number: profile.phoneNumber.trim(),
      country: profile.country,
      city: profile.city.trim(),
      timezone: profile.timezone,
      track: profile.track,
      primary_role: profile.primaryRole.trim() || profile.openToRoles[0] || 'Professional',
      open_to_roles: profile.openToRoles,
      sectors_worked: profile.sectorsWorked,
      professional_summary: profile.professionalSummary.trim(),
      linkedin_url: profile.linkedinUrl.trim(),
      portfolio_url: profile.portfolioUrl.trim(),
      cv_file_name: profile.cvFileName,
      cv_file_url: profile.cvFileUrl,
      available_for_matching: profile.availableForMatching,
      push_alerts: profile.pushAlerts,
      whatsapp_alerts: profile.whatsappAlerts,
      email_alerts: profile.emailAlerts,
      updated_at: new Date().toISOString(),
    });

    if (error) return { ok: false, error: error.message };
    setShowQuickTour(true);
    setIsAuthenticated(true);
    return { ok: true };
  };

  const addCredential = async (item: CredentialItem) => {
    setProfile((prev) => ({ ...prev, credentials: [item, ...prev.credentials] }));
    if (supabase) {
      const { data: userData } = await supabase.auth.getUser();
      if (userData.user) {
        await supabase.from('talent_credentials').insert({
          talent_id: userData.user.id,
          title: item.title,
          issuer: item.issuer,
          file_name: item.fileName,
          file_url: item.fileUrl || item.fileName,
          verified: false,
        });
      }
    }
  };

  const respondToMatch = async (id: string, response: 'Accepted' | 'Declined') => {
    setMatches((prev) => prev.map((m) => (m.id === id ? { ...m, response } : m)));
    if (supabase) {
      await supabase.from('employer_matches').update({ talent_response: response }).eq('id', id);
    }
  };

  const signOut = async () => {
    if (supabase) await supabase.auth.signOut();
    setIsAuthenticated(false);
    setProfile(EMPTY_PROFILE);
    setMatches([]);
  };

  return (
    <TalentContext.Provider
      value={{
        profile,
        matches,
        isAuthenticated,
        isLoadingSession,
        showQuickTour,
        setShowQuickTour,
        updateProfile,
        addCredential,
        signUpWithEmail,
        verifySignupOtp,
        resendSignupOtp,
        signInWithPassword,
        sendPasswordReset,
        verifyRecoveryAndReset,
        saveFullProfile,
        respondToMatch,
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
