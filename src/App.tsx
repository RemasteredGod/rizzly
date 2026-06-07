import './analytics';
import { useRef, useState, useEffect, useCallback } from 'react';
import { useWaitlist } from './hooks/useWaitlist';
import { fetchCount } from './api';
import { track } from './analytics';
import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { DemoSection } from './components/DemoSection';
import { Features } from './components/Features';
import { Proof } from './components/Proof';
import { FAQ } from './components/FAQ';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';

export default function App() {
  const { ws, submit } = useWaitlist();
  const [count, setCount] = useState(4213);
  const [showStickyBar, setShowStickyBar] = useState(false);
  const heroFormRef = useRef<HTMLDivElement>(null);

  // Live count from API
  useEffect(() => {
    fetchCount().then(setCount).catch(() => {});
  }, []);

  // Show sticky mobile CTA when hero form scrolls out of view
  useEffect(() => {
    const el = heroFormRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setShowStickyBar(!entry.isIntersecting),
      { threshold: 0 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const scrollToForm = useCallback(() => {
    const el = document.getElementById('signup');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      track('sticky_bar_cta_click');
    }
  }, []);

  return (
    <>
      <Nav count={count} onCTA={scrollToForm} />

      <main>
        <Hero ws={ws} onSubmit={submit} formRef={heroFormRef} />
        <DemoSection />
        <Features />
        <Proof />
        <FAQ />
        <FinalCTA ws={ws} onSubmit={submit} />
      </main>

      <Footer />

      {/* Sticky mobile CTA bar */}
      <div className={`sticky-bar${showStickyBar && ws.status !== 'success' && ws.status !== 'check_email' ? ' show' : ''}`}>
        <button className="btn-yellow full lg" onClick={scrollToForm}>
          Get my early access 🐻
        </button>
      </div>
    </>
  );
}
