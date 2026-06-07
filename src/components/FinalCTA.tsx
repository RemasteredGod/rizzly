import { RZ, FONT_DISPLAY, Mark, Scribble } from '../brand';
import { SignupForm } from './SignupForm';
import type { WaitlistStatus } from '../hooks/useWaitlist';

interface FinalCTAProps {
  ws: WaitlistStatus;
  onSubmit: (email: string) => void;
}
export function FinalCTA({ ws, onSubmit }: FinalCTAProps) {
  return (
    <section className="final-cta" style={{ padding: '80px 0' }}>
      <div className="container">
        <div style={{ maxWidth: 520, margin: '0 auto', textAlign: 'center' }}>
          <Scribble size={24} style={{ display: 'block', marginBottom: 10, transform: 'rotate(-1.5deg)' }}>
            don't sleep on this
          </Scribble>

          <h2 style={{
            fontFamily: FONT_DISPLAY, fontWeight: 800,
            fontSize: 'clamp(32px, 6vw, 54px)',
            letterSpacing: '-0.04em', lineHeight: 0.97,
            marginBottom: 16, color: RZ.text,
          }}>
            Your texting era<br />starts <Mark>now</Mark>.
          </h2>

          <p style={{ color: RZ.muted, fontSize: 16.5, lineHeight: 1.5, marginBottom: 28 }}>
            4,000+ overthinkers are already on the list. First access, exclusive launch discount — no card needed.
          </p>

          <SignupForm ws={ws} onSubmit={onSubmit} size="large" ctaLabel="Get my early access 🐻" />
        </div>
      </div>
    </section>
  );
}
