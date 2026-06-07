import { RZ, FONT_UI, Mark, ChatBubble, Beat } from '../brand';

interface BeforeScreenProps { onNext: () => void; }

export function BeforeScreen({ onNext }: BeforeScreenProps) {
  return (
    <Beat
      mood="dark"
      pill={
        <span style={{
          fontFamily: FONT_UI, fontSize: 11.5, fontWeight: 800,
          letterSpacing: '0.1em', textTransform: 'uppercase', color: RZ.darkMuted,
        }}>
          11:47 PM
        </span>
      }
      focal={
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <ChatBubble dark them text="so… you never told me your story 😏" />
          <ChatBubble dark them text="still there?" />
          <div style={{
            alignSelf: 'flex-end', display: 'flex', alignItems: 'center',
            gap: 6, marginTop: 2, marginRight: 4,
          }}>
            <span style={{ fontFamily: FONT_UI, fontSize: 12, fontWeight: 600, color: RZ.darkFaint }}>
              Read 11:47 PM
            </span>
          </div>
          {/* blinking cursor — the empty draft */}
          <div style={{
            alignSelf: 'flex-end', width: 132, height: 38,
            borderRadius: '18px 18px 5px 18px',
            border: `1.5px dashed ${RZ.darkLine}`, marginTop: 4,
            display: 'flex', alignItems: 'center', paddingLeft: 14,
          }}>
            <span style={{
              display: 'inline-block', width: 2, height: 18, background: RZ.darkFaint,
              animation: 'rzblink 1.1s step-end infinite',
            }} />
          </div>
        </div>
      }
      line={<>Left on read.<br /><Mark>Again.</Mark></>}
      sub="You had a hundred things to say. None of them came out right — so you said nothing."
      cta="yeah… that's me 😮‍💨"
      onNext={onNext}
      progress={{ i: 0, n: 4 }}
    />
  );
}
