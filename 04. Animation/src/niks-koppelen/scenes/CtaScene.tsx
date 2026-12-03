import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Buddy, BUDDY_RATIO } from "../../components/Buddy";
import { CTA_H, CtaPill } from "../../components/CtaPill";
import { SceneBg, Stage } from "../../components/Stage";
import { Wordmark } from "../../components/Wordmark";
import { blinkScale, clamp, pop, springs } from "../../lib/anim";
import { usePalette } from "../../lib/palette";
import { fonts } from "../../theme";

// Timeline (frames, scene-local). Wordmark and button pop in; Buddy peeks up
// from behind the button and blinks.
export const CTA_T = {
  wordmark: 8,
  button: 16,
  peek: 28,
  peekLen: 14,
  subline: 32,
  blink: 56,
};

const BTN_TOP = 480;
const BUDDY = 150;

export const CtaScene: React.FC<{ button: string; subline: string }> = ({ button, subline }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = usePalette();

  const wm = pop(frame, fps, CTA_T.wordmark, springs.smooth);
  const btn = pop(frame, fps, CTA_T.button, springs.bouncy);
  const arrow = pop(frame, fps, CTA_T.button + 6, springs.pop);
  const nudge = frame > CTA_T.button + 20 ? Math.max(0, Math.sin((frame - CTA_T.button - 20) / 4)) * 8 : 0;
  const sub = interpolate(frame, [CTA_T.subline, CTA_T.subline + 14], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });

  // Buddy rises from behind the button (drawn under it).
  const btnTopEdge = BTN_TOP + CTA_H / 2 - (CTA_H * 1.3) / 2;
  const peek = pop(frame, fps, CTA_T.peek, springs.bouncy);
  const feet = btnTopEdge + 40 + (1 - peek) * 140;

  return (
    <SceneBg color={p.blue}>
      <Stage offsetY={-30}>
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 60,
            display: "flex",
            justifyContent: "center",
            opacity: wm,
            transform: `translateY(${(1 - wm) * 30}px)`,
          }}
        >
          <Wordmark size={124} betaal={p.blueSoft} buddy={p.white} />
        </div>
        {frame >= CTA_T.peek ? (
          <Buddy
            size={BUDDY}
            body={p.white}
            eye={p.blueMascot}
            blink={blinkScale(frame, [CTA_T.blink])}
            look={{ x: -0.3, y: 0.2 }}
            style={{ position: "absolute", left: 540 - 170 - BUDDY / 2, top: feet - BUDDY * BUDDY_RATIO }}
          />
        ) : null}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: BTN_TOP,
            display: "flex",
            justifyContent: "center",
            opacity: Math.min(1, btn * 2),
            transform: `scale(${1.3 * btn})`,
          }}
        >
          <CtaPill text={button} arrowIn={arrow} arrowNudge={nudge} />
        </div>
        <div
          style={{
            position: "absolute",
            left: 40,
            right: 40,
            top: 690,
            textAlign: "center",
            fontFamily: fonts.display,
            fontSize: 44,
            color: p.blueText,
            opacity: sub,
            transform: `translateY(${(1 - sub) * 20}px)`,
          }}
        >
          {subline}
        </div>
      </Stage>
    </SceneBg>
  );
};
