import { useState } from 'react';
import {
  RZ, FONT_UI, FONT_DISPLAY, FONT_HAND, hexA,
  Canvas, BearMark, Wordmark, Mark, RPill, RPrimaryButton,
} from '../brand';

const REPORT = {
  score: 89,
  grade: 'A-',
  title: 'Smooth Operator',
  quote: 'smooth. dangerously smooth.',
  stats: [
    { label: 'Opener',     value: 84 },
    { label: 'Wit',        value: 95 },
    { label: 'Confidence', value: 85 },
    { label: 'Timing',     value: 90 },
  ],
};

function ScoreRing({ score }: { score: number }) {
  const size = 196, sw = 16, r = (size - sw) / 2;
  const c = 2 * Math.PI * r;
  const pct = Math.max(0, Math.min(100, score)) / 100;
  return (
    <div style={{ position: 'relative', width: size, height: size, margin: '6px auto 0' }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <defs>
          <linearGradient id="rzRing" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={RZ.accent} />
            <stop offset="100%" stopColor={RZ.accentDeep} />
          </linearGradient>
        </defs>
        <circle cx={size/2} cy={size/2} r={r} fill="none"
          stroke={RZ.accentSoft} strokeWidth={sw} />
        <circle cx={size/2} cy={size/2} r={r} fill="none"
          stroke="url(#rzRing)" strokeWidth={sw} strokeLinecap="round"
          strokeDasharray={`${c * pct} ${c}`} />
      </svg>
      <div style={{
        position: 'absolute', inset: 0,
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      }}>
        <span style={{
          fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 64,
          lineHeight: 0.9, color: RZ.text, letterSpacing: '-0.04em',
        }}>{score}</span>
        <span style={{
          fontFamily: FONT_UI, fontSize: 11.5, fontWeight: 800,
          letterSpacing: '0.12em', color: RZ.faint, textTransform: 'uppercase',
          marginTop: 4, whiteSpace: 'nowrap',
        }}>/ 100 rizz</span>
      </div>
    </div>
  );
}

function StatBar({ label, value }: { label: string; value: number }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
      <span style={{ width: 84, flexShrink: 0, fontFamily: FONT_UI, fontSize: 14, fontWeight: 700, color: RZ.muted }}>
        {label}
      </span>
      <div style={{ flex: 1, height: 11, borderRadius: 999, background: RZ.accentSoft, overflow: 'hidden' }}>
        <div style={{
          width: `${value}%`, height: '100%', borderRadius: 999,
          background: `linear-gradient(90deg, ${RZ.accent}, ${RZ.accentDeep})`,
        }} />
      </div>
      <span style={{
        width: 30, flexShrink: 0, textAlign: 'right',
        fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 16,
        color: RZ.text, fontVariantNumeric: 'tabular-nums',
      }}>{value}</span>
    </div>
  );
}

interface ReportScreenProps {
  onBack: () => void;
  onRestart: () => void;
}
export function ReportScreen({ onBack, onRestart }: ReportScreenProps) {
  const [shared, setShared] = useState(false);

  return (
    <Canvas>
      {/* header */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        paddingTop: 58, paddingBottom: 14,
      }}>
        <button onClick={onBack} style={{
          cursor: 'pointer', background: RZ.surface, border: `1px solid ${RZ.line}`,
          width: 40, height: 40, borderRadius: 12,
          boxShadow: '0 2px 0 rgba(31,27,22,0.06)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <svg width="9" height="16" viewBox="0 0 9 16" fill="none">
            <path d="M7.5 1.5L1.5 8l6 6.5" stroke={RZ.text} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <BearMark size={20} />
          <span style={{ fontFamily: FONT_UI, fontSize: 12, fontWeight: 800,
            letterSpacing: '0.1em', color: RZ.accentDeep, textTransform: 'uppercase' }}>
            Your rizz report
          </span>
        </div>
      </div>

      {/* shareable scorecard */}
      <div style={{
        borderRadius: 24,
        background: 'linear-gradient(180deg, #fffaf0, #fdf4e2)',
        border: `1px solid ${RZ.line}`, padding: '22px 20px 20px',
        boxShadow: '0 4px 0 rgba(31,27,22,0.05), 0 28px 56px -32px rgba(60,45,15,0.45)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
            <BearMark size={26} />
            <Wordmark size={19} />
          </div>
          <RPill>rizz report</RPill>
        </div>

        <ScoreRing score={REPORT.score} />

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 11, marginTop: 18 }}>
          <div style={{
            width: 46, height: 46, borderRadius: 14, flexShrink: 0,
            background: `linear-gradient(180deg, ${RZ.accent}, ${RZ.accentDeep})`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 19, color: RZ.onAccent,
            boxShadow: `0 3px 0 ${RZ.shadow}`,
          }}>{REPORT.grade}</div>
          <span style={{
            fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 22,
            letterSpacing: '-0.03em', color: RZ.accentDeep, whiteSpace: 'nowrap',
          }}>{REPORT.title}</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 24 }}>
          {REPORT.stats.map(s => <StatBar key={s.label} {...s} />)}
        </div>

        <div style={{ height: 1, background: RZ.lineSoft, margin: '22px 0 0' }} />
        <p style={{
          margin: '16px 0 0', textAlign: 'center',
          fontFamily: FONT_HAND, fontWeight: 700, fontSize: 22,
          color: RZ.text, lineHeight: 1.12,
        }}>
          "{REPORT.quote}"
        </p>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7, marginTop: 22 }}>
          <BearMark size={16} />
          <span style={{ fontFamily: FONT_UI, fontSize: 11.5, fontWeight: 700, color: RZ.muted, whiteSpace: 'nowrap' }}>
            rizzly.live · never get left on read
          </span>
        </div>
      </div>

      {/* share + referral nudge */}
      <div style={{ marginTop: 18 }}>
        <RPrimaryButton onClick={() => {
          setShared(true);
          navigator.clipboard?.writeText('rizzly.live').catch(() => {});
          setTimeout(() => setShared(false), 1800);
        }}>
          {shared ? 'Copied — go flex 😏' : 'Share my rizz report'}
        </RPrimaryButton>
      </div>

      <div style={{
        marginTop: 14, padding: 16, borderRadius: 16,
        background: hexA(RZ.accent, 0.07), border: `1px solid ${hexA(RZ.accent, 0.2)}`,
      }}>
        <p style={{ margin: 0, fontFamily: FONT_UI, fontSize: 13.5, fontWeight: 500,
          color: RZ.muted, lineHeight: 1.5, textAlign: 'center' }}>
          This is a <Mark>preview</Mark> score. Your real report unlocks when Rizzly goes live —
          and it'll be based on your actual chats.
        </p>
      </div>

      <button onClick={onRestart} style={{
        width: '100%', marginTop: 14, cursor: 'pointer', background: 'transparent',
        border: 'none', fontFamily: FONT_UI, fontSize: 13, fontWeight: 700,
        color: RZ.faint, padding: '4px 0',
      }}>
        Back to start
      </button>
    </Canvas>
  );
}
