import { BearMark, Wordmark } from '../brand';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <BearMark size={22} />
            <Wordmark size={17} />
          </div>
          <div className="footer-links">
            <a href="/privacy">Privacy</a>
            <a href="/terms">Terms</a>
            <a href="/refunds">Refunds</a>
            <a href="/delete">Delete my data</a>
            <a href="/cookies">Cookies</a>
            <a href="mailto:hi@rizzly.live">Contact</a>
          </div>
          <div className="footer-copy">
            🔒 Private · No spam · Unsubscribe anytime
          </div>
        </div>
      </div>
    </footer>
  );
}
