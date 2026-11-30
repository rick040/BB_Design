import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Buddy, BUDDY_RATIO } from "../../components/Buddy";
import { CTA_H, CtaPill } from "../../components/CtaPill";
import { SceneBg, Stage } from "../../components/Stage";
import { Wordmark } from "../../components/Wordmark";
import { blinkScale, clamp, pop, springs } from "../../lib/anim";
import { usePalette } from "../../lib/palette";
import { fonts } from "../../theme";
import type { VolHoofdProps } from "../schema";

// Timeline (frames, scene-local). The button opens like a new tab sliding in
// from the right; Buddy leans back against it, eyes happy: nothing to remember.
export const CTA_T = {
  wordmark: 8,
  button: 18, // button slides in from the right
  lean: 32, // Buddy leans against the button
  subline: 36,
  blink: 60,
};

const BTN_SCALE = 1.2;
const BTN_W = 640; // approx. width of the pill at scale 1
const BUDDY = 120;

export const CtaScene: React.FC<{ props: VolHoofdProps["cta"] }> = ({ props }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = usePalette();

  const wm = pop(frame, fps, CTA_T.wordmark, springs.smooth);
  const slideIn = interpolate(frame, [CTA_T.button, CTA_T.button + 14], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.3)) });
  const arrow = pop(frame, fps, CTA_T.button + 10, springs.pop);
  const nudge = frame > CTA_T.button + 20 ? Math.max(0, Math.sin((frame - CTA_T.button - 20) / 4)) * 8 : 0;
  const lean = pop(frame, fps, CTA_T.lean, springs.bouncy);
  const sub = interpolate(frame, [CTA_T.subline, CTA_T.subline + 14], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });

  const btnTop = 520;
  const btnLeft = 540 - (BTN_W * BTN_SCALE) / 2 + 60;
  const buddyFeet = btnTop + CTA_H * BTN_SCALE * 0.5 + (CTA_H * BTN_SCALE) / 2;
  const buddyX = btnLeft - BUDDY * 0.42;

  return (
    <SceneBg color={p.blue}>
      <Stage offsetY={-20}>
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 300,
            display: "flex",
            justifyContent: "center",
            opacity: wm,
            transform: `translateY(${(1 - wm) * 30}px)`,
          }}
        >
          <Wordmark size={124} betaal={p.blueSoft} buddy={p.white} />
        </div>
        <div
          style={{
            position: "absolute",
            left: btnLeft,
            top: btnTop,
            transform: `translateX(${(1 - slideIn) * 900}px) scale(${BTN_SCALE})`,
            transformOrigin: "0% 50%",
          }}
        >
          <CtaPill text={props.button} arrowIn={arrow} arrowNudge={nudge} />
        </div>
        <Buddy
          size={BUDDY}
          body={p.white}
          eye={p.blueMascot}
          blink={frame > CTA_T.lean + 8 ? Math.min(0.22, blinkScale(frame, [CTA_T.blink])) : 1}
          look={{ x: -0.3 * lean, y: -0.2 }}
          style={{
            position: "absolute",
            left: buddyX - BUDDY / 2,
            top: buddyFeet - BUDDY * BUDDY_RATIO,
            transform: `rotate(${10 * lean}deg)`,
            transformOrigin: "50% 100%",
            opacity: Math.min(1, slideIn * 2),
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 40,
            right: 40,
            top: 720,
            textAlign: "center",
            fontFamily: fonts.display,
            fontSize: 40,
            color: p.blueText,
            opacity: sub,
            transform: `translateY(${(1 - sub) * 20}px)`,
          }}
        >
          {props.subline}
        </div>
      </Stage>
    </SceneBg>
  );
};
