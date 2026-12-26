import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';
import { SUPABASE_URL, SUPABASE_ANON_KEY, isSupabaseConfigured } from './config.js';
export const supabaseReady = isSupabaseConfigured;
export const supabase = isSupabaseConfigured ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;
export function requireSupabase(){ if(!supabase){ throw new Error('Supabase is not configured yet. Add your project URL and anon key in js/config.js.'); } return supabase; }
