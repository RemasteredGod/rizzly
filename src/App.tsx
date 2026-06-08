import './analytics';
import { useRef, useState, useEffect } from 'react';
import { useWaitlist } from './hooks/useWaitlist';
import { useLiveCount } from './hooks/useLiveCount';
import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { DemoSection } from './components/DemoSection';
import { Features } from './components/Features';
import { Proof } from './components/Proof';
import { FAQ } from './components/FAQ';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { track } from './analytics';

function getRefFromUrl(): string | undefined {
  const parts = window.location.pathname.split('/');
  if (parts[1] === 'r' && parts[2]) return parts[2];
  return undefined;
}

export default function App() {
  const ref = getRefFromUrl();
  const { ws, submit } = useWaitlist();
  const count = useLiveCount();
  const formRef = useRef<HTMLDivElement | null>(null);
  const [barVisible, setBarVisible] = useState(false);

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    track('cta_scroll_to_form');
  };

  const handleSubmit = (email: string) => submit(email, ref);

  useEffect(() => {
    const el = document.getElementById('signup');
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setBarVisible(!entry.isIntersecting),
      { threshold: 0.1 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <Nav count={count} onCTA={scrollToForm} />
      <Hero ws={ws} onSubmit={handleSubmit} formRef={formRef} count={count} />
      <DemoSection />
      <Features />
      <Proof />
      <FAQ />
      <FinalCTA ws={ws} onSubmit={handleSubmit} />
      <Footer />

      {ws.status !== 'success' && (
        <div className={`sticky-bar${barVisible ? ' show' : ''}`}>
          <button className="btn-yellow full lg" onClick={scrollToForm}>
            Join the waitlist 🐻
          </button>
        </div>
      )}
    </>
  );
}
