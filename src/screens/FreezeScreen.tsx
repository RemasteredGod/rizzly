import { useState, useEffect } from 'react';
import { RZ, FONT_UI, Beat } from '../brand';

const FREEZE_DRAFTS = [
  'Heyy so i',
  'I really had fun to—',
  'lol sorry that was',
  'so what are you up to',
];

function FreezeCompose() {
  const [txt, setTxt] = useState('');
  const [di, setDi] = useState(0);
  const [phase, setPhase] = useState<'type' | 'del'>('type');

  useEffect(() => {
    const full = FREEZE_DRAFTS[di];
    let timer: ReturnType<typeof setTimeout>;
    if (phase === 'type') {
      if (txt.length < full.length) {
        timer = setTimeout(() => setTxt(full.slice(0, txt.length + 1)), 65);
      } else {
        timer = setTimeout(() => setPhase('del'), 750);
      }
    } else {
      if (txt.length > 0) {
        timer = setTimeout(() => setTxt(full.slice(0, txt.length - 1)), 32);
      } else {
        timer = setTimeout(() => {
          setDi((di + 1) % FREEZE_DRAFTS.length);
          setPhase('type');
        }, 220);
      }
    }
    return () => clearTimeout(timer);
  }, [txt, phase, di]);

  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 10,
      background: RZ.darkSurface, borderRadius: 22, padding: '11px 12px 11px 16px',
      border: `1px solid ${RZ.darkLine}`,
    }}>
      <div style={{
        flex: 1, fontFamily: FONT_UI, fontSize: 15.5, fontWeight: 500,
        color: txt ? RZ.darkText : RZ.darkFaint, minHeight: 22, lineHeight: '22px',
      }}>
        {txt || 'Message'}
        <span style={{
          display: 'inline-block', width: 2, height: 17,
          background: RZ.accent, marginLeft: 1, verticalAlign: '-3px',
          animation: 'rzblink 1.1s step-end infinite',
        }} />
      </div>
      <div style={{
        width: 34, height: 34, borderRadius: 999, flexShrink: 0,
        background: 'rgba(255,225,232,0.12)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
          <path d="M12 19V5M12 5l-6 6M12 5l6 6" stroke={RZ.darkFaint} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
    </div>
  );
}

interface FreezeScreenProps { onNext: () => void; onBack?: () => void; }
export function FreezeScreen({ onNext, onBack }: FreezeScreenProps) {
  return (
    <Beat
      mood="dark"
      onBack={onBack}
      pill={
        <span style={{
          fontFamily: FONT_UI, fontSize: 11.5, fontWeight: 800,
          letterSpacing: '0.1em', textTransform: 'uppercase', color: RZ.darkMuted,
        }}>
          11:52 PM
        </span>
      }
      focal={<FreezeCompose />}
      line={<>You type.<br />You delete.<br />You type again.</>}
      sub="You're not bad at this. You just freeze — right when it matters most."
      cta="every. single. time."
      onNext={onNext}
      progress={{ i: 1, n: 4 }}
    />
  );
}
