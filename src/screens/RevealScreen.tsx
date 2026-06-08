import { RZ, hexA, Mark, BearMark, RPill, Beat } from '../brand';

interface RevealScreenProps { onNext: () => void; onBack?: () => void; }

export function RevealScreen({ onNext, onBack }: RevealScreenProps) {
  return (
    <Beat
      mood="light"
      onBack={onBack}
      pill={<RPill>❤️‍🔥 meet rizzly</RPill>}
      focal={
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {/* glow ring */}
            <div style={{
              position: 'absolute', width: 168, height: 168, borderRadius: 999,
              background: `radial-gradient(circle, ${hexA(RZ.accent, 0.32)}, transparent 68%)`,
            }} />
            <div style={{ position: 'relative', animation: 'rzfloat 3.2s ease-in-out infinite' }}>
              <BearMark size={116} />
            </div>
          </div>
        </div>
      }
      line={<>Always know <Mark>what to say</Mark>.</>}
      sub="Meet Rizzly — your wingman in your pocket. Screenshot any chat and get a reply that sounds just like you, only smoother."
      cta="show me how →"
      onNext={onNext}
      progress={{ i: 2, n: 4 }}
    />
  );
}
