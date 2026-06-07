import { useEffect, useState } from 'react';
import type { Session, User } from '@supabase/supabase-js';
import { supabase } from '../supabase';

interface AuthState {
  session: Session | null;
  user: User | null;
  loading: boolean;
  signOut: () => Promise<void>;
}

/**
 * Tracks the Supabase auth session. When a user clicks the magic link in their
 * email, supabase-js picks up the token from the URL and fires onAuthStateChange,
 * so `user` becomes populated automatically.
 */
export function useAuth(): AuthState {
  const [session, setSession] = useState<Session | null>(null);
  // Only "loading" when there's a client to query; otherwise we're immediately settled.
  const [loading, setLoading] = useState(() => Boolean(supabase));

  useEffect(() => {
    if (!supabase) return;

    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setLoading(false);
    });

    const { data: sub } = supabase.auth.onAuthStateChange((_event, s) => {
      setSession(s);
    });

    return () => sub.subscription.unsubscribe();
  }, []);

  const signOut = async () => {
    if (supabase) await supabase.auth.signOut();
  };

  return { session, user: session?.user ?? null, loading, signOut };
}
