import { useState } from 'react';
import { RZ, BearMark, FONT_UI, FONT_HAND, Mark } from '../brand';
import { track } from '../analytics';
import { RizzScoreCard } from './RizzScoreCard';

const REPLIES = [
  "guess you're about to find out 👀 what's your verdict so far",
  "tragic for him honestly. hi i'm Ash, already doing better",
  "coffee this weekend. i'll let the convo speak for itself",
];

type Stage = 'idle' | 'loading' | 'done';

export function DemoSection() {
  const [stage, setStage] = useState<Stage>('idle');
  const [copied, setCopied] = useState(-1);

  const generate = () => {
    if (stage === 'loading') return;
    track('demo_generate_click');
    setStage('loading');
    setTimeout(() => setStage('done'), 1600);
  };

  return (
    <section style={{ background: RZ.surface, borderTop: `1px solid ${RZ.line}`, borderBottom: `1px solid ${RZ.line}` }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <span className="section-kicker">See it in action</span>
          <h2 className="section-h2">
            Drop a screenshot.<br />Watch the <Mark>magic</Mark>.
          </h2>
          <p className="section-sub" style={{ margin: '0 auto' }}>
            Here's a real message a beta tester was stuck on. Hit generate and see what Rizzly does.
          </p>
        </div>

        <div className="demo-wrap">
          {/* Screenshot card */}
          <div>
            <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: '0.08em',
              textTransform: 'uppercase', color: RZ.faint, marginBottom: 10 }}>
              Their message
            </div>
            <div className="demo-screenshot">
              <div className="demo-hd">
                <span className="demo-dot" />
                Maya · Hinge · 11:47 PM
              </div>
              <div className="chat-col" style={{ padding: '14px 14px 18px' }}>
                <div className="bubble them">ok your pics are cute but can you actually hold a convo 😂</div>
                <div className="bubble them">last guy i matched with just said "hey" and then nothing lol</div>
              </div>
            </div>
          </div>

          {/* Generate + results */}
          <div>
            <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: '0.08em',
              textTransform: 'uppercase', color: RZ.faint, marginBottom: 10 }}>
              Ash's replies · in your voice
            </div>

            {stage === 'idle' && (
              <button
                className="btn-yellow full"
                style={{ padding: '16px', fontSize: 16, borderRadius: 16 }}
                onClick={generate}
              >
                Generate my reply ✨
              </button>
            )}

            {stage === 'loading' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 9, padding: '8px 0 10px' }}>
                  <BearMark size={20} style={{ animation: 'rzpulse 1s ease-in-out infinite' }} />
                  <span style={{ fontFamily: FONT_HAND, fontSize: 20, fontWeight: 700, color: RZ.accentDeep }}>
                    reading the room…
                  </span>
                </div>
                <div className="shimmer-card" />
                <div className="shimmer-card" />
                <div className="shimmer-card" />
              </div>
            )}

            {stage === 'done' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                  <BearMark size={17} />
                  <span style={{ fontFamily: FONT_UI, fontSize: 11.5, fontWeight: 800,
                    color: RZ.accentDeep, letterSpacing: '0.03em', textTransform: 'uppercase' }}>
                    3 rizzponses · in your voice
                  </span>
                </div>
                {REPLIES.map((r, i) => (
                  <div key={i} className="reply-card fade-up" style={{ animationDelay: `${i * 0.07}s` }}>
                    <div className="reply-text">{r}</div>
                    <button
                      className={`copy-btn ${copied === i ? 'done' : 'idle'}`}
                      onClick={() => {
                        navigator.clipboard.writeText(r).catch(() => {});
                        setCopied(i);
                        track('demo_reply_copy', { index: i });
                        setTimeout(() => setCopied(-1), 1600);
                      }}
                    >
                      {copied === i ? '✓' : 'copy'}
                    </button>
                  </div>
                ))}
                <div className="chat-divider" style={{ marginTop: 10 }}>
                  <BearMark size={16} />
                  your rizz report
                  <span className="chat-divider-line" />
                </div>
                <RizzScoreCard />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
