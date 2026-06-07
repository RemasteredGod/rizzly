import { useState } from 'react';
import {
  RZ, FONT_UI, FONT_DISPLAY, FONT_HAND,
  Canvas, BearMark, Mark, RPrimaryButton, RPill,
  ChatBubble, ReplyCard,
} from '../brand';

const REPLIES = [
  "Okay that actually made me laugh out loud. Dangerous combo — funny AND you text back fast. What are you doing Thursday?",
  "Bold of you to assume I'm not trouble too. Coffee this week so we can compare notes?",
  "I'm going to need you to stop being this charming over text, it's not fair to the rest of my notifications. Drinks Friday?",
];

type Stage = 'idle' | 'loading' | 'done';

interface DemoScreenProps {
  onBack: () => void;
  onUnlock: () => void;
}
export function DemoScreen({ onBack, onUnlock }: DemoScreenProps) {
  const [stage, setStage] = useState<Stage>('idle');
  const [copied, setCopied] = useState(-1);

  const generate = () => {
    setStage('loading');
    setTimeout(() => setStage('done'), 1500);
  };

  return (
    <Canvas>
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        paddingTop: 58, paddingBottom: 14,
      }}>
        <button onClick={onBack} style={{
          cursor: 'pointer', background: RZ.surface, border: `1px solid ${RZ.line}`,
          width: 40, height: 40, borderRadius: 12,
          boxShadow: '0 2px 0 rgba(44,24,32,0.06)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <svg width="9" height="16" viewBox="0 0 9 16" fill="none">
            <path d="M7.5 1.5L1.5 8l6 6.5" stroke={RZ.text} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <RPill>preview</RPill>
      </div>

      <h1 style={{ margin: '6px 0 0', fontFamily: FONT_DISPLAY,
        fontWeight: 800, fontSize: 31, letterSpacing: '-0.035em', lineHeight: 1.02 }}>
        Drop a screenshot.<br/>Watch the <Mark>magic</Mark>.
      </h1>
      <p style={{ margin: '11px 0 0', fontSize: 15, color: RZ.muted, lineHeight: 1.45,
        fontFamily: FONT_UI, fontWeight: 500 }}>
        Here's a real one a tester was stuck on. Hit generate.
      </p>

      {/* "uploaded screenshot" preview */}
      <div style={{
        marginTop: 18, borderRadius: 18, overflow: 'hidden',
        border: `1px solid ${RZ.line}`, background: RZ.surface,
        boxShadow: '0 4px 0 rgba(44,24,32,0.05), 0 16px 34px -24px rgba(60,30,40,0.4)',
      }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 8, padding: '11px 14px',
          background: RZ.surface2, borderBottom: `1px solid ${RZ.line}`,
        }}>
          <div style={{ width: 9, height: 9, borderRadius: 999, background: RZ.faint }} />
          <span style={{ fontFamily: FONT_UI, fontSize: 12, fontWeight: 600, color: RZ.muted }}>
            screenshot.png · their last text
          </span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, padding: '16px 16px 18px' }}>
          <ChatBubble them text="haha you're trouble aren't you 😏" />
          <ChatBubble them text="so what's your actual story" />
        </div>
      </div>

      {/* generate / results */}
      <div style={{ marginTop: 18 }}>
        {stage === 'idle' && (
          <RPrimaryButton onClick={generate}>Generate my reply ✨</RPrimaryButton>
        )}

        {stage === 'loading' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, padding: '6px 0 12px' }}>
              <BearMark size={22} style={{ animation: 'rzpulse 1s ease-in-out infinite' }} />
              <span style={{ fontFamily: FONT_HAND, fontSize: 21, fontWeight: 700, color: RZ.accentDeep }}>
                reading the room…
              </span>
            </div>
            {[0,1,2].map(i => (
              <div key={i} style={{
                height: 56, borderRadius: 14, background: RZ.surface,
                border: `1px solid ${RZ.lineSoft}`,
                backgroundImage: `linear-gradient(90deg, transparent, ${RZ.accentSoft}, transparent)`,
                backgroundSize: '200% 100%',
                animation: `rzshimmer 1.2s ${i * 0.15}s linear infinite`,
              }} />
            ))}
          </div>
        )}

        {stage === 'done' && (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
              <BearMark size={18} />
              <span style={{ fontFamily: FONT_UI, fontSize: 11.5, fontWeight: 800,
                color: RZ.accentDeep, letterSpacing: '0.03em', textTransform: 'uppercase' }}>
                3 rizzponses · in your voice
              </span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {REPLIES.map((r, i) => (
                <ReplyCard key={i} text={r} copied={copied === i}
                  onCopy={() => {
                    navigator.clipboard?.writeText(r).catch(() => {});
                    setCopied(i);
                    setTimeout(() => setCopied(-1), 1600);
                  }} />
              ))}
            </div>

            {/* unlock rizz report */}
            <div style={{
              marginTop: 22, padding: 18, borderRadius: 18,
              background: RZ.accentTint, border: `1.5px solid ${RZ.accentBorder}`,
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <BearMark size={24} />
                <RPill>you're in early</RPill>
              </div>
              <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 800,
                fontSize: 21, letterSpacing: '-0.02em', marginTop: 12, color: RZ.text }}>
                This is just a <Mark>taste</Mark>.
              </div>
              <p style={{ margin: '6px 0 14px', fontSize: 14, fontFamily: FONT_UI, fontWeight: 500, color: RZ.muted, lineHeight: 1.45 }}>
                You're on the early list. See your Rizz Report — a full score of your
                texting game — before anyone else gets access.
              </p>
              <RPrimaryButton onClick={onUnlock}>See my rizz report →</RPrimaryButton>
            </div>
          </div>
        )}
      </div>
    </Canvas>
  );
}
