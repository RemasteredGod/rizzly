import { useState } from 'react';
import {
  RZ, FONT_UI, FONT_DISPLAY, hexA, fmt,
  Canvas, TopBar, BearMark, Mark, Scribble,
  RPrimaryButton,
} from '../brand';

interface ConfirmedScreenProps {
  email: string;
  onContinue: () => void;
}
export function ConfirmedScreen({ email, onContinue }: ConfirmedScreenProps) {
  const [pos] = useState(() => 4000 + Math.floor(Math.random() * 600));
  const [copied, setCopied] = useState(false);

  return (
    <Canvas>
      <TopBar />
      <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
        <Scribble size={24} color={RZ.spark} style={{ transform: 'rotate(-2deg)' }}>
          you're in! 🎉
        </Scribble>

        <div style={{ position: 'relative', marginTop: 8 }}>
          <BearMark size={92} />
          <div style={{
            position: 'absolute', right: -6, bottom: -2, width: 34, height: 34,
            borderRadius: 999, background: RZ.good,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            border: `3px solid ${RZ.bg}`,
          }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M5 13l4 4L19 7" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>

        <h1 style={{
          margin: '20px 0 0', fontFamily: FONT_DISPLAY,
          fontWeight: 800, fontSize: 30, letterSpacing: '-0.035em',
          lineHeight: 1.05, whiteSpace: 'nowrap',
        }}>
          You're on the list.
        </h1>
        <p style={{ margin: '12px 0 0', fontSize: 15.5, color: RZ.muted, lineHeight: 1.5,
          maxWidth: 305, fontFamily: FONT_UI, fontWeight: 500 }}>
          We saved your spot. We'll email{' '}
          <span style={{ color: RZ.text, fontWeight: 700 }}>{email || 'you'}</span>{' '}
          the second Rizzly goes live.
        </p>
      </div>

      <div style={{
        marginTop: 24, background: RZ.surface, border: `1px solid ${RZ.line}`,
        borderRadius: 18, padding: '20px 18px', textAlign: 'center',
        boxShadow: '0 4px 0 rgba(31,27,22,0.05)',
      }}>
        <span style={{ fontFamily: FONT_UI, fontSize: 11, fontWeight: 800,
          letterSpacing: '0.1em', color: RZ.faint, textTransform: 'uppercase' }}>
          Your spot in line
        </span>
        <div style={{
          fontFamily: FONT_DISPLAY, fontWeight: 800,
          fontSize: 48, color: RZ.accentDeep, lineHeight: 1, marginTop: 6,
          fontVariantNumeric: 'tabular-nums',
        }}>
          #{fmt(pos)}
        </div>
      </div>

      <div style={{
        marginTop: 14, background: RZ.accentTint,
        border: `1.5px solid ${RZ.accentBorder}`,
        borderRadius: 18, padding: 18,
      }}>
        <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 17 }}>
          Skip the line ⚡
        </div>
        <p style={{ margin: '6px 0 14px', fontSize: 14, fontFamily: FONT_UI,
          fontWeight: 500, color: RZ.muted, lineHeight: 1.45 }}>
          Invite 3 friends and jump <Mark>to the top spot</Mark> toward day-one access.
        </p>
        <div style={{ display: 'flex', gap: 8 }}>
          <div style={{
            flex: 1, background: RZ.surface, border: `1px solid ${RZ.line}`,
            borderRadius: 11, padding: '11px 13px',
            fontFamily: FONT_UI, fontSize: 13, fontWeight: 600,
            color: RZ.muted, overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis',
          }}>
            rizzly.app/r/m4x9k
          </div>
          <button onClick={() => { setCopied(true); setTimeout(() => setCopied(false), 1600); }} style={{
            cursor: 'pointer',
            background: copied ? hexA(RZ.good, 0.16) : RZ.accent,
            color: copied ? RZ.good : RZ.onAccent,
            border: 'none', borderRadius: 11, padding: '0 16px',
            fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 14,
            boxShadow: copied ? 'none' : `0 3px 0 ${RZ.shadow}`,
          }}>{copied ? 'Copied' : 'Copy'}</button>
        </div>
      </div>

      <div style={{ marginTop: 22 }}>
        <RPrimaryButton onClick={onContinue}>See how Rizzly works →</RPrimaryButton>
      </div>
      <p style={{ margin: '11px 0 0', textAlign: 'center', fontFamily: FONT_UI,
        fontSize: 12.5, fontWeight: 600, color: RZ.faint }}>
        Try one reply free — no card needed
      </p>
    </Canvas>
  );
}
