import { useState, useEffect } from 'react';
import { fetchCount } from '../api';

export function useLiveCount(interval = 30_000): number | null {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;
    const load = () =>
      fetchCount().then(n => { if (!cancelled && n != null) setCount(n); });
    load();
    const id = setInterval(load, interval);
    return () => { cancelled = true; clearInterval(id); };
  }, [interval]);

  return count;
}
