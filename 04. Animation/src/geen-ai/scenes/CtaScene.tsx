import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Buddy, BUDDY_RATIO } from "../../components/Buddy";
import { CTA_H, CtaPill } from "../../components/CtaPill";
import { SceneBg, Stage } from "../../components/Stage";
import { Wordmark } from "../../components/Wordmark";
import { blinkScale, clamp, pop, springs } from "../../lib/anim";
import { usePalette } from "../../lib/palette";
import { fonts } from "../../theme";

// Timeline (frames, scene-local). Wordmark and button pop in; Buddy drops
// from above and lands on top of the button.
export const CTA_T = {
  wordmark: 8,
  button: 18,
  drop: 26,
  dropLen: 12,
  subline: 34,
  blink: 58,
};

const BTN_TOP = 480;
const BUDDY = 130;

export const CtaScene: React.FC<{ button: string; subline: string }> = ({ button, subline }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = usePalette();

  const wm = pop(frame, fps, CTA_T.wordmark, springs.smooth);
  const btn = pop(frame, fps, CTA_T.button, springs.bouncy);
  const arrow = pop(frame, fps, CTA_T.button + 6, springs.pop);
  const nudge = frame > CTA_T.button + 20 ? Math.max(0, Math.sin((frame - CTA_T.button - 20) / 4)) * 8 : 0;
  const sub = interpolate(frame, [CTA_T.subline, CTA_T.subline + 14], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });

  // Buddy drops onto the button (button is scaled 1.3 around its centre).
  const btnTopEdge = BTN_TOP + CTA_H / 2 - (CTA_H * 1.3) / 2;
  const d = interpolate(frame, [CTA_T.drop, CTA_T.drop + CTA_T.dropLen], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  const feet = btnTopEdge - 2 - (1 - d) * 420;
  const landF = CTA_T.drop + CTA_T.dropLen;
  const squash = frame < landF ? 1.08 : interpolate(frame, [landF, landF + 3, landF + 10], [1, 0.75, 1], clamp);
  const buttonPress = frame >= landF ? interpolate(frame, [landF, landF + 3, landF + 9], [0, 1, 0], clamp) : 0;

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
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: BTN_TOP + buttonPress * 6,
            display: "flex",
            justifyContent: "center",
            opacity: Math.min(1, btn * 2),
            transform: `scale(${1.3 * btn})`,
          }}
        >
          <CtaPill text={button} arrowIn={arrow} arrowNudge={nudge} />
        </div>
        {frame >= CTA_T.drop ? (
          <Buddy
            size={BUDDY}
            body={p.white}
            eye={p.blueMascot}
            blink={blinkScale(frame, [CTA_T.blink])}
            look={frame < landF + 10 ? { x: 0, y: 0.8 } : { x: 0.2, y: 0.1 }}
            squash={squash}
            style={{ position: "absolute", left: 540 + 150 - BUDDY / 2, top: feet + buttonPress * 6 - BUDDY * BUDDY_RATIO }}
          />
        ) : null}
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
