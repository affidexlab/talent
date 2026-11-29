import { createClient } from '@supabase/supabase-js';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

export const isAdminSupabaseReady = Boolean(url && anon && !url.includes('your-project-id'));
export const supabase = isAdminSupabaseReady ? createClient(url, anon) : null;
