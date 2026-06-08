export interface SignupResult {
  position: number;
  referralCode: string;
}

const BASE = (import.meta.env.VITE_API_URL as string | undefined) ?? '';

export async function signupWaitlist(email: string, ref?: string): Promise<SignupResult> {
  if (!BASE) {
    await new Promise(r => setTimeout(r, 950));
    return {
      position: 4000 + Math.floor(Math.random() * 800),
      referralCode: Math.random().toString(36).slice(2, 8),
    };
  }
  const body: Record<string, string> = { email };
  if (ref) body.ref = ref;
  const res = await fetch(`${BASE}/api/waitlist`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const data = await res.json().catch(() => ({})) as { message?: string };
    throw new Error(data.message ?? `Request failed (${res.status})`);
  }
  return res.json() as Promise<SignupResult>;
}

export async function fetchReferralCount(code: string): Promise<number> {
  if (!BASE) return 0;
  try {
    const res = await fetch(`${BASE}/api/referrals/${code}`);
    if (!res.ok) return 0;
    const data = await res.json() as { count: number };
    return data.count ?? 0;
  } catch {
    return 0;
  }
}

export async function fetchCount(): Promise<number | null> {
  if (!BASE) return null;
  try {
    const res = await fetch(`${BASE}/api/count`);
    if (!res.ok) return null;
    const data = await res.json() as { count: number };
    return data.count;
  } catch {
    return null;
  }
}
