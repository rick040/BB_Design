import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { Buddy, BUDDY_RATIO } from "../../components/Buddy";
import { SceneBg, Stage } from "../../components/Stage";
import { Headline } from "../../components/Text";
import { blinkScale, clamp } from "../../lib/anim";
import { usePalette } from "../../lib/palette";
import { AgendaLockScreen, AgendaNotice, LOCK_PHONE } from "../../rustig/AgendaLockScreen";
import type { DraaiknopProps } from "../schema";

// Scene 3 (blue): two weeks ahead, the seintje arrives from your own agenda.
export const NOTIFY_T = {
  slide: 14,
  buzz: 26,
  buddy: 22,
  blink: 70,
};

export const NotifyScene: React.FC<{ props: DraaiknopProps["notify"]; dueDay: number }> = ({ props, dueDay }) => {
  const frame = useCurrentFrame();
  const p = usePalette();
  const slide = interpolate(frame, [NOTIFY_T.slide, NOTIFY_T.slide + 14], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.back(1.2)),
  });
  const tb = frame - NOTIFY_T.buzz;
  const buzz = tb >= 0 && tb <= 10 ? Math.sin(tb * 2.4) * 4 * (1 - tb / 10) : 0;
  const b = interpolate(frame, [NOTIFY_T.buddy, NOTIFY_T.buddy + 12], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.back(1.5)),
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
            transform: "scale(0.78)",
            transformOrigin: "50% 0%",
          }}
        >
          <AgendaLockScreen notice={props} day={dueDay} slideAt={NOTIFY_T.slide} showNotice={false} />
        </div>
        <div style={{ position: "absolute", left: 80, top: 300, transform: `translateX(${buzz}px)` }}>
          <AgendaNotice notice={props} day={dueDay} slide={slide} />
        </div>
        {/* Buddy leans in from the left, relaxed */}
        <Buddy
          size={150}
          body={p.white}
          eye={p.blueMascot}
          blink={blinkScale(frame, [NOTIFY_T.blink])}
          look={{ x: 0.6, y: -0.8 }}
          style={{
            position: "absolute",
            left: 120,
            top: 650 + (1 - b) * 60 - 150 * BUDDY_RATIO,
            opacity: b,
          }}
        />
      </Stage>
    </SceneBg>
  );
};
