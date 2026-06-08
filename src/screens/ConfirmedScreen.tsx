import { useState } from 'react';
import {
  RZ, FONT_UI, FONT_DISPLAY, hexA, fmt,
  Canvas, TopBar, BearMark, Mark, Scribble,
  RPrimaryButton,
} from '../brand';
import { track } from '../analytics';

interface ConfirmedScreenProps {
  email: string;
  position: number;
  referralCode: string;
  onContinue: () => void;
}
export function ConfirmedScreen({ email, position, referralCode, onContinue }: ConfirmedScreenProps) {
  const [copied, setCopied] = useState(false);
  const refUrl = `${window.location.origin}/r/${referralCode}`;

  return (
    <Canvas>
      <TopBar />
      <div style={{ marginTop: 6, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
        <Scribble size={24} color={RZ.spark} style={{ transform: 'rotate(-2deg)' }}>
          you're in! 🎉
        </Scribble>

        <div style={{ position: 'relative', marginTop: 8 }}>
          <BearMark size={86} />
          <div style={{
            position: 'absolute', right: -4, bottom: 0, width: 32, height: 32,
            borderRadius: 999, background: RZ.good,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            border: `3px solid ${RZ.bg}`,
          }}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
              <path d="M5 13l4 4L19 7" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>

        <h1 style={{
          margin: '18px 0 0', fontFamily: FONT_DISPLAY,
          fontWeight: 800, fontSize: 30, letterSpacing: '-0.035em',
          lineHeight: 1.05, whiteSpace: 'nowrap',
        }}>
          You're on the list.
        </h1>
        <p style={{ margin: '11px 0 0', fontSize: 15.5, color: RZ.muted, lineHeight: 1.5,
          maxWidth: 300, fontFamily: FONT_UI, fontWeight: 500 }}>
          We saved your spot. We'll email{' '}
          <span style={{ color: RZ.text, fontWeight: 700 }}>{email || 'you'}</span>{' '}
          the second Rizzly goes live.
        </p>
      </div>

      {/* spot number */}
      <div style={{
        marginTop: 22, background: RZ.surface, border: `1px solid ${RZ.line}`,
        borderRadius: 18, padding: '18px', textAlign: 'center',
        boxShadow: '0 4px 0 rgba(44,24,32,0.05)',
      }}>
        <span style={{ fontFamily: FONT_UI, fontSize: 11, fontWeight: 800,
          letterSpacing: '0.1em', color: RZ.faint, textTransform: 'uppercase' }}>
          Your spot in line
        </span>
        <div style={{
          fontFamily: FONT_DISPLAY, fontWeight: 800,
          fontSize: 46, color: RZ.accentDeep, lineHeight: 1, marginTop: 6,
          fontVariantNumeric: 'tabular-nums',
        }}>
          #{fmt(position)}
        </div>
      </div>

      {/* referral nudge */}
      <div style={{
        marginTop: 12, background: RZ.accentTint, border: `1.5px solid ${RZ.accentBorder}`,
        borderRadius: 18, padding: 16,
      }}>
        <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 17 }}>
          Skip the line ❤️‍🔥
        </div>
        <p style={{ margin: '6px 0 13px', fontSize: 14, fontFamily: FONT_UI,
          fontWeight: 500, color: RZ.muted, lineHeight: 1.45 }}>
          Invite 3 friends and jump <Mark>1,000 spots</Mark> toward day-one access.
        </p>
        <div style={{ display: 'flex', gap: 8 }}>
          <div style={{
            flex: 1, background: RZ.surface, border: `1px solid ${RZ.line}`,
            borderRadius: 11, padding: '11px 13px',
            fontFamily: FONT_UI, fontSize: 13, fontWeight: 600,
            color: RZ.muted, overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis',
          }}>
            {refUrl}
          </div>
          <button onClick={() => {
            navigator.clipboard?.writeText(refUrl).catch(() => {});
            setCopied(true);
            track('referral_copy', { source: 'confirmed_screen' });
            setTimeout(() => setCopied(false), 1600);
          }} style={{
            cursor: 'pointer',
            background: copied ? hexA(RZ.good, 0.16) : RZ.accent,
            color: copied ? RZ.good : RZ.onAccent,
            border: 'none', borderRadius: 11, padding: '0 16px',
            fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 14,
            boxShadow: copied ? 'none' : `0 3px 0 ${RZ.shadow}`,
          }}>{copied ? 'Copied' : 'Copy'}</button>
        </div>
      </div>

      <div style={{ marginTop: 18 }}>
        <RPrimaryButton onClick={onContinue}>Try a reply right now →</RPrimaryButton>
      </div>
      <p style={{ margin: '10px 0 0', textAlign: 'center', fontFamily: FONT_UI,
        fontSize: 12.5, fontWeight: 600, color: RZ.faint }}>
        See it work before launch — no card needed
      </p>
    </Canvas>
  );
}
