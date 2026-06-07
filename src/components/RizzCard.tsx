import { useState } from 'react';
import { RZ, BearMark, FONT_DISPLAY, FONT_UI } from '../brand';
import { track } from '../analytics';

interface RizzCardProps {
  /** "Without Rizzly" score, 0–100 */
  before: number;
  /** "With Rizzly" score, 0–100 */
  after: number;
}

const CAPTION =
  'my texting just got a glow-up 📈 rizz-check yourself free → rizzly.app  ' +
  '#rizz #rizzly #rizzcheck #dating #datingtips #texting';

// ── tiers ───────────────────────────────────────────────────────
function tier(score: number): string {
  if (score >= 90) return 'main character ✨';
  if (score >= 75) return 'certified rizzler';
  if (score >= 55) return 'mid, honestly';
  if (score >= 35) return 'dry texter 🏜️';
  return 'left on read 💀';
}

// ── rounded-rect path (fallback for older canvas) ───────────────
function rr(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  if (typeof ctx.roundRect === 'function') {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    return;
  }
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

// ── render the shareable card to a PNG blob (1080×1350, 4:5) ─────
async function renderCard(before: number, after: number): Promise<Blob | null> {
  const W = 1080;
  const H = 1350;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  // make sure brand fonts are loaded before we draw text
  try {
    await (document as Document & { fonts?: FontFaceSet }).fonts?.ready;
  } catch {
    /* ignore */
  }

  const cx = W / 2;

  // background
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#fffdf7');
  bg.addColorStop(0.55, '#fdf7ec');
  bg.addColorStop(1, '#f0e6cd');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // inner card
  const m = 60;
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = 'rgba(31,27,22,0.10)';
  ctx.lineWidth = 3;
  rr(ctx, m, m, W - m * 2, H - m * 2, 48);
  ctx.fill();
  ctx.stroke();

  ctx.textAlign = 'center';

  // wordmark
  ctx.fillStyle = RZ.text;
  ctx.font = `800 56px ${FONT_DISPLAY}`;
  ctx.fillText('Rizzly', cx, 190);
  ctx.fillStyle = RZ.accentDeep;
  ctx.font = `800 30px ${FONT_UI}`;
  ctx.fillText('· RIZZ SCORE ·', cx, 236);

  // title
  ctx.fillStyle = RZ.text;
  ctx.font = `800 66px ${FONT_DISPLAY}`;
  ctx.fillText('my texting glow-up', cx, 330);

  // ── score blocks ──────────────────────────────────────────────
  const blockY = 430;
  const blockH = 300;
  const blockW = (W - m * 2 - 60) / 2;
  const leftX = m + 20;
  const rightX = leftX + blockW + 20;

  // before block
  ctx.fillStyle = '#fbeceb';
  ctx.strokeStyle = 'rgba(255,107,94,0.35)';
  ctx.lineWidth = 2.5;
  rr(ctx, leftX, blockY, blockW, blockH, 32);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = RZ.muted;
  ctx.font = `800 26px ${FONT_UI}`;
  ctx.fillText('WITHOUT RIZZLY', leftX + blockW / 2, blockY + 56);
  ctx.fillStyle = RZ.spark;
  ctx.font = `800 130px ${FONT_DISPLAY}`;
  ctx.fillText(String(before), leftX + blockW / 2, blockY + 192);
  ctx.font = `700 30px ${FONT_UI}`;
  ctx.fillText(tier(before), leftX + blockW / 2, blockY + 252);

  // after block
  ctx.fillStyle = '#fff6df';
  ctx.strokeStyle = 'rgba(255,194,51,0.55)';
  ctx.lineWidth = 2.5;
  rr(ctx, rightX, blockY, blockW, blockH, 32);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = RZ.muted;
  ctx.font = `800 26px ${FONT_UI}`;
  ctx.fillText('WITH RIZZLY', rightX + blockW / 2, blockY + 56);
  ctx.fillStyle = RZ.accentDeep;
  ctx.font = `800 130px ${FONT_DISPLAY}`;
  ctx.fillText(String(after), rightX + blockW / 2, blockY + 192);
  ctx.font = `700 30px ${FONT_UI}`;
  ctx.fillStyle = RZ.good;
  ctx.fillText(tier(after), rightX + blockW / 2, blockY + 252);

  // delta pill
  const delta = Math.max(0, after - before);
  const pillY = blockY + blockH + 70;
  ctx.fillStyle = RZ.good;
  ctx.font = `800 64px ${FONT_DISPLAY}`;
  ctx.fillText(`+${delta} glow-up 📈`, cx, pillY);

  // divider
  ctx.strokeStyle = 'rgba(31,27,22,0.10)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(m + 60, pillY + 70);
  ctx.lineTo(W - m - 60, pillY + 70);
  ctx.stroke();

  // footer
  ctx.fillStyle = RZ.text;
  ctx.font = `800 40px ${FONT_DISPLAY}`;
  ctx.fillText('🐻 rizzly.app', cx, pillY + 150);
  ctx.fillStyle = RZ.muted;
  ctx.font = `600 30px ${FONT_UI}`;
  ctx.fillText('never get left on read again', cx, pillY + 200);

  return new Promise((resolve) => canvas.toBlob((b) => resolve(b), 'image/png', 0.95));
}

export function RizzCard({ before, after }: RizzCardProps) {
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);
  const delta = Math.max(0, after - before);

  const handleShare = async () => {
    setBusy(true);
    track('rizz_card_share_click', { before, after, delta });
    try {
      const blob = await renderCard(before, after);
      if (!blob) throw new Error('render failed');
      const file = new File([blob], 'my-rizz-glowup.png', { type: 'image/png' });

      const nav = navigator as Navigator & {
        canShare?: (data?: ShareData) => boolean;
      };
      // Native share sheet with the image (mobile) — best for TikTok/IG
      if (nav.canShare && nav.canShare({ files: [file] })) {
        await nav.share({
          files: [file],
          title: 'My Rizz glow-up',
          text: CAPTION,
        });
      } else {
        // Desktop fallback: download the PNG
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'my-rizz-glowup.png';
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
      }
    } catch {
      /* user cancelled or share unsupported — no-op */
    } finally {
      setBusy(false);
    }
  };

  const handleCopyCaption = () => {
    navigator.clipboard?.writeText(CAPTION).catch(() => {});
    setCopied(true);
    track('rizz_card_caption_copy');
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="rizz-card-wrap fade-up">
      {/* the visible, screenshot-able card */}
      <div className="rizz-card" id="rizz-card">
        <div className="rizz-card-top">
          <BearMark size={22} />
          <span style={{ fontFamily: FONT_DISPLAY, fontWeight: 800, fontSize: 18, color: RZ.text }}>
            Rizzly
          </span>
          <span className="rizz-card-kicker">rizz score</span>
        </div>

        <div className="rizz-card-title">my texting glow-up</div>

        <div className="rizz-card-scores">
          <div className="rizz-block before">
            <span className="rizz-block-label">without rizzly</span>
            <span className="rizz-block-num">{before}</span>
            <span className="rizz-block-tier">{tier(before)}</span>
          </div>
          <div className="rizz-block after">
            <span className="rizz-block-label">with rizzly</span>
            <span className="rizz-block-num">{after}</span>
            <span className="rizz-block-tier">{tier(after)}</span>
          </div>
        </div>

        <div className="rizz-card-delta">+{delta} glow-up 📈</div>

        <div className="rizz-card-foot">🐻 rizzly.app · never get left on read</div>
      </div>

      {/* actions */}
      <div className="rizz-card-actions">
        <button className="btn-yellow full" onClick={handleShare} disabled={busy}>
          {busy ? 'building your card…' : 'Share my glow-up 📲'}
        </button>
        <button className="rizz-copy-cap" onClick={handleCopyCaption}>
          {copied ? '✓ caption copied' : 'copy TikTok caption'}
        </button>
      </div>
      <p className="rizz-card-hint">
        Post it on TikTok with the sound. Every share is a free ad. 🐻
      </p>
    </div>
  );
}
