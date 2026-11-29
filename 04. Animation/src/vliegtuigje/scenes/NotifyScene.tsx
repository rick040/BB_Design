import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { Buddy, BUDDY_RATIO } from "../../components/Buddy";
import { SceneBg, Stage } from "../../components/Stage";
import { Headline } from "../../components/Text";
import { blinkScale, clamp } from "../../lib/anim";
import { usePalette } from "../../lib/palette";
import { AgendaLockScreen, AgendaNotice, LOCK_PHONE } from "../../rustig/AgendaLockScreen";
import type { VliegtuigjeProps } from "../schema";

// Scene 4 (blue): the seintje from your own agenda, on the moment you chose.
// The lock screen sits behind; the notification is drawn large on top.
export const NOTIFY_T = {
  slide: 12,
  buzz: 24,
  peek: 20,
  blink: 54,
};

const SCALE = 0.78;

export const NotifyScene: React.FC<{
  props: VliegtuigjeProps["notify"];
  bill: VliegtuigjeProps["bill"];
}> = ({ props, bill }) => {
  const frame = useCurrentFrame();
  const p = usePalette();
  const slide = interpolate(frame, [NOTIFY_T.slide, NOTIFY_T.slide + 14], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.back(1.2)),
  });
  const tb = frame - NOTIFY_T.buzz;
  const buzz = tb >= 0 && tb <= 10 ? Math.sin(tb * 2.4) * 4 * (1 - tb / 10) : 0;
  const peek = interpolate(frame, [NOTIFY_T.peek, NOTIFY_T.peek + 12], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.back(1.4)),
  });

  return (
    <SceneBg color={p.blue}>
      <Headline text={props.headline} color={p.white} delay={2} stagger={3} />
      <Stage>
        <div
          style={{
            position: "absolute",
            left: 540 - LOCK_PHONE.w / 2,
            top: 20,
            transform: `scale(${SCALE})`,
            transformOrigin: "50% 0%",
          }}
        >
          <AgendaLockScreen notice={props} day={bill.dueDay} slideAt={NOTIFY_T.slide} showNotice={false} />
        </div>
        <div style={{ position: "absolute", left: 80, top: 300, transform: `translateX(${buzz}px)` }}>
          <AgendaNotice notice={props} day={bill.dueDay} slide={slide} />
        </div>
        {/* Buddy pops up under the seintje and looks at it */}
        <Buddy
          size={150}
          body={p.white}
          eye={p.blueMascot}
          blink={blinkScale(frame, [NOTIFY_T.blink])}
          look={{ x: -0.4, y: -0.9 }}
          style={{
            position: "absolute",
            left: 800,
            top: 650 + (1 - peek) * 60 - 150 * BUDDY_RATIO,
            opacity: peek,
          }}
        />
      </Stage>
    </SceneBg>
  );
};
