import { RZ, StatStars, Mark } from '../brand';

const QUOTES = [
  {
    text: '"I\'m honestly bad at texting first. Rizzly gives me a few options and I just pick the one that sounds like me. Helped more than I expected."',
    name: 'Marcus, 24',
    sub: 'beta tester',
    initials: 'M',
    a1: '#a9d4ff', a2: '#4d9bf0',
    highlight: 'sounds like me',
  },
  {
    text: '"I used to overthink every reply for ages. Now I at least have a starting point, so I\'m not just staring at the screen anymore."',
    name: 'Jake, 22',
    sub: 'beta tester',
    initials: 'J',
    a1: '#b6e3a8', a2: '#5bb45a',
    highlight: 'starting point',
  },
  {
    text: '"It\'s not magic, but it got me unstuck a couple times when I had no clue what to say. The suggestions actually fit the conversation."',
    name: 'Tyler, 26',
    sub: 'beta tester',
    initials: 'T',
    a1: '#ffd58a', a2: '#f2a93c',
    highlight: 'fit the conversation',
  },
];

export function Proof() {
  return (
    <section style={{ background: RZ.surface, borderTop: `1px solid ${RZ.line}` }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <span className="section-kicker">Beta feedback</span>
          <h2 className="section-h2">Real people. Real dates.</h2>
          <StatStars rating={4.9} label="21 beta testers" />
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
