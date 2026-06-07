import './analytics';
import { useRef, useState, useEffect } from 'react';
import { useWaitlist } from './hooks/useWaitlist';
import { RZ } from './brand';
import { IOSDevice } from './IOSFrame';
import { BeforeScreen } from './screens/BeforeScreen';
import { FreezeScreen } from './screens/FreezeScreen';
import { RevealScreen } from './screens/RevealScreen';
import { AfterScreen } from './screens/AfterScreen';
import { WaitlistScreen } from './screens/WaitlistScreen';
import { ConfirmedScreen } from './screens/ConfirmedScreen';
import { DemoScreen } from './screens/DemoScreen';
import { ReportScreen } from './screens/ReportScreen';

const BEATS = ['Before', 'Freeze', 'Reveal', 'After', 'Join', 'In', 'Try', 'Report'];
const DARK_BEATS = new Set([0, 1]);
const LAUNCH_TARGET = new Date('2026-09-01T00:00:00Z').getTime();

export default function App() {
  const { submit } = useWaitlist();
  const [idx, setIdx] = useState(0);
  const [dir, setDir] = useState(1);
  const [email, setEmail] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }, [idx]);

  const go = (n: number, d = 1) => { setDir(d); setIdx(n); };

  const handleJoin = async (e: string) => {
    setEmail(e);
    try { await submit(e); } catch { /* non-blocking */ }
    go(5);
  };

  const dark = DARK_BEATS.has(idx);

  let screen: React.ReactNode;
  if      (idx === 0) screen = <BeforeScreen onNext={() => go(1)} />;
  else if (idx === 1) screen = <FreezeScreen onNext={() => go(2)} />;
  else if (idx === 2) screen = <RevealScreen onNext={() => go(3)} />;
  else if (idx === 3) screen = <AfterScreen  onNext={() => go(4)} />;
  else if (idx === 4) screen = <WaitlistScreen headline="Never freeze again." showCountdown launchTarget={LAUNCH_TARGET} onJoin={handleJoin} />;
  else if (idx === 5) screen = <ConfirmedScreen email={email} onContinue={() => go(6)} />;
  else if (idx === 6) screen = <DemoScreen onBack={() => go(5, -1)} onUnlock={() => go(7)} />;
  else                screen = <ReportScreen onBack={() => go(6, -1)} onRestart={() => go(0, -1)} />;

  return (
    <div className="rz-stage">
      <div className="rz-phone">
        <IOSDevice dark={dark}>
          <div
            ref={scrollRef}
            key={idx}
            className={dir === 1 ? 'rz-enter' : 'rz-enter-back'}
            style={{ height: '100%', overflowY: 'auto', background: dark ? RZ.darkBg : RZ.bg }}
          >
            {screen}
          </div>
        </IOSDevice>
      </div>

      <div className="rz-jump">
        {BEATS.map((lbl, i) => (
          <button
            key={lbl}
            onClick={() => go(i, i >= idx ? 1 : -1)}
            className={`rz-jump-btn${i === idx ? ' on' : ''}`}
          >
            <span className="rz-jump-dot" />
            {lbl}
          </button>
        ))}
      </div>
    </div>
  );
}
