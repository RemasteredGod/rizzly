import { useState } from 'react';
import { signupWaitlist } from '../api';
import { track } from '../analytics';

export type WaitlistStatus =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; email: string; position: number; referralCode: string }
  | { status: 'error'; message: string };

export function useWaitlist() {
  const [ws, setWs] = useState<WaitlistStatus>({ status: 'idle' });

  const submit = async (email: string, ref?: string) => {
    if (ws.status === 'loading') return;
    setWs({ status: 'loading' });
    track('email_submit_attempt');
    try {
      const result = await signupWaitlist(email, ref);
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
