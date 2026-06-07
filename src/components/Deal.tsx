import { track } from '../analytics';

interface DealProps { spots: number; }
export function Deal({ spots }: DealProps) {
  return (
    <section className="deal-section">
      <div className="container">
        <span className="section-label">The founding member deal</span>
        <h2>
          Rizz App charges <em>$363/year.</em><br />
          You pay $14.99. Once. Forever.
        </h2>
        <p className="sub">
          Lock in 50% off before launch. Your rate never goes up — even when we add features.
        </p>

        <div className="comparison">
          <div className="comp-card theirs">
            <div className="comp-tag">Them (Rizz App)</div>
            <div className="comp-name">Weekly subscription</div>
            <div className="comp-price">$363</div>
            <div className="comp-per">/year ($6.99 × 52 weeks)</div>
            <div className="comp-note">Renews every week. Miss a payment, lose access.</div>
          </div>

          <div className="comp-card ours">
            <div className="comp-tag">Rizzly Founding Member</div>
            <div className="comp-name">Annual · locked forever</div>
            <div className="comp-price">$14.99</div>
            <div className="comp-per">/year · $1.25/month</div>
            <div className="comp-note">✓ Your rate is locked in. Even after we raise prices.</div>
          </div>
        </div>

        <a
          href={import.meta.env.VITE_STRIPE_PAYMENT_LINK ?? '#checkout'}
          className="btn-primary lg"
          onClick={() => track('deal_cta_click', { spots_remaining: spots })}
        >
          Claim My Founding Spot — {spots.toLocaleString()} left
        </a>

        <p style={{
          marginTop: 16, fontFamily: '"JetBrains Mono", monospace',
          fontSize: 11.5, color: 'var(--faint)',
        }}>
          Secure payment via Stripe · 30-day money-back guarantee
        </p>
      </div>
    </section>
  );
}
