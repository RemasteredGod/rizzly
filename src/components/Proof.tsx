import { RZ, StatStars, Mark } from '../brand';

const QUOTES = [
  {
    text: '"I went from leaving people on read for 3 days to actually landing dates. It sounds exactly like me — just smoother."',
    name: 'Marcus, 24',
    sub: 'beta tester',
    initials: 'M',
    a1: '#a9d4ff', a2: '#4d9bf0',
    highlight: 'exactly like me',
  },
  {
    text: '"Used to freeze every time she sent something good. Now I always have something back within seconds. Game changer."',
    name: 'Jake, 22',
    sub: 'beta tester',
    initials: 'J',
    a1: '#b6e3a8', a2: '#5bb45a',
    highlight: 'within seconds',
  },
  {
    text: '"Matched with someone way out of my league and kept the convo going for 3 weeks. We\'re going on a date next Thursday."',
    name: 'Tyler, 26',
    sub: 'beta tester',
    initials: 'T',
    a1: '#ffd58a', a2: '#f2a93c',
    highlight: 'way out of my league',
  },
];

export function Proof() {
  return (
    <section style={{ background: RZ.surface, borderTop: `1px solid ${RZ.line}` }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <span className="section-kicker">Beta feedback</span>
          <h2 className="section-h2">Real people. Real dates.</h2>
          <StatStars rating={4.9} label="200 beta testers" />
        </div>

        <div className="proof-grid">
          {QUOTES.map(({ text, name, sub, initials, a1, a2, highlight }) => {
            const parts = text.split(highlight);
            return (
              <div key={name} className="quote-card">
                <div className="quote-text">
                  {parts[0]}<Mark>{highlight}</Mark>{parts[1]}
                </div>
                <div className="quoter">
                  <div
                    className="quoter-avatar"
                    style={{ '--a1': a1, '--a2': a2 } as React.CSSProperties}
                  >
                    {initials}
                  </div>
                  <div>
                    <div style={{ fontSize: 13.5, fontWeight: 700, color: RZ.text }}>{name}</div>
                    <div className="quoter-name">{sub}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
