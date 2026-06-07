import { useState } from 'react';
import { signupWaitlist } from '../api';
import { track } from '../analytics';
import { supabase, supabaseEnabled } from '../supabase';

export type WaitlistStatus =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; email: string; position: number; referralCode: string }
  | { status: 'check_email'; email: string }
  | { status: 'error'; message: string };

export function useWaitlist() {
  const [ws, setWs] = useState<WaitlistStatus>({ status: 'idle' });

  const submit = async (email: string) => {
    if (ws.status === 'loading') return;
    setWs({ status: 'loading' });
    track('email_submit_attempt');
    try {
      if (supabaseEnabled && supabase) {
        // Passwordless auth: creates the user (if new) and emails a magic link.
        const { error } = await supabase.auth.signInWithOtp({
          email,
          options: { emailRedirectTo: window.location.origin },
        });
        if (error) throw new Error(error.message);
        setWs({ status: 'check_email', email });
        track('email_submit_success', { method: 'supabase_otp' });
        return;
      }

      // Fallback: simulated/legacy backend waitlist.
      const result = await signupWaitlist(email);
      setWs({ status: 'success', email, ...result });
      track('email_submit_success', { position: result.position });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Something went wrong. Try again.';
      setWs({ status: 'error', message });
      track('email_submit_error', { error: message });
    }
  };

  return { ws, submit };
}
