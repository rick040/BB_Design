import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Buddy, BUDDY_RATIO } from "../../components/Buddy";
import { SceneBg, Stage } from "../../components/Stage";
import { Headline } from "../../components/Text";
import { blinkScale, clamp, pop, springs } from "../../lib/anim";
import { usePalette } from "../../lib/palette";
import { AgendaLockScreen, AgendaNotice, LOCK_PHONE } from "../../rustig/AgendaLockScreen";
import { Sun } from "../Props";
import type { WolkjeProps } from "../schema";

// Scene 4 (blue): the seintje from your own agenda, on the moment you chose.
// Right when it arrives, a small sun comes up on it.
export const NOTIFY_T = {
  slide: 10,
  buzz: 22,
  sun: 26,
  peek: 18,
  blink: 60,
};

const SCALE = 0.78;
const NOTICE = { x: 80, y: 300, w: 920 };
const SUN = 150;

export const NotifyScene: React.FC<{
  props: WolkjeProps["notify"];
  bill: WolkjeProps["bill"];
  sunColor: string;
}> = ({ props, bill, sunColor }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = usePalette();
  const slide = interpolate(frame, [NOTIFY_T.slide, NOTIFY_T.slide + 14], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.back(1.2)),
  });
  const tb = frame - NOTIFY_T.buzz;
  const buzz = tb >= 0 && tb <= 10 ? Math.sin(tb * 2.4) * 4 * (1 - tb / 10) : 0;
  const sun = pop(frame, fps, NOTIFY_T.sun, springs.bouncy);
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
        <div style={{ position: "absolute", left: NOTICE.x, top: NOTICE.y, transform: `translateX(${buzz}px)` }}>
          <AgendaNotice notice={props} day={bill.dueDay} width={NOTICE.w} slide={slide} />
        </div>
        {/* The little sun, on the corner of the seintje */}
        <Sun
          size={SUN}
          color={sunColor}
          spin={frame * 1.2}
          style={{
            left: NOTICE.x + NOTICE.w - SUN * 0.42,
            top: NOTICE.y - SUN * 0.78,
            transform: `scale(${sun}) rotate(${(1 - sun) * -90}deg)`,
            opacity: Math.min(1, sun * 2),
          }}
        />
        {/* Buddy pops up under the seintje and looks at the sun */}
        <Buddy
          size={170}
          body={p.white}
          eye={p.blueMascot}
          blink={frame > NOTIFY_T.sun + 6 && frame < NOTIFY_T.sun + 20 ? 0.2 : blinkScale(frame, [NOTIFY_T.blink])}
          look={{ x: 0.6, y: -0.9 }}
          style={{
            position: "absolute",
            left: 120,
            top: 760 + (1 - peek) * 60 - 170 * BUDDY_RATIO,
            opacity: peek,
          }}
        />
      </Stage>
    </SceneBg>
  );
};
