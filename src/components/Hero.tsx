import { useEffect, useState } from 'react';
import {
  RZ, FONT_DISPLAY, FONT_UI, hexA,
  BearMark, Mark, Scribble, MarkerArrow, AvatarStack, StatStars,
} from '../brand';
import { SignupForm } from './SignupForm';
import type { WaitlistStatus } from '../hooks/useWaitlist';

const LAUNCH_TARGET = new Date('2026-06-15T17:00:00').getTime();

function Countdown() {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  let d = Math.max(0, LAUNCH_TARGET - now);
  const days = Math.floor(d / 864e5); d -= days * 864e5;
  const hrs  = Math.floor(d / 36e5);  d -= hrs  * 36e5;
  const mins = Math.floor(d / 6e4);   d -= mins  * 6e4;
  const secs = Math.floor(d / 1e3);
  const cell = (v: number, l: string) => (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1 }}>
      <span style={{ fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 26, fontVariantNumeric: 'tabular-nums' }}>
        {String(v).padStart(2, '0')}
      </span>
      <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: RZ.faint }}>
        {l}
      </span>
    </div>
  );
  const sep = <span style={{ color: RZ.faint, fontWeight: 800, marginBottom: 14 }}>:</span>;
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 4,
      background: RZ.surface, border: `1px solid ${RZ.line}`,
      borderRadius: 14, padding: '12px 16px', marginTop: 16,
      boxShadow: '0 2px 0 rgba(31,27,22,0.04)',
    }}>
      <div style={{ fontFamily: FONT_UI, fontSize: 10.5, fontWeight: 800,
        letterSpacing: '0.1em', textTransform: 'uppercase', color: RZ.faint,
        marginRight: 8, flexShrink: 0 }}>Launches in</div>
      {cell(days, 'days')}{sep}{cell(hrs, 'hrs')}{sep}{cell(mins, 'min')}{sep}{cell(secs, 'sec')}
    </div>
  );
}

interface HeroProps {
  ws: WaitlistStatus;
  onSubmit: (email: string) => void;
  formRef: React.RefObject<HTMLDivElement | null>;
}
export function Hero({ ws, onSubmit, formRef }: HeroProps) {
  return (
    <section className="hero" style={{ padding: '52px 0 72px' }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0,1fr)',
          gap: 48, alignItems: 'center',
        }}>
          {/* ── Left col: copy + form ─── */}
          <div>
            <Scribble size={22} style={{ transform: 'rotate(-1.5deg)', display: 'block', marginBottom: 10 }}>
              psst — your texting era starts here
            </Scribble>

            <h1 style={{
              fontFamily: FONT_DISPLAY, fontWeight: 800,
              fontSize: 'clamp(38px, 8vw, 72px)',
              lineHeight: 0.96, letterSpacing: '-0.04em',
              marginBottom: 18,
            }}>
              Never get left<br />
              on <Mark>read</Mark> again.
            </h1>

            <p style={{
              fontSize: 'clamp(15px, 2.2vw, 18px)', color: RZ.muted,
              lineHeight: 1.5, marginBottom: 28, maxWidth: 440,
              fontWeight: 500,
            }}>
              The AI wingman that turns any screenshot into the perfect reply — in seconds.{' '}
              <strong style={{ color: RZ.text, fontWeight: 700 }}>Sounds exactly like you.</strong>
            </p>

            <div ref={formRef} id="signup">
              <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, marginBottom: 4 }}>
                <Scribble size={20} color={RZ.spark}>takes 5 seconds, promise</Scribble>
                <MarkerArrow w={38} h={28} color={RZ.spark} style={{ marginBottom: 2 }} />
              </div>
              <SignupForm ws={ws} onSubmit={onSubmit} size="large" />
            </div>

            <div className="sp-row">
              <AvatarStack ring={RZ.bg} />
              <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                <StatStars rating={4.9} />
                <span style={{ fontFamily: FONT_UI, fontSize: 12.5, fontWeight: 700, color: RZ.muted }}>
                  <span style={{ color: RZ.text }}>4,000+ overthinkers</span> already joined
                </span>
              </div>
            </div>

            <Countdown />
          </div>

          {/* ── Right col: chat preview (desktop only) ─── */}
          <div style={{ display: 'none' }} className="hero-chat-col">
            <div style={{ position: 'relative' }}>
              {/* floating label */}
              <div style={{
                position: 'absolute', top: -14, left: 20, zIndex: 1,
                background: RZ.accent, borderRadius: 999,
                padding: '5px 12px', fontSize: 11, fontWeight: 800,
                color: RZ.onAccent, letterSpacing: '0.04em', textTransform: 'uppercase',
                boxShadow: `0 3px 0 ${hexA(RZ.accentDeep, 0.6)}`,
              }}>Rizzly suggests</div>

              <div className="chat-card">
                <div className="chat-card-hd">HER · 11:48 PM</div>
                <div className="chat-col">
                  <div className="bubble them">
                    lol you're trouble aren't you 😏 so what's your story
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <BearMark size={16} />
                    <div className="chat-divider-line" style={{ flex: 1, height: 1, background: RZ.lineSoft }} />
                  </div>
                  <div className="bubble me">
                    Trouble's a strong word. I prefer "pleasant surprise." Dinner Thursday and you can decide for yourself?
                  </div>
                </div>

                {/* 3 reply options */}
                <div style={{ padding: '0 14px 16px', display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {[
                    "Trouble's a strong word. Dinner Thursday?",
                    "Bold of you to assume I'm not trouble too ☕",
                    "Okay that actually made me laugh. Friday?",
                  ].map((r, i) => (
                    <div key={i} style={{
                      background: RZ.surface2, borderRadius: 12, padding: '10px 13px',
                      fontSize: 13.5, fontWeight: 500, color: RZ.muted,
                      border: `1px solid ${RZ.line}`,
                    }}>{r}</div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 860px) {
          .hero-chat-col { display: block !important; }
          .hero > .container > div {
            grid-template-columns: minmax(0,1.1fr) minmax(0,0.9fr) !important;
          }
        }
      `}</style>
    </section>
  );
}
