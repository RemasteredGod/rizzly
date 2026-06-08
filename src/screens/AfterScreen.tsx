import { RZ, FONT_UI, Mark, BearMark, ChatBubble, Beat } from '../brand';

interface AfterScreenProps { onNext: () => void; onBack?: () => void; }

export function AfterScreen({ onNext, onBack }: AfterScreenProps) {
  return (
    <Beat
      mood="light"
      onBack={onBack}
      pill={
        <span style={{
          fontFamily: FONT_UI, fontSize: 11.5, fontWeight: 800,
          letterSpacing: '0.1em', textTransform: 'uppercase', color: RZ.accentDeep,
        }}>
          11:48 PM · with rizzly
        </span>
      }
      focal={
        <div style={{
          borderRadius: 22, background: RZ.surface, border: `1px solid ${RZ.line}`,
          padding: 16,
          boxShadow: '0 4px 0 rgba(44,24,32,0.05), 0 22px 44px -28px rgba(60,30,40,0.45)',
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
            <ChatBubble them text="so… you never told me your story 😏" />
            <div style={{ display: 'flex', alignItems: 'center', gap: 7, margin: '2px 0' }}>
              <BearMark size={16} />
              <span style={{ fontFamily: FONT_UI, fontSize: 10.5, fontWeight: 800,
                color: RZ.accentDeep, letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                Rizzly suggested
              </span>
              <div style={{ flex: 1, height: 1, background: RZ.lineSoft }} />
            </div>
            <ChatBubble them={false} text="Long version needs dinner. Short version: I'm trouble, but the fun kind. Thursday?" />
            <ChatBubble them text="ok that was actually smooth 😏 thursday works" />
          </div>
        </div>
      }
      line={<>Same night. <Mark>Rewritten.</Mark></>}
      sub="No freezing. No 3-day silence. Just you, finally saying the thing — and her saying yes."
      cta="I want this →"
      ctaSub="Be first in line when we launch"
      onNext={onNext}
      progress={{ i: 3, n: 4 }}
    />
  );
}
