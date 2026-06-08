import { useState, useEffect, useCallback } from 'react';
import { fetchCount } from '../api';

export function useLiveCount(interval = 30_000): { count: number | null; bump: () => void } {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;
    const load = () =>
      fetchCount().then(n => { if (!cancelled && n != null) setCount(n); });
    load();
    const id = setInterval(load, interval);
    return () => { cancelled = true; clearInterval(id); };
  }, [interval]);

  const bump = useCallback(() => setCount(c => c != null ? c + 1 : c), []);

  return { count, bump };
}
