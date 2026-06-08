import { useState, useEffect } from 'react';
import type { WaitlistStatus } from '../hooks/useWaitlist';
import { RZ, BearMark, FONT_DISPLAY, fmt } from '../brand';
import { track } from '../analytics';
import { fetchReferralCount } from '../api';

interface SignupFormProps {
  ws: WaitlistStatus;
  onSubmit: (email: string) => void;
  size?: 'normal' | 'large';
  ctaLabel?: string;
}

export function SignupForm({ ws, onSubmit, size = 'normal', ctaLabel = 'Get my early access 🐻' }: SignupFormProps) {
  const [email, setEmail] = useState('');
  const [touched, setTouched] = useState(false);
  const [copied, setCopied] = useState(false);
  const [refCount, setRefCount] = useState(0);

  useEffect(() => {
    if (ws.status !== 'success') return;
    let cancelled = false;
    const poll = () =>
      fetchReferralCount(ws.referralCode).then(n => { if (!cancelled) setRefCount(n); });
    poll();
    const id = setInterval(poll, 15_000);
    return () => { cancelled = true; clearInterval(id); };
  }, [ws.status === 'success' ? ws.referralCode : null]); // eslint-disable-line react-hooks/exhaustive-deps

  const valid = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email);
  const showErr = touched && !valid && ws.status !== 'loading';

  const submit = () => {
    setTouched(true);
    if (!valid) return;
    onSubmit(email);
  };

  if (ws.status === 'success') {
    const refUrl = `${window.location.origin}/r/${ws.referralCode}`;
    return (
      <div className="success-box fade-up">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 999,
            background: RZ.good, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
          }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M5 13l4 4L19 7" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div>
            <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: size === 'large' ? 20 : 17 }}>
              You're on the list!
            </div>
            <div style={{ fontSize: 13, color: RZ.muted, marginTop: 2 }}>
              Spot #{fmt(ws.position)} · We'll email <strong style={{ color: RZ.text }}>{ws.email}</strong> at launch.
            </div>
          </div>
        </div>

        <div>
          <div style={{ fontSize: 12.5, fontWeight: 700, color: RZ.muted, marginBottom: 8, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span>⚡ Skip the line — invite 3 friends, jump to the top spot</span>
            {refCount > 0 && (
              <span style={{
                background: RZ.accentSoft, border: `1px solid ${RZ.accentBorder}`,
                borderRadius: 999, padding: '2px 9px',
                fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 12,
                color: RZ.accentDeep, whiteSpace: 'nowrap', marginLeft: 8,
                animation: 'rzCountUp 0.4s cubic-bezier(.22,.7,.25,1) both',
              }}>
                {refCount} joined 🎉
              </span>
            )}
          </div>
          <div className="success-row">
            <div className="ref-link-box">{refUrl}</div>
            <button
              className={`copy-ref-btn${copied ? ' done' : ''}`}
              onClick={() => {
                navigator.clipboard.writeText(refUrl).catch(() => {});
                setCopied(true);
                track('referral_copy');
                setTimeout(() => setCopied(false), 1800);
              }}
            >
              {copied ? '✓ Copied' : 'Copy'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  const btnClass = `btn-yellow${size === 'large' ? ' lg' : ''}`;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <div className={`email-row${showErr ? ' err' : ''}`}>
        <input
          className="email-input"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="you@email.com"
          value={email}
          onFocus={() => track('email_focus')}
          onChange={e => { setEmail(e.target.value); setTouched(false); }}
          onKeyDown={e => e.key === 'Enter' && submit()}
          disabled={ws.status === 'loading'}
          style={{ fontSize: size === 'large' ? 17 : 16 }}
        />
        <button
          className={btnClass}
          onClick={submit}
          disabled={ws.status === 'loading'}
          style={{ whiteSpace: 'nowrap', opacity: ws.status === 'loading' ? 0.7 : 1 }}
        >
          {ws.status === 'loading' ? (
            <span style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
              <BearMark size={18} style={{ animation: 'rzpulse 1s ease-in-out infinite' }} />
              Joining…
            </span>
          ) : ctaLabel}
        </button>
      </div>

      {showErr && (
        <div style={{ fontSize: 12.5, color: RZ.spark, fontWeight: 600, paddingLeft: 4 }}>
          Enter a valid email address.
        </div>
      )}
      {ws.status === 'error' && (
        <div style={{ fontSize: 12.5, color: RZ.spark, fontWeight: 600, paddingLeft: 4 }}>
          {ws.message}
        </div>
      )}

      <p className="trust-line">
        Free to join · No spam · Unsubscribe anytime
      </p>
    </div>
  );
}
