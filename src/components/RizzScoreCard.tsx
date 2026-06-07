import { useEffect, useState } from 'react';
import { RZ, BearMark, FONT_DISPLAY, FONT_UI } from '../brand';
import { track } from '../analytics';

const SHARE_TEXT = 'just got my rizz report 🐻📈 rizzly.app';

interface Metric { label: string; value: number; }

// ── score → grade / tier / verdict ──────────────────────────────
function grade(s: number): string {
  if (s >= 97) return 'S';
  if (s >= 93) return 'A+';
  if (s >= 90) return 'A';
  if (s >= 86) return 'A-';
  if (s >= 80) return 'B+';
  return 'B';
}
function tier(s: number): string {
  if (s >= 95) return 'Elite Rizzler';
  if (s >= 90) return 'Certified Rizzler';
  if (s >= 85) return 'Smooth Operator';
  return 'Rising Talent';
}
function verdict(s: number): string {
  if (s >= 95) return 'elite. you could rizz your way out of anything.';
  if (s >= 90) return 'you text back fast AND funny. lethal combo.';
  if (s >= 85) return 'smooth. dangerously smooth.';
  return 'the glow-up is real. keep going.';
}

// ── one-time randomized-but-impressive data ─────────────────────
function makeData() {
  const rnd = (min: number, max: number) => min + Math.floor(Math.random() * (max - min + 1));
  const metrics: Metric[] = [
    { label: 'Opener', value: rnd(84, 97) },
    { label: 'Wit', value: rnd(88, 99) },
    { label: 'Confidence', value: rnd(82, 96) },
    { label: 'Timing', value: rnd(85, 98) },
  ];
  const overall = Math.round(metrics.reduce((a, m) => a + m.value, 0) / metrics.length);
  return { metrics, overall };
}

// ── rounded-rect path fallback ──────────────────────────────────
function rr(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  if (typeof ctx.roundRect === 'function') { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); return; }
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

// ── PNG export (1080×1350) ──────────────────────────────────────
async function renderCard(overall: number, metrics: Metric[]): Promise<Blob | null> {
  const W = 1080, H = 1350;
  const canvas = document.createElement('canvas');
  canvas.width = W; canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  try { await (document as Document & { fonts?: FontFaceSet }).fonts?.ready; } catch { /* ignore */ }

  const cx = W / 2;

  // background
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#fffdf7'); bg.addColorStop(0.55, '#fdf7ec'); bg.addColorStop(1, '#f0e6cd');
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

  // card
  const m = 56;
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = 'rgba(31,27,22,0.10)'; ctx.lineWidth = 3;
  rr(ctx, m, m, W - m * 2, H - m * 2, 52); ctx.fill(); ctx.stroke();

  // header
  ctx.textAlign = 'left';
  ctx.fillStyle = RZ.text;
  ctx.font = `800 46px ${FONT_DISPLAY}`;
  ctx.fillText('🐻 Rizzly', m + 56, 168);
  ctx.textAlign = 'right';
  ctx.fillStyle = RZ.accentDeep;
  ctx.font = `800 30px ${FONT_UI}`;
  ctx.fillText('RIZZ REPORT', W - m - 56, 160);

  // ── gauge ──
  const gcx = cx, gcy = 480, r = 170, lw = 40;
  ctx.lineCap = 'round';
  // track
  ctx.beginPath();
  ctx.strokeStyle = '#f0e6cd'; ctx.lineWidth = lw;
  ctx.arc(gcx, gcy, r, 0, Math.PI * 2); ctx.stroke();
  // progress
  const start = -Math.PI / 2;
  const end = start + (overall / 100) * Math.PI * 2;
  const grad = ctx.createLinearGradient(gcx - r, gcy - r, gcx + r, gcy + r);
  grad.addColorStop(0, '#ffce4d'); grad.addColorStop(1, '#1f9d63');
  ctx.beginPath();
  ctx.strokeStyle = grad; ctx.lineWidth = lw;
  ctx.arc(gcx, gcy, r, start, end); ctx.stroke();
  // center number
  ctx.textAlign = 'center';
  ctx.fillStyle = RZ.text;
  ctx.font = `800 150px ${FONT_DISPLAY}`;
  ctx.fillText(String(overall), gcx, gcy + 36);
  ctx.fillStyle = RZ.faint;
  ctx.font = `800 34px ${FONT_UI}`;
  ctx.fillText('/ 100 RIZZ', gcx, gcy + 96);

  // grade + tier
  ctx.fillStyle = RZ.accentDeep;
  ctx.font = `800 58px ${FONT_DISPLAY}`;
  ctx.fillText(`${grade(overall)} · ${tier(overall)}`, cx, 760);

  // ── metric bars ──
  const bx = m + 70, bw = W - (m + 70) * 2;
  let by = 850;
  metrics.forEach((mt) => {
    ctx.textAlign = 'left';
    ctx.fillStyle = RZ.muted;
    ctx.font = `800 30px ${FONT_UI}`;
    ctx.fillText(mt.label, bx, by - 16);
    ctx.textAlign = 'right';
    ctx.fillStyle = RZ.text;
    ctx.font = `800 30px ${FONT_DISPLAY}`;
    ctx.fillText(String(mt.value), bx + bw, by - 16);
    // track
    ctx.fillStyle = '#f0e6cd';
    rr(ctx, bx, by, bw, 18, 9); ctx.fill();
    // fill
    ctx.fillStyle = RZ.accent;
    rr(ctx, bx, by, (bw * mt.value) / 100, 18, 9); ctx.fill();
    by += 78;
  });

  // verdict
  ctx.textAlign = 'center';
  ctx.fillStyle = RZ.text;
  ctx.font = `700 italic 34px ${FONT_UI}`;
  ctx.fillText(`“${verdict(overall)}”`, cx, by + 40);

  // footer
  ctx.fillStyle = RZ.muted;
  ctx.font = `700 30px ${FONT_UI}`;
  ctx.fillText('🐻 rizzly.app · never get left on read', cx, H - m - 40);

  return new Promise((resolve) => canvas.toBlob((b) => resolve(b), 'image/png', 0.95));
}

export function RizzScoreCard() {
  // generate data once
  const [{ metrics, overall }] = useState(makeData);
  const [display, setDisplay] = useState(0);
  const [shown, setShown] = useState(false);
  const [busy, setBusy] = useState(false);

  // count-up + reveal animation
  useEffect(() => {
    const raf = requestAnimationFrame(() => setShown(true));
    return () => cancelAnimationFrame(raf);
  }, []);
  useEffect(() => {
    let raf = 0;
    const startT = performance.now();
    const dur = 1100;
    const tick = (t: number) => {
      const p = Math.min(1, (t - startT) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.round(overall * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [overall]);

  // gauge geometry
  const R = 78;
  const C = 2 * Math.PI * R;
  const offset = shown ? C * (1 - overall / 100) : C;

  const handleShare = async () => {
    setBusy(true);
    track('rizz_report_share_click', { overall });
    try {
      const blob = await renderCard(overall, metrics);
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
    <div className="rzc-wrap fade-up">
      <div className="rzc">
        <div className="rzc-head">
          <div className="rzc-brand">
            <BearMark size={20} />
            <span>Rizzly</span>
          </div>
          <span className="rzc-tag">rizz report</span>
        </div>

        <div className="rzc-gauge">
          <svg viewBox="0 0 180 180" width="180" height="180">
            <defs>
              <linearGradient id="rzcg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#ffce4d" />
                <stop offset="100%" stopColor="#1f9d63" />
              </linearGradient>
            </defs>
            <circle cx="90" cy="90" r={R} fill="none" stroke="#f0e6cd" strokeWidth="16" />
            <circle
              cx="90" cy="90" r={R} fill="none"
              stroke="url(#rzcg)" strokeWidth="16" strokeLinecap="round"
              strokeDasharray={C}
              strokeDashoffset={offset}
              transform="rotate(-90 90 90)"
              style={{ transition: 'stroke-dashoffset 1.1s cubic-bezier(.22,.7,.25,1)' }}
            />
          </svg>
          <div className="rzc-gauge-center">
            <span className="rzc-score">{display}</span>
            <span className="rzc-outof">/ 100 rizz</span>
          </div>
        </div>

        <div className="rzc-tier">
          <span className="rzc-grade">{grade(overall)}</span>
          {tier(overall)}
        </div>

        <div className="rzc-metrics">
          {metrics.map((mt, i) => (
            <div className="rzc-metric" key={mt.label}>
              <span className="rzc-metric-label">{mt.label}</span>
              <div className="rzc-bar">
                <div
                  className="rzc-bar-fill"
                  style={{
                    width: shown ? `${mt.value}%` : '0%',
                    transitionDelay: `${0.15 + i * 0.1}s`,
                  }}
                />
              </div>
              <span className="rzc-metric-val">{mt.value}</span>
            </div>
          ))}
        </div>

        <div className="rzc-verdict">“{verdict(overall)}”</div>

        <div className="rzc-foot">
          <BearMark size={15} />
          rizzly.app · never get left on read
        </div>
      </div>

      <button className="btn-yellow full" onClick={handleShare} disabled={busy} style={{ marginTop: 12 }}>
        {busy ? 'building your report…' : 'Share my rizz report 📲'}
      </button>
    </div>
  );
}
