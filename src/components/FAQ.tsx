import { useState } from 'react';
import { track } from '../analytics';

const FAQS = [
  {
    q: 'When does Rizzly launch?',
    a: "We're targeting mid-June 2026. Everyone on the waitlist gets an email the moment the app goes live — before we announce it publicly. Early list = first access.",
  },
  {
    q: 'Is the waitlist really free?',
    a: 'Yes, completely free. No credit card, no commitment. Just your email. At launch we\'ll offer a 3-day free trial — you decide then whether to pay.',
  },
  {
    q: 'Will the replies actually sound like me?',
    a: "That's the whole point. Rizzly doesn't generate generic AI text — it reads your tone, vocabulary, and vibe from the conversation and crafts something that sounds like you turned up to 11.",
  },
  {
    q: 'What apps does it work on?',
    a: 'Any conversation you can screenshot — Hinge, Bumble, Tinder, Instagram DMs, iMessage, WhatsApp. If you can take a screenshot, Rizzly can reply.',
  },
  {
    q: 'Is my data private?',
    a: "Your screenshots are used only to generate the reply — nothing is stored on our servers after. We don't train on your conversations, sell your data, or share it. Ever.",
  },
  {
    q: 'How much will it cost at launch?',
    a: "We're planning $6.99/week with a 3-day free trial, or $29.99/year. Early-list members will get an exclusive discount at launch — another reason to sign up now.",
  },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="faq-item">
      <button
        className="faq-q"
        onClick={() => { setOpen(o => !o); if (!open) track('faq_open', { question: q }); }}
        aria-expanded={open}
      >
        {q}
        <svg className={`faq-chevron${open ? ' open' : ''}`} width="16" height="16" viewBox="0 0 24 24" fill="none">
          <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>
      {open && <div className="faq-a">{a}</div>}
    </div>
  );
}

export function FAQ() {
  return (
    <section>
      <div className="container" style={{ textAlign: 'center' }}>
        <span className="section-kicker">Common questions</span>
        <h2 className="section-h2" style={{ marginBottom: 40 }}>Got questions?</h2>
        <div className="faq-list">
          {FAQS.map(f => <FAQItem key={f.q} {...f} />)}
        </div>
      </div>
    </section>
  );
}
