import { useState } from 'react';
import type { WaitlistStatus } from '../hooks/useWaitlist';
import { RZ, BearMark, FONT_DISPLAY, fmt } from '../brand';
import { track } from '../analytics';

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
          <div style={{ fontSize: 12.5, fontWeight: 700, color: RZ.muted, marginBottom: 8 }}>
            ⚡ Skip the line — invite 3 friends, jump 1,000 spots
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
          <button
            className="btn-yellow full"
            style={{ marginTop: 10 }}
            onClick={async () => {
              track('referral_share');
              const shareData: ShareData = {
                title: 'Rizzly',
                text: 'I just joined the Rizzly waitlist 🐻 skip the line with my link:',
                url: refUrl,
              };
              try {
                if (navigator.share) {
                  await navigator.share(shareData);
                } else {
                  navigator.clipboard.writeText(refUrl).catch(() => {});
                  setCopied(true);
                  setTimeout(() => setCopied(false), 1800);
                }
              } catch {
                /* user cancelled — no-op */
              }
            }}
          >
            Share my link 📲
          </button>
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
