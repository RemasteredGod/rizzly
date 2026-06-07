import { useState, useEffect } from 'react';

const STORAGE_KEY = 'rz_spots';
const INITIAL = 742;

function getInitial(): number {
  try {
    const saved = sessionStorage.getItem(STORAGE_KEY);
    return saved ? parseInt(saved, 10) : INITIAL;
  } catch {
    return INITIAL;
  }
}

/**
 * Simulates a live spot counter ticking down.
 * In production: replace useEffect body with a Supabase real-time subscription
 * to a `founding_spots` table that stores the current count.
 *
 * Supabase shape:
 *   SELECT remaining FROM founding_spots LIMIT 1;
 *   supabase.channel('spots').on('postgres_changes', ..., (p) => setSpots(p.new.remaining))
 */
export function useSpotCounter() {
  const [spots, setSpots] = useState(getInitial);

  useEffect(() => {
    const tick = () => {
      setSpots(s => {
        const next = Math.max(0, s - 1);
        try { sessionStorage.setItem(STORAGE_KEY, String(next)); } catch { /* ignore */ }
        return next;
      });
    };

    // Tick every 15-45 seconds to simulate organic demand
    let timeout: ReturnType<typeof setTimeout>;
    const schedule = () => {
      const delay = 15000 + Math.random() * 30000;
      timeout = setTimeout(() => { tick(); schedule(); }, delay);
    };
    schedule();
    return () => clearTimeout(timeout);
  }, []);

  return spots;
}
