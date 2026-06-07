import { BearMark, Wordmark, RZ, FONT_UI, hexA } from '../brand';
import { track } from '../analytics';

interface NavProps {
  count: number | null;
  onCTA: () => void;
}
export function Nav({ count, onCTA }: NavProps) {
  return (
    <nav className="nav">
      <div className="container">
        <div className="nav-inner">
          <a href="/" style={{ display: 'flex', alignItems: 'center', gap: 9, textDecoration: 'none' }}>
            <BearMark size={28} />
            <Wordmark size={19} />
          </a>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {/* live count pill — desktop only, shown once the real count loads */}
            {count != null && (
            <div style={{
              display: 'flex', alignItems: 'center', gap: 7,
              background: hexA(RZ.accent, 0.10),
              border: `1px solid ${hexA(RZ.accent, 0.28)}`,
              borderRadius: 999, padding: '5px 11px',
              fontFamily: FONT_UI, fontSize: 11.5, fontWeight: 700, color: RZ.accentDeep,
              whiteSpace: 'nowrap',
            }} className="nav-count">
              <span style={{ width: 6, height: 6, borderRadius: 999, background: RZ.accent, animation: 'rzpulse 2s ease-in-out infinite', display: 'inline-block' }} />
              {count.toLocaleString()} on the list
            </div>
            )}

            <button
              className="btn-yellow"
              style={{ padding: '9px 16px', fontSize: 13.5 }}
              onClick={() => { track('nav_cta_click'); onCTA(); }}
            >
              Join →
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 480px) { .nav-count { display: none !important; } }
      `}</style>
    </nav>
  );
}
