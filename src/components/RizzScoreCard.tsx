import { useEffect, useState } from 'react';
import {
  RZ, FONT_DISPLAY, FONT_UI, FONT_HAND,
  BearMark, Wordmark, RPrimaryButton,
} from '../brand';
import { track } from '../analytics';

const SITE_URL = 'https://rizzly.live';
const SHARE_TEXT = `just scored ${89}/100 on my rizz report 🐻📈 check yours →`;

const REPORT = {
  score: 89,
  grade: 'A-',
  title: 'Smooth Operator',
  quote: 'smooth. dangerously smooth.',
  stats: [
    { label: 'Opener',      value: 84 },
    { label: 'Wit',         value: 95 },
    { label: 'Confidence',  value: 85 },
    { label: 'Timing',      value: 90 },
  ],
};

// ── Score donut ring ────────────────────────────────────────────
function ScoreRing({ score, shown }: { score: number; shown: boolean }) {
  const size = 176, sw = 14, r = (size - sw) / 2;
  const c = 2 * Math.PI * r;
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
    <div style={{ position: 'relative', width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <defs>
          <linearGradient id="rzRingG" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={RZ.accent} />
            <stop offset="100%" stopColor={RZ.accentDeep} />
          </linearGradient>
        </defs>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none"
          stroke={RZ.accentSoft} strokeWidth={sw} />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none"
          stroke="url(#rzRingG)" strokeWidth={sw} strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={shown ? c * (1 - score / 100) : c}
          style={{ transition: 'stroke-dashoffset 1.1s cubic-bezier(.22,.7,.25,1)' }}
        />
      </svg>
      <div style={{
        position: 'absolute', inset: 0,
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      }}>
        <span style={{
          fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 58,
          lineHeight: 0.9, color: RZ.text, letterSpacing: '-0.04em',
          fontVariantNumeric: 'tabular-nums',
        }}>{display}</span>
        <span style={{
          fontFamily: FONT_UI, fontSize: 10.5, fontWeight: 800,
          letterSpacing: '0.12em', color: RZ.faint,
          textTransform: 'uppercase', marginTop: 5, whiteSpace: 'nowrap',
        }}>/ 100 rizz</span>
      </div>
    </div>
  );
}

// ── Stat bar ────────────────────────────────────────────────────
function StatBar({ label, value, shown, delay }: { label: string; value: number; shown: boolean; delay: number }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <span style={{ width: 82, flexShrink: 0, fontFamily: FONT_UI, fontSize: 13, fontWeight: 700, color: RZ.muted }}>
        {label}
      </span>
      <div style={{ flex: 1, height: 8, borderRadius: 999, background: RZ.accentSoft, overflow: 'hidden' }}>
        <div style={{
          width: shown ? `${value}%` : '0%', height: '100%', borderRadius: 999,
          background: `linear-gradient(90deg, ${RZ.accent}, ${RZ.accentDeep})`,
          transition: `width 1s cubic-bezier(.22,.7,.25,1) ${delay}s`,
        }} />
      </div>
      <span style={{
        width: 28, flexShrink: 0, textAlign: 'right',
        fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 15,
        color: RZ.text, fontVariantNumeric: 'tabular-nums',
      }}>{value}</span>
    </div>
  );
}

// ── Canvas render for PNG share ─────────────────────────────────
function drawBear(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, fill: string, face: string) {
  const s = size / 100;
  const circ = (px: number, py: number, rad: number, color: string) => {
    ctx.beginPath(); ctx.fillStyle = color;
    ctx.arc(x + px * s, y + py * s, rad * s, 0, Math.PI * 2); ctx.fill();
  };
  const ell = (px: number, py: number, rx: number, ry: number, color: string, a = 1) => {
    ctx.save(); ctx.globalAlpha = a; ctx.beginPath(); ctx.fillStyle = color;
    ctx.ellipse(x + px * s, y + py * s, rx * s, ry * s, 0, 0, Math.PI * 2);
    ctx.fill(); ctx.restore();
  };
  circ(27, 27, 15, fill); circ(73, 27, 15, fill);
  circ(27, 27, 6.5, face); circ(73, 27, 6.5, face);
  circ(50, 56, 35, fill);
  ell(50, 67, 17, 13.5, face, 0.92);
  circ(38, 50, 3.6, face); circ(62, 50, 3.6, face);
  ell(50, 60, 4.6, 3.4, fill);
}

function rr(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, rad: number) {
  if (typeof ctx.roundRect === 'function') { ctx.beginPath(); ctx.roundRect(x, y, w, h, rad); return; }
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

async function renderCard(): Promise<Blob | null> {
  const W = 1080, H = 1480;
  const canvas = document.createElement('canvas');
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  try { await (document as Document & { fonts?: FontFaceSet }).fonts?.ready; } catch { /* ok */ }

  const m = 54, cx = W / 2;

  // ── background
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#fffdf7'); bg.addColorStop(1, '#fdf7ec');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

  // ── card shell
  ctx.fillStyle = '#ffffff';
  ctx.shadowColor = 'rgba(60,45,15,0.18)'; ctx.shadowBlur = 80; ctx.shadowOffsetY = 20;
  rr(ctx, m, m, W - m * 2, H - m * 2, 52); ctx.fill();
  ctx.shadowColor = 'transparent';
  ctx.strokeStyle = 'rgba(31,27,22,0.08)'; ctx.lineWidth = 2;
  rr(ctx, m, m, W - m * 2, H - m * 2, 52); ctx.stroke();

  // ── header strip (cream tinted)
  const hh = 120;
  ctx.fillStyle = '#fdf7ec';
  ctx.beginPath();
  if (typeof ctx.roundRect === 'function') {
    ctx.roundRect(m, m, W - m * 2, hh, [52, 52, 0, 0]);
  } else {
    rr(ctx, m, m, W - m * 2, hh, 52);
  }
  ctx.fill();
  ctx.strokeStyle = 'rgba(31,27,22,0.08)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(m, m + hh); ctx.lineTo(W - m, m + hh); ctx.stroke();

  // ── header: bear + wordmark
  drawBear(ctx, m + 54, m + 54, 62, RZ.accent, RZ.text);
  ctx.textAlign = 'left'; ctx.fillStyle = RZ.text;
  ctx.font = `800 54px ${FONT_DISPLAY}`;
  ctx.fillText('Rizzly', m + 138, m + 76);
  ctx.fillStyle = RZ.accent;
  ctx.fillText('.', m + 138 + ctx.measureText('Rizzly').width, m + 76);

  // ── RIZZ REPORT pill (top right)
  const pillText = 'RIZZ REPORT';
  ctx.font = `800 26px ${FONT_UI}`;
  const pw = ctx.measureText(pillText).width + 40;
  const ph = 52, px = W - m - 54 - pw, py = m + 34;
  ctx.fillStyle = RZ.accentSoft;
  rr(ctx, px, py, pw, ph, ph / 2); ctx.fill();
  ctx.textAlign = 'center'; ctx.fillStyle = RZ.accentDeep;
  ctx.fillText(pillText, px + pw / 2, py + 34);

  // ── score ring
  const gcx = cx, gcy = m + hh + 200, gr = 154, lw = 26;
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.strokeStyle = RZ.accentSoft; ctx.lineWidth = lw;
  ctx.arc(gcx, gcy, gr, 0, Math.PI * 2); ctx.stroke();
  const start = -Math.PI / 2, end = start + (REPORT.score / 100) * Math.PI * 2;
  const rGrad = ctx.createLinearGradient(gcx - gr, gcy - gr, gcx + gr, gcy + gr);
  rGrad.addColorStop(0, RZ.accent); rGrad.addColorStop(1, RZ.accentDeep);
  ctx.beginPath(); ctx.strokeStyle = rGrad; ctx.lineWidth = lw;
  ctx.arc(gcx, gcy, gr, start, end); ctx.stroke();
  ctx.textAlign = 'center';
  ctx.fillStyle = RZ.text; ctx.font = `800 136px ${FONT_DISPLAY}`;
  ctx.fillText(String(REPORT.score), gcx, gcy + 44);
  ctx.fillStyle = RZ.faint; ctx.font = `800 30px ${FONT_UI}`;
  ctx.fillText('/ 100 RIZZ', gcx, gcy + 96);

  // ── grade chip + title
  const chipSz = 72, chipX = cx - 200, chipY = m + hh + 430;
  ctx.fillStyle = RZ.accent; rr(ctx, chipX, chipY, chipSz, chipSz, 20); ctx.fill();
  ctx.fillStyle = RZ.onAccent; ctx.font = `800 34px ${FONT_DISPLAY}`; ctx.textAlign = 'center';
  ctx.fillText(REPORT.grade, chipX + chipSz / 2, chipY + chipSz / 2 + 12);
  ctx.textAlign = 'left'; ctx.fillStyle = RZ.accentDeep; ctx.font = `800 44px ${FONT_DISPLAY}`;
  ctx.fillText(REPORT.title, chipX + chipSz + 24, chipY + chipSz / 2 + 16);

  // ── stat bars
  const bx = m + 72, bw = W - (m + 72) * 2; let by = m + hh + 590;
  REPORT.stats.forEach(st => {
    ctx.textAlign = 'left'; ctx.fillStyle = RZ.muted; ctx.font = `700 32px ${FONT_UI}`;
    ctx.fillText(st.label, bx, by - 16);
    ctx.textAlign = 'right'; ctx.fillStyle = RZ.text; ctx.font = `800 32px ${FONT_DISPLAY}`;
    ctx.fillText(String(st.value), bx + bw, by - 16);
    ctx.fillStyle = RZ.accentSoft; rr(ctx, bx, by, bw, 18, 9); ctx.fill();
    const fg = ctx.createLinearGradient(bx, 0, bx + bw, 0);
    fg.addColorStop(0, RZ.accent); fg.addColorStop(1, RZ.accentDeep);
    ctx.fillStyle = fg; rr(ctx, bx, by, (bw * st.value) / 100, 18, 9); ctx.fill();
    by += 84;
  });

  // ── divider
  by += 20;
  ctx.strokeStyle = 'rgba(31,27,22,0.08)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx + bw, by); ctx.stroke();

  // ── quote
  ctx.textAlign = 'center'; ctx.fillStyle = RZ.text;
  ctx.font = `700 56px ${FONT_HAND}`;
  ctx.fillText(`"${REPORT.quote}"`, cx, by + 72);

  // ── footer strip
  const fh = 110, fy = H - m - fh;
  ctx.fillStyle = '#fdf7ec';
  ctx.beginPath();
  if (typeof ctx.roundRect === 'function') {
    ctx.roundRect(m, fy, W - m * 2, fh, [0, 0, 52, 52]);
  } else {
    rr(ctx, m, fy, W - m * 2, fh, 52);
  }
  ctx.fill();
  ctx.strokeStyle = 'rgba(31,27,22,0.08)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(m, fy); ctx.lineTo(W - m, fy); ctx.stroke();

  drawBear(ctx, cx - 148, fy + 52, 36, RZ.accent, RZ.text);
  ctx.textAlign = 'left'; ctx.fillStyle = RZ.muted; ctx.font = `700 30px ${FONT_UI}`;
  ctx.fillText('rizzly.live — never get left on read', cx - 98, fy + 66);

  return new Promise(res => canvas.toBlob(b => res(b), 'image/png', 0.95));
}

// ── Component ───────────────────────────────────────────────────
export function RizzScoreCard() {
  const [shown, setShown] = useState(false);
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);
  const [shareState, setShareState] = useState<'idle' | 'done'>('idle');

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
        await nav.share({
          files: [file],
          title: 'My Rizz Report — Rizzly',
          text: SHARE_TEXT,
          url: SITE_URL,
        });
        setShareState('done');
        setTimeout(() => setShareState('idle'), 2500);
      } else {
        // fallback: download the image and copy the link
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url; a.download = 'my-rizz-report.png';
        document.body.appendChild(a); a.click(); a.remove();
        URL.revokeObjectURL(url);
        navigator.clipboard?.writeText(SITE_URL).catch(() => {});
        setShareState('done');
        setTimeout(() => setShareState('idle'), 2500);
      }
    } catch {
      /* cancelled */
    } finally {
      setBusy(false);
    }
  };

  const copyLink = () => {
    navigator.clipboard?.writeText(SITE_URL).catch(() => {});
    setCopied(true);
    track('rizz_report_link_copy');
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="fade-up">
      {/* ── Card ── */}
      <div style={{
        borderRadius: 24, overflow: 'hidden',
        border: `1px solid ${RZ.line}`,
        boxShadow: '0 4px 0 rgba(31,27,22,0.05), 0 28px 56px -28px rgba(60,45,15,0.38)',
      }}>
        {/* header strip */}
        <div style={{
          background: RZ.bg,
          borderBottom: `1px solid ${RZ.line}`,
          padding: '14px 18px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <BearMark size={24} />
            <Wordmark size={17} />
          </div>
          <div style={{
            fontFamily: FONT_UI, fontSize: 10.5, fontWeight: 800,
            letterSpacing: '0.1em', textTransform: 'uppercase',
            color: RZ.accentDeep,
            background: RZ.accentSoft, border: `1px solid ${RZ.accentBorder}`,
            borderRadius: 999, padding: '4px 11px',
          }}>
            Rizz Report
          </div>
        </div>

        {/* body */}
        <div style={{ background: 'linear-gradient(180deg, #ffffff 0%, #fdf7ec 100%)', padding: '22px 20px 20px' }}>
          {/* score + grade row */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20 }}>
            <ScoreRing score={REPORT.score} shown={shown} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div style={{
                width: 52, height: 52, borderRadius: 14, flexShrink: 0,
                background: `linear-gradient(180deg, ${RZ.accent}, ${RZ.accentDeep})`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 22, color: RZ.onAccent,
                boxShadow: `0 3px 0 ${RZ.shadow}`,
              }}>{REPORT.grade}</div>
              <span style={{
                fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 18,
                letterSpacing: '-0.02em', color: RZ.accentDeep, lineHeight: 1.1,
              }}>{REPORT.title}</span>
            </div>
          </div>

          {/* stat bars */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 22 }}>
            {REPORT.stats.map((s, i) => (
              <StatBar key={s.label} label={s.label} value={s.value} shown={shown} delay={0.15 + i * 0.08} />
            ))}
          </div>

          {/* divider + quote */}
          <div style={{ height: 1, background: RZ.lineSoft, margin: '18px 0 14px' }} />
          <p style={{
            margin: 0, textAlign: 'center',
            fontFamily: FONT_HAND, fontWeight: 700, fontSize: 20,
            color: RZ.text, lineHeight: 1.2,
          }}>
            "{REPORT.quote}"
          </p>
        </div>

        {/* footer strip */}
        <div style={{
          background: RZ.bg, borderTop: `1px solid ${RZ.line}`,
          padding: '10px 18px',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7,
        }}>
          <BearMark size={14} />
          <span style={{ fontFamily: FONT_UI, fontSize: 11, fontWeight: 700, color: RZ.muted }}>
            rizzly.live · never get left on read
          </span>
        </div>
      </div>

      {/* ── Share button ── */}
      <div style={{ marginTop: 16 }}>
        <RPrimaryButton onClick={handleShare} sub={shareState === 'done' ? undefined : 'image + link'}>
          {busy ? 'building…' : shareState === 'done' ? '🎉 shared — go flex!' : 'Share my rizz report'}
        </RPrimaryButton>
      </div>

      {/* ── Copy-link row ── */}
      <div style={{
        marginTop: 10, display: 'flex', alignItems: 'center', gap: 8,
        background: RZ.surface, border: `1px solid ${RZ.line}`,
        borderRadius: 14, padding: '8px 8px 8px 14px',
        boxShadow: '0 2px 0 rgba(31,27,22,0.04)',
      }}>
        <span style={{
          flex: 1, fontFamily: FONT_UI, fontSize: 13, fontWeight: 600,
          color: RZ.muted, overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis',
        }}>
          {SITE_URL}
        </span>
        <button
          onClick={copyLink}
          style={{
            flexShrink: 0, cursor: 'pointer', border: 'none', borderRadius: 9,
            padding: '7px 14px',
            fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 13,
            background: copied ? 'rgba(31,157,99,0.14)' : RZ.accent,
            color: copied ? '#1f9d63' : RZ.onAccent,
            boxShadow: copied ? 'none' : `0 2px 0 ${RZ.shadow}`,
            transition: 'all .15s',
          }}
        >
          {copied ? '✓ Copied' : 'Copy link'}
        </button>
      </div>
    </div>
  );
}
