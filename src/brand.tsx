import React from 'react';

// ── Design tokens ──────────────────────────────────────────────
export const FONT_DISPLAY = '"Bricolage Grotesque", sans-serif';
export const FONT_UI      = '"Hanken Grotesk", sans-serif';
export const FONT_HAND    = '"Caveat", cursive';

export function hexA(hex: string, a: number): string {
  const h = hex.replace('#', '');
  const x = h.length === 3 ? h.split('').map(c => c + c).join('') : h;
  const n = parseInt(x, 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}

export function fmt(n: number): string {
  return n.toLocaleString('en-US');
}

export const RZ = {
  bg:       '#fdf7ec',
  bgGrad:   'radial-gradient(130% 100% at 50% -8%, #fffdf7 0%, #fdf7ec 48%, #f7eed9 100%)',
  surface:  '#ffffff',
  surface2: '#f4ecdb',
  line:     'rgba(31,27,22,0.12)',
  lineSoft: 'rgba(31,27,22,0.07)',
  text:     '#1f1b16',
  muted:    '#6f6657',
  faint:    '#a49a86',
  onAccent: '#1f1b16',
  good:     '#1f9d63',
  spark:    '#ff6b5e',
  // accent family — updated by setAccent
  accent:      '#ffc233',
  accentDeep:  '#e7a416',
  accentSoft:  hexA('#ffc233', 0.14),
  accentTint:  hexA('#ffc233', 0.08),
  accentBorder:hexA('#ffc233', 0.32),
  hi:          hexA('#ffc233', 0.55),
  shadow:      '#e7a416',
};

export function rzSetAccent(hex: string, deep?: string) {
  const d = deep ?? hex;
  RZ.accent       = hex;
  RZ.accentDeep   = d;
  RZ.accentSoft   = hexA(hex, 0.14);
  RZ.accentTint   = hexA(hex, 0.08);
  RZ.accentBorder = hexA(hex, 0.32);
  RZ.hi           = hexA(hex, 0.55);
  RZ.shadow       = d;
}

// ── Geometric bear mark ────────────────────────────────────────
interface BearMarkProps {
  size?: number;
  fill?: string;
  face?: string;
  style?: React.CSSProperties;
}
export function BearMark({ size = 40, fill, face, style = {} }: BearMarkProps) {
  const f = fill ?? RZ.accent;
  const fc = face ?? RZ.text;
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={style} aria-label="Rizzly">
      <circle cx="27" cy="27" r="15" fill={f} />
      <circle cx="73" cy="27" r="15" fill={f} />
      <circle cx="27" cy="27" r="6.5" fill={fc} />
      <circle cx="73" cy="27" r="6.5" fill={fc} />
      <circle cx="50" cy="56" r="35" fill={f} />
      <ellipse cx="50" cy="67" rx="17" ry="13.5" fill={fc} opacity="0.92" />
      <circle cx="38" cy="50" r="3.6" fill={fc} />
      <circle cx="62" cy="50" r="3.6" fill={fc} />
      <ellipse cx="50" cy="60" rx="4.6" ry="3.4" fill={f} />
    </svg>
  );
}

interface WordmarkProps { size?: number; color?: string; dot?: string; }
export function Wordmark({ size = 21, color, dot }: WordmarkProps) {
  return (
    <span style={{
      fontFamily: FONT_DISPLAY, fontWeight: 800,
      fontSize: size, letterSpacing: '-0.03em',
      color: color ?? RZ.text, lineHeight: 1,
    }}>
      Rizzly<span style={{ color: dot ?? RZ.accent }}>.</span>
    </span>
  );
}

// ── Highlighter swipe ──────────────────────────────────────────
interface MarkProps { children: React.ReactNode; rotate?: number; color?: string; }
export function Mark({ children, rotate = -1.6, color }: MarkProps) {
  return (
    <span style={{ position: 'relative', display: 'inline-block', whiteSpace: 'nowrap' }}>
      <span style={{
        position: 'absolute', left: '-0.12em', right: '-0.12em', top: '14%', bottom: '6%',
        background: color ?? RZ.hi, transform: `rotate(${rotate}deg)`,
        borderRadius: 5, zIndex: 0,
      }} />
      <span style={{ position: 'relative', zIndex: 1 }}>{children}</span>
    </span>
  );
}

// ── Handwritten annotation ─────────────────────────────────────
interface ScribbleProps {
  children: React.ReactNode;
  size?: number;
  color?: string;
  style?: React.CSSProperties;
}
export function Scribble({ children, size = 22, color, style = {} }: ScribbleProps) {
  return (
    <span style={{
      fontFamily: FONT_HAND, fontWeight: 700, fontSize: size,
      color: color ?? RZ.spark, lineHeight: 1, display: 'inline-block', ...style,
    }}>{children}</span>
  );
}

// ── Marker arrow ───────────────────────────────────────────────
interface MarkerArrowProps { w?: number; h?: number; color?: string; flip?: boolean; style?: React.CSSProperties; }
export function MarkerArrow({ w = 56, h = 38, color, flip = false, style = {} }: MarkerArrowProps) {
  return (
    <svg width={w} height={h} viewBox="0 0 56 38" fill="none"
      style={{ transform: flip ? 'scaleX(-1)' : 'none', ...style }}>
      <path d="M4 5 C 22 6, 40 12, 48 30" stroke={color ?? RZ.spark} strokeWidth="3" strokeLinecap="round" />
      <path d="M40 28 L 49 32 L 46 22" stroke={color ?? RZ.spark} strokeWidth="3"
        strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  );
}

// ── Avatar social proof stack ──────────────────────────────────
const AV_TONES: [string, string][] = [
  ['#ffd58a', '#f2a93c'], ['#ffb0a4', '#f06b5e'], ['#b6e3a8', '#5bb45a'],
  ['#a9d4ff', '#4d9bf0'], ['#d8c0ff', '#9c7bf0'], ['#ffd0e6', '#f06bb0'],
];
interface AvatarStackProps { initials?: string[]; size?: number; ring?: string; }
export function AvatarStack({ initials = ['M', 'A', 'J', 'S', 'L'], size = 30, ring }: AvatarStackProps) {
  const r = ring ?? RZ.bg;
  return (
    <div style={{ display: 'flex', alignItems: 'center' }}>
      {initials.map((c, i) => {
        const [a, b] = AV_TONES[i % AV_TONES.length];
        return (
          <div key={i} style={{
            width: size, height: size, borderRadius: 999,
            marginLeft: i === 0 ? 0 : -size * 0.32,
            background: `linear-gradient(150deg, ${a}, ${b})`,
            border: `2.5px solid ${r}`,
            boxShadow: '0 1px 2px rgba(60,45,15,0.15)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: FONT_UI, fontWeight: 800, fontSize: size * 0.42, color: '#fff',
            zIndex: i,
          }}>{c}</div>
        );
      })}
    </div>
  );
}

// ── Primary button (chunky, tactile) ──────────────────────────
interface RPrimaryButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  full?: boolean;
  style?: React.CSSProperties;
  sub?: string;
}
export function RPrimaryButton({ children, onClick, full = true, style = {}, sub }: RPrimaryButtonProps) {
  const shadow = `0 4px 0 ${RZ.shadow}, 0 14px 24px -10px ${hexA(RZ.accentDeep, 0.6)}`;
  const shadowPressed = `0 1px 0 ${RZ.shadow}, 0 8px 16px -10px ${hexA(RZ.accentDeep, 0.6)}`;
  return (
    <button onClick={onClick} style={{
      width: full ? '100%' : undefined,
      border: 'none', cursor: 'pointer',
      background: RZ.accent, color: RZ.onAccent, borderRadius: 16,
      padding: sub ? '14px 22px 12px' : '17px 22px',
      fontFamily: FONT_DISPLAY, fontWeight: 800,
      fontSize: 17, letterSpacing: '-0.01em',
      display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2,
      whiteSpace: 'nowrap',
      boxShadow: shadow,
      transition: 'transform .1s ease, box-shadow .1s ease',
      ...style,
    }}
      onMouseDown={e => {
        e.currentTarget.style.transform = 'translateY(3px)';
        e.currentTarget.style.boxShadow = shadowPressed;
      }}
      onMouseUp={e => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = shadow;
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = shadow;
      }}
    >
      <span>{children}</span>
      {sub && <span style={{ fontSize: 12.5, fontWeight: 700, opacity: 0.62, fontFamily: FONT_UI }}>{sub}</span>}
    </button>
  );
}

// ── Pill chip ──────────────────────────────────────────────────
interface RPillProps { children: React.ReactNode; style?: React.CSSProperties; }
export function RPill({ children, style = {} }: RPillProps) {
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      fontFamily: FONT_UI, fontSize: 11.5,
      fontWeight: 800, letterSpacing: '0.02em', textTransform: 'uppercase',
      color: RZ.accentDeep, background: RZ.accentSoft,
      border: `1.5px solid ${RZ.accentBorder}`, whiteSpace: 'nowrap',
      borderRadius: 999, padding: '6px 12px', ...style,
    }}>{children}</span>
  );
}

// ── Chat bubbles ───────────────────────────────────────────────
interface ChatBubbleProps { them?: boolean; text: string; }
export function ChatBubble({ them = true, text }: ChatBubbleProps) {
  return (
    <div style={{
      alignSelf: them ? 'flex-start' : 'flex-end',
      maxWidth: '82%',
      background: them ? RZ.surface2 : RZ.accent,
      color: RZ.text,
      borderRadius: them ? '18px 18px 18px 5px' : '18px 18px 5px 18px',
      padding: '11px 14px', fontSize: 15, lineHeight: 1.38,
      fontFamily: FONT_UI, fontWeight: them ? 500 : 600,
      border: them ? `1px solid ${RZ.line}` : 'none',
      boxShadow: them ? 'none' : `0 3px 0 ${hexA(RZ.accentDeep, 0.5)}`,
    }}>{text}</div>
  );
}

interface ReplyCardProps { text: string; onCopy: () => void; copied: boolean; }
export function ReplyCard({ text, onCopy, copied }: ReplyCardProps) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 12,
      background: RZ.surface, border: `1px solid ${RZ.line}`,
      borderRadius: 14, padding: '13px 14px',
      boxShadow: '0 2px 0 rgba(31,27,22,0.05)',
    }}>
      <div style={{ flex: 1, fontSize: 14.5, lineHeight: 1.42, color: RZ.text, fontFamily: FONT_UI, fontWeight: 500 }}>
        {text}
      </div>
      <button onClick={onCopy} style={{
        flexShrink: 0, cursor: 'pointer',
        background: copied ? hexA(RZ.good, 0.14) : RZ.accentSoft,
        border: `1.5px solid ${copied ? hexA(RZ.good, 0.45) : RZ.accentBorder}`,
        color: copied ? RZ.good : RZ.accentDeep,
        borderRadius: 10, padding: '7px 12px',
        fontFamily: FONT_UI, fontSize: 12, fontWeight: 800,
      }}>{copied ? 'copied' : 'copy'}</button>
    </div>
  );
}

// ── Stars + rating ─────────────────────────────────────────────
interface StatStarsProps { rating?: number; label?: string; }
export function StatStars({ rating = 4.9, label }: StatStarsProps) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <div style={{ display: 'flex', gap: 2 }}>
        {[0,1,2,3,4].map(i => (
          <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill={RZ.accent}
            style={{ filter: `drop-shadow(0 1px 0 ${hexA(RZ.accentDeep, 0.45)})` }}>
            <path d="M12 2l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17.8 5.9 20.4l1.5-6.8L2.2 9l6.9-.7z"/>
          </svg>
        ))}
      </div>
      {label && (
        <span style={{ fontFamily: FONT_UI, fontSize: 12.5, fontWeight: 600, color: RZ.muted }}>
          {rating.toFixed(1)} · {label}
        </span>
      )}
    </div>
  );
}

// ── Stars (legacy export for Proof component) ─────────────────
export function Stars({ rating = 4.9 }: { rating?: number }) {
  return <StatStars rating={rating} />;
}

// ── Shared screen layout primitives ───────────────────────────
interface CanvasProps { children: React.ReactNode; pad?: number; }
export function Canvas({ children, pad = 22 }: CanvasProps) {
  return (
    <div style={{
      minHeight: '100%', background: RZ.bgGrad, color: RZ.text,
      padding: `0 ${pad}px 40px`, boxSizing: 'border-box',
    }}>{children}</div>
  );
}

interface TopBarProps { right?: React.ReactNode; }
export function TopBar({ right }: TopBarProps) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      paddingTop: 58, paddingBottom: 18,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
        <BearMark size={30} />
        <Wordmark size={20} />
      </div>
      {right}
    </div>
  );
}
