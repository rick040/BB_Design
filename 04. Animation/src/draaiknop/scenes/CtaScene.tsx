import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Buddy, BUDDY_RATIO } from "../../components/Buddy";
import { CtaPill } from "../../components/CtaPill";
import { SceneBg, Stage } from "../../components/Stage";
import { Wordmark } from "../../components/Wordmark";
import { blinkScale, clamp, pop, springs } from "../../lib/anim";
import { usePalette } from "../../lib/palette";
import { fonts } from "../../theme";
import type { DraaiknopProps } from "../schema";

// CTA: a small knob next to the button; Buddy gives it one last click and
// the button's arrow turns with it.
export const CTA_T = {
  wordmark: 8,
  button: 18,
  knob: 26,
  click: 40, // Buddy clicks the mini knob, arrow nudges
  subline: 46,
  blink: 66,
};

export const CtaScene: React.FC<{ props: DraaiknopProps["cta"] }> = ({ props }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = usePalette();
  const wm = pop(frame, fps, CTA_T.wordmark, springs.smooth);
  const btn = pop(frame, fps, CTA_T.button, springs.bouncy);
  const arrow = pop(frame, fps, CTA_T.button + 6, springs.pop);
  const knob = pop(frame, fps, CTA_T.knob, springs.bouncy);
  const turn = interpolate(frame, [CTA_T.click - 8, CTA_T.click], [-60, 30], {
    ...clamp,
    easing: Easing.inOut(Easing.cubic),
  });
  const tc = frame - CTA_T.click;
  const sq = tc >= 0 && tc <= 8 ? interpolate(tc, [0, 3, 8], [1, 0.84, 1], clamp) : 1;
  const nudge = frame > CTA_T.click ? Math.max(0, Math.sin((frame - CTA_T.click) / 4)) * 10 : 0;
  const sub = interpolate(frame, [CTA_T.subline, CTA_T.subline + 14], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });
  const KX = 540;
  const KY = 690;
  const KR = 70;

  return (
    <SceneBg color={p.blue}>
      <Stage offsetY={-30}>
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 120,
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
            top: 330,
            display: "flex",
            justifyContent: "center",
            opacity: Math.min(1, btn * 2),
            transform: `scale(${1.3 * btn})`,
          }}
        >
          <CtaPill text={props.button} arrowIn={arrow} arrowNudge={nudge} />
        </div>
        <div
          style={{
            position: "absolute",
            left: 40,
            right: 40,
            top: 500,
            textAlign: "center",
            fontFamily: fonts.display,
            fontSize: 42,
            color: p.blueText,
            opacity: sub,
            transform: `translateY(${(1 - sub) * 20}px)`,
          }}
        >
          {props.subline}
        </div>
        {/* Mini knob with Buddy hanging on it */}
        <div
          style={{
            position: "absolute",
            left: KX - KR,
            top: KY - KR,
            width: KR * 2,
            height: KR * 2,
            borderRadius: "50%",
            background: p.white,
            transform: `scale(${knob}) rotate(${turn}deg)`,
            boxShadow: "0 16px 40px rgba(0,10,80,0.35)",
          }}
        >
          <div style={{ position: "absolute", left: KR - 16, top: 10, width: 32, height: KR * 2 - 20, borderRadius: 16, background: p.blueSoft }} />
          <div style={{ position: "absolute", left: KR - 7, top: 18, width: 14, height: 14, borderRadius: "50%", background: p.blue }} />
        </div>
        <Buddy
          size={110}
          body={p.white}
          eye={p.blueMascot}
          blink={frame > CTA_T.click + 4 && frame < CTA_T.click + 20 ? 0.18 : blinkScale(frame, [CTA_T.blink])}
          look={{ x: -0.5, y: -0.6 }}
          squash={sq}
          style={{
            position: "absolute",
            left: KX + KR - 10,
            top: KY + 40 - 110 * BUDDY_RATIO,
            opacity: knob,
          }}
        />
      </Stage>
    </SceneBg>
  );
};
