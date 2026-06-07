import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
// Supabase's newer publishable key (sb_publishable_...) or legacy anon key both work as the client key.
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined;

/** True when Supabase env vars are present, so the app can gracefully fall back otherwise. */
export const supabaseEnabled = Boolean(url && key);

/**
 * Shared Supabase client. `null` when env vars are absent (e.g. local dev without a .env),
 * which lets callers fall back to the simulated flow instead of crashing.
 */
export const supabase: SupabaseClient | null = supabaseEnabled
  ? createClient(url!, key!, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        // Magic-link tokens arrive in the URL hash after the user clicks the email link.
        detectSessionInUrl: true,
      },
    })
  : null;
