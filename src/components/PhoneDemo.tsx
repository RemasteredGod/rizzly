import { useState, useEffect } from 'react';
import { IOSDevice } from '../IOSFrame';
import { BeforeScreen } from '../screens/BeforeScreen';
import { FreezeScreen } from '../screens/FreezeScreen';
import { RevealScreen } from '../screens/RevealScreen';
import { AfterScreen } from '../screens/AfterScreen';
import { RZ } from '../brand';

const DARK = new Set([0, 1]);
const BEAT_DURATION = 3200;

export function PhoneDemo() {
  const [idx, setIdx] = useState(0);
  const [dir, setDir] = useState(1);

  const advance = (n: number) => { setDir(1); setIdx(n); };

  useEffect(() => {
    const id = setInterval(() => {
      setDir(1);
      setIdx(i => (i + 1) % 4);
    }, BEAT_DURATION);
    return () => clearInterval(id);
  }, []);

  const dark = DARK.has(idx);

  let screen: React.ReactNode;
  if      (idx === 0) screen = <BeforeScreen onNext={() => advance(1)} />;
  else if (idx === 1) screen = <FreezeScreen onNext={() => advance(2)} />;
  else if (idx === 2) screen = <RevealScreen onNext={() => advance(3)} />;
  else                screen = <AfterScreen  onNext={() => advance(0)} />;

  return (
    <div style={{
      display: 'flex', justifyContent: 'center', alignItems: 'flex-start',
      transform: 'scale(0.78)', transformOrigin: 'top center',
      marginTop: -16, marginBottom: -160,
    }}>
      <IOSDevice dark={dark}>
        <div
          key={idx}
          className={dir === 1 ? 'rz-enter' : 'rz-enter-back'}
          style={{ height: '100%', overflowY: 'auto', background: dark ? RZ.darkBg : RZ.bg }}
        >
          {screen}
        </div>
      </IOSDevice>
    </div>
  );
}
