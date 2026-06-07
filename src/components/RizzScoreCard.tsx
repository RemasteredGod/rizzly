import { useEffect, useState } from 'react';
import {
  RZ, FONT_DISPLAY, FONT_UI, FONT_HAND,
  BearMark, Wordmark, RPill, RPrimaryButton,
} from '../brand';
import { track } from '../analytics';

const SHARE_TEXT = 'just got my rizz report 🐻📈 rizzly.app';

const REPORT = {
  score: 89,
  grade: 'A-',
  title: 'Smooth Operator',
  quote: 'smooth. dangerously smooth.',
  stats: [
    { label: 'Opener', value: 84 },
    { label: 'Wit', value: 95 },
    { label: 'Confidence', value: 85 },
    { label: 'Timing', value: 90 },
  ],
};

// ── Score donut ring (animated reveal) ──────────────────────────
function ScoreRing({ score, shown }: { score: number; shown: boolean }) {
  const size = 196, sw = 16, r = (size - sw) / 2;
  const c = 2 * Math.PI * r;
  const pct = Math.max(0, Math.min(100, score)) / 100;
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    let raf = 0;
    const startT = performance.now();
    const dur = 1100;
    const tick = (t: number) => {
      const p = Math.min(1, (t - startT) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.round(score * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [score]);

  return (
    <div style={{ position: 'relative', width: size, height: size, margin: '6px auto 0' }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <defs>
          <linearGradient id="rzRing" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={RZ.accent} />
            <stop offset="100%" stopColor={RZ.accentDeep} />
          </linearGradient>
        </defs>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={RZ.accentSoft} strokeWidth={sw} />
        <circle
          cx={size / 2} cy={size / 2} r={r} fill="none"
          stroke="url(#rzRing)" strokeWidth={sw} strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={shown ? c * (1 - pct) : c}
          style={{ transition: 'stroke-dashoffset 1.1s cubic-bezier(.22,.7,.25,1)' }}
        />
      </svg>
      <div style={{
        position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
      }}>
        <span style={{ fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 64,
          lineHeight: 0.9, color: RZ.text, letterSpacing: '-0.04em', fontVariantNumeric: 'tabular-nums' }}>
          {display}
        </span>
        <span style={{ fontFamily: FONT_UI, fontSize: 11.5, fontWeight: 800,
          letterSpacing: '0.12em', color: RZ.faint, textTransform: 'uppercase', marginTop: 4, whiteSpace: 'nowrap' }}>
          / 100 rizz
        </span>
      </div>
    </div>
  );
}

function StatBar({ label, value, shown, delay }: { label: string; value: number; shown: boolean; delay: number }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
      <span style={{ width: 84, flexShrink: 0, fontFamily: FONT_UI, fontSize: 14, fontWeight: 700, color: RZ.muted }}>
        {label}
      </span>
      <div style={{ flex: 1, height: 11, borderRadius: 999, background: RZ.accentSoft, overflow: 'hidden' }}>
        <div style={{
          width: shown ? `${value}%` : '0%', height: '100%', borderRadius: 999,
          background: `linear-gradient(90deg, ${RZ.accent}, ${RZ.accentDeep})`,
          transition: 'width 1s cubic-bezier(.22,.7,.25,1)', transitionDelay: `${delay}s`,
        }} />
      </div>
      <span style={{ width: 30, flexShrink: 0, textAlign: 'right', fontFamily: FONT_DISPLAY,
        fontWeight: 800, fontSize: 16, color: RZ.text, fontVariantNumeric: 'tabular-nums' }}>
        {value}
      </span>
    </div>
  );
}

// ── geometric bear for the PNG (no emoji) ───────────────────────
function drawBear(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, fill: string, face: string) {
  const s = size / 100;
  const circle = (px: number, py: number, rad: number, color: string) => {
    ctx.beginPath(); ctx.fillStyle = color;
    ctx.arc(x + px * s, y + py * s, rad * s, 0, Math.PI * 2); ctx.fill();
  };
  const ellipse = (px: number, py: number, rx: number, ry: number, color: string, alpha = 1) => {
    ctx.save(); ctx.globalAlpha = alpha; ctx.beginPath(); ctx.fillStyle = color;
    ctx.ellipse(x + px * s, y + py * s, rx * s, ry * s, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  };
  circle(27, 27, 15, fill); circle(73, 27, 15, fill);
  circle(27, 27, 6.5, face); circle(73, 27, 6.5, face);
  circle(50, 56, 35, fill);
  ellipse(50, 67, 17, 13.5, face, 0.92);
  circle(38, 50, 3.6, face); circle(62, 50, 3.6, face);
  ellipse(50, 60, 4.6, 3.4, fill);
}

function rr(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  if (typeof ctx.roundRect === 'function') { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); return; }
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

async function renderCard(): Promise<Blob | null> {
  const W = 1080, H = 1350;
  const canvas = document.createElement('canvas');
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  try { await (document as Document & { fonts?: FontFaceSet }).fonts?.ready; } catch { /* ignore */ }

  const cx = W / 2;

  // background
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#fffaf0'); bg.addColorStop(1, '#fdf4e2');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

  // card
  const m = 56;
  ctx.fillStyle = '#fffdf8';
  ctx.strokeStyle = RZ.line; ctx.lineWidth = 3;
  rr(ctx, m, m, W - m * 2, H - m * 2, 48); ctx.fill(); ctx.stroke();

  // header: geometric bear + wordmark + pill
  drawBear(ctx, m + 50, 110, 58, RZ.accent, RZ.text);
  ctx.textAlign = 'left';
  ctx.fillStyle = RZ.text;
  ctx.font = `800 52px ${FONT_DISPLAY}`;
  ctx.fillText('Rizzly', m + 130, 158);
  ctx.fillStyle = RZ.accent; ctx.fillText('.', m + 130 + ctx.measureText('Rizzly').width, 158);
  // pill
  ctx.textAlign = 'right';
  ctx.fillStyle = RZ.accentDeep;
  ctx.font = `800 28px ${FONT_UI}`;
  ctx.fillText('RIZZ REPORT', W - m - 50, 150);

  // ring
  const gcx = cx, gcy = 430, r = 150, lw = 28;
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.strokeStyle = RZ.accentSoft; ctx.lineWidth = lw;
  ctx.arc(gcx, gcy, r, 0, Math.PI * 2); ctx.stroke();
  const start = -Math.PI / 2, end = start + (REPORT.score / 100) * Math.PI * 2;
  const grad = ctx.createLinearGradient(gcx - r, gcy - r, gcx + r, gcy + r);
  grad.addColorStop(0, RZ.accent); grad.addColorStop(1, RZ.accentDeep);
  ctx.beginPath(); ctx.strokeStyle = grad; ctx.lineWidth = lw;
  ctx.arc(gcx, gcy, r, start, end); ctx.stroke();
  ctx.textAlign = 'center';
  ctx.fillStyle = RZ.text; ctx.font = `800 130px ${FONT_DISPLAY}`;
  ctx.fillText(String(REPORT.score), gcx, gcy + 34);
  ctx.fillStyle = RZ.faint; ctx.font = `800 28px ${FONT_UI}`;
  ctx.fillText('/ 100 RIZZ', gcx, gcy + 90);

  // grade chip + title
  const chip = 64, chipX = cx - 190, chipY = 650;
  ctx.fillStyle = RZ.accent; rr(ctx, chipX, chipY, chip, chip, 18); ctx.fill();
  ctx.fillStyle = RZ.onAccent; ctx.font = `800 30px ${FONT_DISPLAY}`; ctx.textAlign = 'center';
  ctx.fillText(REPORT.grade, chipX + chip / 2, chipY + chip / 2 + 11);
  ctx.textAlign = 'left'; ctx.fillStyle = RZ.accentDeep; ctx.font = `800 40px ${FONT_DISPLAY}`;
  ctx.fillText(REPORT.title, chipX + chip + 22, chipY + chip / 2 + 14);

  // stat bars
  const bx = m + 70, bw = W - (m + 70) * 2; let by = 800;
  REPORT.stats.forEach((st) => {
    ctx.textAlign = 'left'; ctx.fillStyle = RZ.muted; ctx.font = `700 30px ${FONT_UI}`;
    ctx.fillText(st.label, bx, by - 14);
    ctx.textAlign = 'right'; ctx.fillStyle = RZ.text; ctx.font = `800 30px ${FONT_DISPLAY}`;
    ctx.fillText(String(st.value), bx + bw, by - 14);
    ctx.fillStyle = RZ.accentSoft; rr(ctx, bx, by, bw, 16, 8); ctx.fill();
    const fg = ctx.createLinearGradient(bx, 0, bx + bw, 0);
    fg.addColorStop(0, RZ.accent); fg.addColorStop(1, RZ.accentDeep);
    ctx.fillStyle = fg; rr(ctx, bx, by, (bw * st.value) / 100, 16, 8); ctx.fill();
    by += 76;
  });

  // quote (handwritten)
  ctx.textAlign = 'center'; ctx.fillStyle = RZ.text;
  ctx.font = `700 50px ${FONT_HAND}`;
  ctx.fillText(`“${REPORT.quote}”`, cx, by + 44);

  // footer
  drawBear(ctx, cx - 130, H - m - 78, 30, RZ.accent, RZ.text);
  ctx.textAlign = 'left'; ctx.fillStyle = RZ.muted; ctx.font = `700 28px ${FONT_UI}`;
  ctx.fillText('rizzly.app · never get left on read', cx - 88, H - m - 54);

  return new Promise((resolve) => canvas.toBlob((b) => resolve(b), 'image/png', 0.95));
}

export function RizzScoreCard() {
  const [shown, setShown] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const raf = requestAnimationFrame(() => setShown(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  const handleShare = async () => {
    setBusy(true);
    track('rizz_report_share_click', { score: REPORT.score });
    try {
      const blob = await renderCard();
      if (!blob) throw new Error('render failed');
      const file = new File([blob], 'my-rizz-report.png', { type: 'image/png' });
      const nav = navigator as Navigator & { canShare?: (d?: ShareData) => boolean };
      if (nav.canShare && nav.canShare({ files: [file] })) {
        await nav.share({ files: [file], title: 'My Rizz Report', text: SHARE_TEXT });
      } else {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url; a.download = 'my-rizz-report.png';
        document.body.appendChild(a); a.click(); a.remove();
        URL.revokeObjectURL(url);
      }
    } catch {
      /* cancelled / unsupported */
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="fade-up">
      {/* the shareable card */}
      <div style={{
        borderRadius: 24, background: 'linear-gradient(180deg, #fffaf0, #fdf4e2)',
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

        <ScoreRing score={REPORT.score} shown={shown} />

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 11, marginTop: 18 }}>
          <div style={{
            width: 46, height: 46, borderRadius: 14, flexShrink: 0,
            background: `linear-gradient(180deg, ${RZ.accent}, ${RZ.accentDeep})`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 19, color: RZ.onAccent,
            boxShadow: `0 3px 0 ${RZ.shadow}`,
          }}>{REPORT.grade}</div>
          <span style={{ fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 22,
            letterSpacing: '-0.03em', color: RZ.accentDeep, whiteSpace: 'nowrap' }}>{REPORT.title}</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 24 }}>
          {REPORT.stats.map((s, i) => (
            <StatBar key={s.label} label={s.label} value={s.value} shown={shown} delay={0.15 + i * 0.1} />
          ))}
        </div>

        <div style={{ height: 1, background: RZ.lineSoft, margin: '22px 0 0' }} />
        <p style={{ margin: '16px 0 0', textAlign: 'center', fontFamily: FONT_HAND,
          fontWeight: 700, fontSize: 22, color: RZ.text, lineHeight: 1.12 }}>
          “{REPORT.quote}”
        </p>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7, marginTop: 22 }}>
          <BearMark size={16} />
          <span style={{ fontFamily: FONT_UI, fontSize: 11.5, fontWeight: 700, color: RZ.muted, whiteSpace: 'nowrap' }}>
            rizzly.app · never get left on read
          </span>
        </div>
      </div>

      <div style={{ marginTop: 18 }}>
        <RPrimaryButton onClick={handleShare}>
          {busy ? 'building your report…' : 'Share my rizz report'}
        </RPrimaryButton>
      </div>
    </div>
  );
}
