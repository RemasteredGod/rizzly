import { useState, useEffect } from 'react';
import {
  RZ, FONT_UI, FONT_DISPLAY,
  Canvas, TopBar, BearMark, Mark, Scribble, MarkerArrow,
  AvatarStack, RPrimaryButton, RPill, ChatBubble, StatStars,
} from '../brand';

// ── Launch countdown ───────────────────────────────────────────
interface CountdownProps { target: number; }
function Countdown({ target }: CountdownProps) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  let d = Math.max(0, target - now);
  const days = Math.floor(d / 864e5); d -= days * 864e5;
  const hrs  = Math.floor(d / 36e5);  d -= hrs  * 36e5;
  const mins = Math.floor(d / 6e4);   d -= mins  * 6e4;
  const secs = Math.floor(d / 1e3);

  const cell = (v: number, l: string) => (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, flex: 1 }}>
      <span style={{ fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 27,
        color: RZ.text, fontVariantNumeric: 'tabular-nums' }}>
        {String(v).padStart(2, '0')}
      </span>
      <span style={{ fontFamily: FONT_UI, fontSize: 10, fontWeight: 700,
        letterSpacing: '0.1em', color: RZ.faint, textTransform: 'uppercase' }}>{l}</span>
    </div>
  );

  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 6,
      background: RZ.surface, border: `1px solid ${RZ.line}`,
      borderRadius: 16, padding: '14px 16px', marginTop: 14,
      boxShadow: '0 3px 0 rgba(44,24,32,0.05)',
    }}>
      {cell(days, 'days')}
      <span style={{ color: RZ.faint, fontWeight: 800, marginTop: -10 }}>:</span>
      {cell(hrs, 'hrs')}
      <span style={{ color: RZ.faint, fontWeight: 800, marginTop: -10 }}>:</span>
      {cell(mins, 'min')}
      <span style={{ color: RZ.faint, fontWeight: 800, marginTop: -10 }}>:</span>
      {cell(secs, 'sec')}
    </div>
  );
}

// ── Hero chat preview ──────────────────────────────────────────
function HeroPreview() {
  return (
    <div style={{
      position: 'relative', marginTop: 20, borderRadius: 22,
      background: RZ.surface, border: `1px solid ${RZ.line}`, padding: 16,
      boxShadow: '0 4px 0 rgba(44,24,32,0.05), 0 26px 50px -30px rgba(60,30,40,0.4)',
    }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
        <span style={{ fontFamily: FONT_UI, fontSize: 11, fontWeight: 700,
          color: RZ.faint, letterSpacing: '0.04em' }}>HER · 11:48 PM</span>
        <ChatBubble them text="lol you're trouble aren't you 😏 so what's your story" />
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, margin: '4px 0 2px' }}>
          <BearMark size={18} />
          <span style={{ fontFamily: FONT_UI, fontSize: 11, fontWeight: 800,
            color: RZ.accentDeep, letterSpacing: '0.04em', textTransform: 'uppercase' }}>
            Rizzly suggests
          </span>
          <div style={{ flex: 1, height: 1, background: RZ.lineSoft }} />
        </div>
        <ChatBubble them={false} text="Trouble's a strong word. I prefer 'pleasant surprise.' Dinner Thursday — you can decide for yourself?" />
      </div>
    </div>
  );
}

// ── Email form ─────────────────────────────────────────────────
interface EmailFormProps { cta: string; onSubmit: (email: string) => void; }
function EmailForm({ cta, onSubmit }: EmailFormProps) {
  const [email, setEmail] = useState('');
  const [err, setErr] = useState(false);
  const valid = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email);
  const submit = () => { if (!valid) { setErr(true); return; } onSubmit(email); };
  return (
    <div style={{ marginTop: 18 }}>
      <div style={{
        display: 'flex', alignItems: 'center', gap: 8,
        background: RZ.surface, borderRadius: 15, padding: 6,
        border: `1.5px solid ${err ? RZ.spark : RZ.line}`,
        boxShadow: '0 2px 0 rgba(44,24,32,0.05)', transition: 'border-color .15s',
      }}>
        <input
          value={email}
          onChange={e => { setEmail(e.target.value); setErr(false); }}
          onKeyDown={e => e.key === 'Enter' && submit()}
          placeholder="you@email.com"
          inputMode="email"
          style={{
            flex: 1, border: 'none', outline: 'none', background: 'transparent',
            color: RZ.text, fontSize: 16, padding: '10px 12px',
            fontFamily: FONT_UI, fontWeight: 600,
          }}
        />
      </div>
      <div style={{ marginTop: 10 }}>
        <RPrimaryButton onClick={submit}>{cta}</RPrimaryButton>
      </div>
      <p style={{ margin: '11px 2px 0', fontFamily: FONT_UI, fontWeight: 600,
        fontSize: 12.5, color: RZ.muted, textAlign: 'center', lineHeight: 1.5 }}>
        Free to join · No spam · 30-second signup
      </p>
    </div>
  );
}

// ── Benefit row ────────────────────────────────────────────────
function Benefit({ icon, title, desc }: { icon: string; title: string; desc: string }) {
  return (
    <div style={{ display: 'flex', gap: 13, alignItems: 'flex-start' }}>
      <div style={{
        flexShrink: 0, width: 38, height: 38, borderRadius: 11,
        background: RZ.accentSoft, border: `1.5px solid ${RZ.accentBorder}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 19,
      }}>{icon}</div>
      <div>
        <div style={{ fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 16, color: RZ.text }}>{title}</div>
        <div style={{ fontFamily: FONT_UI, fontSize: 13.5, fontWeight: 500, color: RZ.muted, marginTop: 2, lineHeight: 1.42 }}>{desc}</div>
      </div>
    </div>
  );
}

// ── Beta quote card ────────────────────────────────────────────
function BetaQuote() {
  return (
    <div style={{
      background: RZ.surface, border: `1px solid ${RZ.line}`,
      borderRadius: 18, padding: 18, marginTop: 14,
      boxShadow: '0 4px 0 rgba(44,24,32,0.05)',
    }}>
      <StatStars rating={4.9} label="200 beta testers" />
      <p style={{ margin: '12px 0 0', fontSize: 15.5, lineHeight: 1.5, color: RZ.text,
        fontFamily: FONT_UI, fontWeight: 500 }}>
        "I went from leaving people on read for 3 days to actually landing dates. It sounds{' '}
        <Mark>exactly like me</Mark> — just smoother."
      </p>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 14 }}>
        <div style={{
          width: 30, height: 30, borderRadius: 999,
          background: 'linear-gradient(150deg,#a9d4ff,#4d9bf0)',
          border: `2.5px solid ${RZ.surface}`,
          boxShadow: '0 1px 2px rgba(60,45,15,0.15)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontFamily: FONT_UI, fontWeight: 800, fontSize: 13, color: '#fff',
        }}>M</div>
        <span style={{ fontFamily: FONT_UI, fontSize: 12.5, fontWeight: 700, color: RZ.muted }}>
          Marcus, 24 · beta tester
        </span>
      </div>
    </div>
  );
}

// ── Social proof row ───────────────────────────────────────────
function SocialProof({ count }: { count: number | null }) {
  const label = count != null ? `${count.toLocaleString()}+` : '4,000+';
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 4 }}>
      <AvatarStack ring={RZ.bg} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <StatStars rating={4.9} />
        <span style={{ fontFamily: FONT_UI, fontSize: 12.5, fontWeight: 700, color: RZ.muted }}>
          <span style={{ color: RZ.text }}>{label}</span> already waiting · free, no card
        </span>
      </div>
    </div>
  );
}

// ── Screen ─────────────────────────────────────────────────────
interface WaitlistScreenProps {
  headline: string;
  showCountdown: boolean;
  launchTarget: number;
  onJoin: (email: string) => void;
  count?: number | null;
  onBack?: () => void;
}
export function WaitlistScreen({ headline, showCountdown, launchTarget, onJoin, count = null, onBack }: WaitlistScreenProps) {
  const words = headline.trim().split(' ');
  const last = words.pop();
  const head = words.join(' ');

  return (
    <Canvas centered>
      <TopBar right={<RPill>❤️‍🔥 early access</RPill>} onBack={onBack} />

      <div style={{ marginBottom: 8 }}>
        <Scribble size={22} style={{ transform: 'rotate(-2deg)', marginLeft: 2 }}>
          stop overthinking 💭
        </Scribble>
      </div>

      <h1 style={{
        margin: 0, fontFamily: FONT_DISPLAY,
        fontWeight: 800, fontSize: 48, lineHeight: 0.96, letterSpacing: '-0.045em',
        color: RZ.text,
      }}>
        {head && <>{head} </>}
        <span style={{ position: 'relative', display: 'inline-block', whiteSpace: 'nowrap' }}>
          <span style={{
            position: 'absolute', left: '-0.12em', right: '-0.12em', top: '14%', bottom: '6%',
            background: `rgba(242,77,107,0.55)`, transform: 'rotate(-1.6deg)',
            borderRadius: 5, zIndex: 0,
          }} />
          <span style={{ position: 'relative', zIndex: 1 }}>{last}</span>
        </span>
      </h1>

      <p style={{ margin: '16px 0 0', fontSize: 16.5, lineHeight: 1.48, color: RZ.muted,
        fontFamily: FONT_UI, fontWeight: 500, maxWidth: 340 }}>
        Join the list and we'll text you the second Rizzly's in your pocket —
        so you'll <span style={{ color: RZ.text, fontWeight: 700 }}>always know exactly what to say.</span>
      </p>

      <HeroPreview />

      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, margin: '14px 0 -4px', paddingLeft: 6 }}>
        <Scribble size={21} color={RZ.spark}>takes 5 seconds, promise</Scribble>
        <MarkerArrow w={42} h={30} color={RZ.spark} style={{ marginBottom: 1 }} />
      </div>

      <EmailForm cta="Save my spot 🐻" onSubmit={onJoin} />

      <div style={{ marginTop: 16 }}><SocialProof count={count} /></div>

      {showCountdown && (
        <div style={{ marginTop: 24 }}>
          <span style={{ fontFamily: FONT_UI, fontSize: 11, fontWeight: 800,
            letterSpacing: '0.1em', color: RZ.faint, textTransform: 'uppercase' }}>
            Launches in
          </span>
          <Countdown target={launchTarget} />
        </div>
      )}

      <div style={{ marginTop: 28, display: 'flex', flexDirection: 'column', gap: 18 }}>
        <Benefit icon="⚡" title="Screenshot → reply in 5s" desc="Paste any convo. Get three replies before you'd finish typing one." />
        <Benefit icon="🫶" title="Sounds like you" desc="Learns your voice, not a robot's. Just you with the volume turned up." />
        <Benefit icon="🧊" title="Never freeze up" desc="Openers, comebacks, the save after a dry text. Always covered." />
      </div>

      <BetaQuote />

      <div style={{ marginTop: 26, textAlign: 'center' }}>
        <span style={{ fontFamily: FONT_UI, fontSize: 12, fontWeight: 600, color: RZ.faint, lineHeight: 1.6 }}>
          Built by overthinkers, for overthinkers.<br/>🔒 Your chats are processed privately and never shared.
        </span>
      </div>
    </Canvas>
  );
}
