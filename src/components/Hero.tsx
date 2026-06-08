import { useEffect, useState, useRef } from 'react';
import {
  RZ, FONT_DISPLAY, FONT_UI, FONT_HAND,
  Mark, Scribble, MarkerArrow, AvatarStack, StatStars, BearMark,
} from '../brand';
import { SignupForm } from './SignupForm';
import type { WaitlistStatus } from '../hooks/useWaitlist';

const LAUNCH_TARGET = new Date('2026-06-21T17:00:00').getTime();
const DEFAULT_INITIALS = ['M', 'A', 'J', 'S', 'L'];

// ── Confetti burst ──────────────────────────────────────────────
const CONFETTI_COLORS = [
  '#ffc233', '#e7a416', '#ff6b5e', '#1f9d63',
  '#a9d4ff', '#d8c0ff', '#ffd0e6', '#ffb0a4', '#b6e3a8',
];

interface Particle {
  id: number; dx: number; dy: number; rotation: number;
  color: string; size: number; delay: number; isRect: boolean;
}

function Confetti({ active }: { active: boolean }) {
  const [particles] = useState<Particle[]>(() =>
    Array.from({ length: 32 }, (_, i) => {
      const angle = (i / 32) * Math.PI * 2 + (Math.random() - 0.5) * 0.5;
      const dist = 120 + Math.random() * 180;
      return {
        id: i,
        dx: Math.cos(angle) * dist,
        dy: Math.sin(angle) * dist - 80,
        rotation: Math.random() * 720 - 360,
        color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
        size: 8 + Math.random() * 12,
        delay: Math.random() * 0.14,
        isRect: Math.random() > 0.5,
      };
    })
  );

  if (!active) return null;

  return (
    <div style={{
      position: 'fixed', top: '55%', left: '50%',
      transform: 'translate(-50%, -50%)',
      pointerEvents: 'none', zIndex: 9999,
    }}>
      {particles.map(p => (
        <div key={p.id} style={{
          position: 'absolute',
          width: p.size,
          height: p.isRect ? p.size * 0.5 : p.size,
          borderRadius: p.isRect ? 2 : '50%',
          background: p.color,
          animation: `rzConfetti 1.5s ease-out ${p.delay}s both`,
          '--cx': `${p.dx}px`,
          '--cy': `${p.dy}px`,
          '--cr': `${p.rotation}deg`,
        } as React.CSSProperties} />
      ))}
    </div>
  );
}

// ── Countdown ───────────────────────────────────────────────────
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

// ── Hero ────────────────────────────────────────────────────────
interface HeroProps {
  ws: WaitlistStatus;
  onSubmit: (email: string) => void;
  formRef: React.RefObject<HTMLDivElement | null>;
  count: number | null;
  newInitial?: string | null;
}

export function Hero({ ws, onSubmit, formRef, count, newInitial }: HeroProps) {
  const [initials, setInitials] = useState<string[]>(DEFAULT_INITIALS);
  const [latestIdx, setLatestIdx] = useState(-1);
  const [confettiActive, setConfettiActive] = useState(false);
  const [showArrow, setShowArrow] = useState(false);
  const seenInitial = useRef<string | null>(null);

  useEffect(() => {
    if (!newInitial || newInitial === seenInitial.current) return;
    seenInitial.current = newInitial;

    const nextIdx = initials.length;
    setInitials(prev => [...prev, newInitial]);
    setLatestIdx(nextIdx);

    // confetti fires just before bee lands (~75% through the 3s animation)
    const confettiTimer = setTimeout(() => {
      setConfettiActive(true);
      setTimeout(() => setConfettiActive(false), 1800);
    }, 2250);

    // arrow appears after bee fully settles
    const arrowTimer = setTimeout(() => setShowArrow(true), 3200);

    return () => { clearTimeout(confettiTimer); clearTimeout(arrowTimer); };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [newInitial]);

  // approximate x-center of the latest avatar in the stack
  const avatarX = latestIdx > 0 ? latestIdx * 20.4 + 15 : 15;

  return (
    <section className="hero" style={{ padding: '52px 0 72px' }}>
      {/* fullscreen confetti portal */}
      <Confetti active={confettiActive} />

      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0,1fr)',
          gap: 48, alignItems: 'center',
        }}>
          {/* ── Left col ── */}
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

            {/* sp-row: avatar stack + count */}
            <div className="sp-row">
              {/* relative wrapper so arrow can be absolutely positioned */}
              <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                <AvatarStack initials={initials} ring={RZ.bg} latestIdx={latestIdx} />

                {/* "you!" arrow — appears after bee lands */}
                {showArrow && (
                  <div style={{
                    position: 'absolute',
                    left: avatarX - 18,
                    bottom: 'calc(100% + 2px)',
                    display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1,
                    pointerEvents: 'none',
                    animation: 'rzArrowPop 0.45s cubic-bezier(.22,.7,.25,1) both',
                    zIndex: 10,
                  }}>
                    <span style={{
                      fontFamily: FONT_HAND, fontWeight: 700, fontSize: 13,
                      color: RZ.spark, whiteSpace: 'nowrap', lineHeight: 1,
                    }}>you! 🔥</span>
                    {/* down-pointing arrow */}
                    <svg width="10" height="12" viewBox="0 0 10 12" fill="none">
                      <path d="M5 0v9M1 6l4 4 4-4" stroke={RZ.spark} strokeWidth="1.8"
                        strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                )}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                <StatStars rating={4.9} />
                {count != null && (
                  <span style={{ fontFamily: FONT_UI, fontSize: 12.5, fontWeight: 700, color: RZ.muted }}>
                    <span
                      key={count}
                      style={{
                        color: RZ.text, display: 'inline-block',
                        animation: 'rzCountUp 0.4s cubic-bezier(.22,.7,.25,1) both',
                      }}
                    >
                      {count.toLocaleString()}
                    </span>{' '}overthinkers already joined
                  </span>
                )}
              </div>
            </div>

            <Countdown />
          </div>

          {/* ── Right col: chat preview (desktop only) ─── */}
          <div style={{ display: 'none' }} className="hero-chat-col">
            <div style={{ position: 'relative' }}>
              <div className="chat-card">
                <div className="chat-card-hd">HER · 11:48 PM</div>
                <div className="chat-col" style={{ paddingBottom: 6 }}>
                  <div className="bubble them">
                    lol you're trouble aren't you 😏 so what's your story
                  </div>
                </div>
                <div style={{ padding: '0 16px 16px' }}>
                  <div className="chat-divider">
                    <BearMark size={16} />
                    <span>Rizzly suggests</span>
                    <div className="chat-divider-line" />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {[
                      "Trouble's a strong word. Dinner Thursday?",
                      "Bold of you to assume I'm not trouble too ☕",
                      "Okay that actually made me laugh. Friday?",
                    ].map((r, i) => (
                      <div key={i} className="suggest-chip">{r}</div>
                    ))}
                  </div>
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
