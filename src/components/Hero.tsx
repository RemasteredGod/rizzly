import { useEffect, useState } from 'react';
import {
  RZ, FONT_DISPLAY, FONT_UI,
  Mark, Scribble, MarkerArrow, AvatarStack, StatStars, BearMark,
} from '../brand';
import { SignupForm } from './SignupForm';
import type { WaitlistStatus } from '../hooks/useWaitlist';

const LAUNCH_TARGET = new Date('2026-06-21T17:00:00').getTime();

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
  count: number | null;
}
export function Hero({ ws, onSubmit, formRef, count }: HeroProps) {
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
                {count != null && (
                <span style={{ fontFamily: FONT_UI, fontSize: 12.5, fontWeight: 700, color: RZ.muted }}>
                  <span style={{ color: RZ.text }}>{count.toLocaleString()}</span> overthinkers already joined
                </span>
                )}
              </div>
            </div>

            <Countdown />
          </div>

          {/* ── Right col: static chat preview (desktop only) ─── */}
          <div style={{ display: 'none' }} className="hero-chat-col">
            <div style={{ position: 'relative' }}>
              <div style={{
                background: RZ.surface, borderRadius: 22,
                border: `1px solid ${RZ.line}`, padding: 20,
                boxShadow: '0 4px 0 rgba(44,24,32,0.05), 0 26px 50px -30px rgba(60,30,40,0.35)',
              }}>
                <div style={{ fontFamily: FONT_UI, fontSize: 11, fontWeight: 700,
                  color: RZ.faint, letterSpacing: '0.04em', marginBottom: 10 }}>HER · 11:48 PM</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <div style={{
                    alignSelf: 'flex-start', background: RZ.surface2, borderRadius: '18px 18px 18px 4px',
                    padding: '10px 14px', maxWidth: '80%',
                    fontFamily: FONT_UI, fontSize: 15, fontWeight: 500, color: RZ.text, lineHeight: 1.4,
                  }}>
                    lol you're trouble aren't you 😏 so what's your story
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, margin: '14px 0 10px' }}>
                  <BearMark size={16} />
                  <span style={{ fontFamily: FONT_UI, fontSize: 11, fontWeight: 800,
                    color: RZ.accentDeep, letterSpacing: '0.04em', textTransform: 'uppercase' }}>
                    Rizzly suggests
                  </span>
                  <div style={{ flex: 1, height: 1, background: RZ.lineSoft }} />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {[
                    "Trouble's a strong word. Dinner Thursday?",
                    "Bold of you to assume I'm not trouble too ☕",
                    "Okay that actually made me laugh. Friday?",
                  ].map((r, i) => (
                    <div key={i} style={{
                      background: RZ.accentTint, border: `1px solid ${RZ.accentBorder}`,
                      borderRadius: 12, padding: '10px 14px',
                      fontFamily: FONT_UI, fontSize: 14, fontWeight: 600, color: RZ.accentDeep,
                      cursor: 'default',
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
