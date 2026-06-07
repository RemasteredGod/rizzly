import { Mark } from '../brand';

const ITEMS = [
  {
    icon: '⚡',
    title: 'Screenshot → reply in 5 seconds',
    desc: 'Paste any conversation from any app. Get three ready-to-send replies before you\'d finish typing one.',
  },
  {
    icon: '🫶',
    title: 'Sounds exactly like you',
    desc: 'Not a robot, not cringe. Rizzly learns your voice and turns up the charm — you, but smoother.',
  },
  {
    icon: '🧊',
    title: 'Never freeze up again',
    desc: 'Openers, comebacks, the save after a dry text. Every app, every situation — you\'re always covered.',
  },
];

export function Features() {
  return (
    <section>
      <div className="container">
        <span className="section-kicker">What it does</span>
        <h2 className="section-h2">Your wingman. <Mark>Always ready.</Mark></h2>
        <p className="section-sub" style={{ marginBottom: 40 }}>
          Works on any screenshot from any app — Hinge, Bumble, Instagram DMs, iMessage, WhatsApp.
        </p>
        <div className="features-grid">
          {ITEMS.map(({ icon, title, desc }) => (
            <div key={title} className="feature-card">
              <div className="feature-icon">{icon}</div>
              <div className="feature-title">{title}</div>
              <div className="feature-desc">{desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
