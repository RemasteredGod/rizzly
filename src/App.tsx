import './analytics';
import { useRef, useState, useEffect } from 'react';
import { useWaitlist } from './hooks/useWaitlist';
import { useLiveCount } from './hooks/useLiveCount';
import { RZ } from './brand';
import { BeforeScreen } from './screens/BeforeScreen';
import { FreezeScreen } from './screens/FreezeScreen';
import { RevealScreen } from './screens/RevealScreen';
import { AfterScreen } from './screens/AfterScreen';
import { WaitlistScreen } from './screens/WaitlistScreen';
import { ConfirmedScreen } from './screens/ConfirmedScreen';
import { DemoScreen } from './screens/DemoScreen';
import { ReportScreen } from './screens/ReportScreen';

const DARK_BEATS = new Set([0, 1]);
const LAUNCH_TARGET = new Date('2026-09-01T00:00:00Z').getTime();

function getRefFromUrl(): string | undefined {
  const parts = window.location.pathname.split('/');
  if (parts[1] === 'r' && parts[2]) return parts[2];
  return undefined;
}

export default function App() {
  const ref = getRefFromUrl();
  const { ws, submit } = useWaitlist();
  const count = useLiveCount();
  const [idx, setIdx] = useState(0);
  const [dir, setDir] = useState(1);
  const [email, setEmail] = useState('');
  const [spot, setSpot] = useState<{ position: number; referralCode: string } | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current) containerRef.current.scrollTop = 0;
  }, [idx]);

  useEffect(() => {
    if (ws.status === 'success') {
      setSpot({ position: ws.position, referralCode: ws.referralCode });
    }
  }, [ws]);

  const go = (n: number, d = 1) => { setDir(d); setIdx(n); };

  const handleJoin = async (e: string) => {
    setEmail(e);
    try { await submit(e, ref); } catch { /* non-blocking — ws still updates */ }
    go(5);
  };

  const dark = DARK_BEATS.has(idx);

  let screen: React.ReactNode;
  if      (idx === 0) screen = <BeforeScreen  onNext={() => go(1)} />;
  else if (idx === 1) screen = <FreezeScreen  onNext={() => go(2)} onBack={() => go(0, -1)} />;
  else if (idx === 2) screen = <RevealScreen  onNext={() => go(3)} onBack={() => go(1, -1)} />;
  else if (idx === 3) screen = <AfterScreen   onNext={() => go(4)} onBack={() => go(2, -1)} />;
  else if (idx === 4) screen = (
    <WaitlistScreen
      headline="Never freeze again."
      showCountdown
      launchTarget={LAUNCH_TARGET}
      onJoin={handleJoin}
      count={count}
      onBack={() => go(3, -1)}
    />
  );
  else if (idx === 5) screen = (
    <ConfirmedScreen
      email={email}
      position={spot?.position ?? null}
      referralCode={spot?.referralCode ?? null}
      onContinue={() => go(6)}
    />
  );
  else if (idx === 6) screen = <DemoScreen    onBack={() => go(5, -1)} onUnlock={() => go(7)} />;
  else                screen = <ReportScreen  onBack={() => go(6, -1)} onRestart={() => go(0, -1)} />;

  return (
    <div
      ref={containerRef}
      key={idx}
      className={dir === 1 ? 'rz-enter' : 'rz-enter-back'}
      style={{
        minHeight: '100dvh',
        overflowY: 'auto',
        background: dark ? RZ.darkBg : RZ.bg,
      }}
    >
      {screen}
    </div>
  );
}
