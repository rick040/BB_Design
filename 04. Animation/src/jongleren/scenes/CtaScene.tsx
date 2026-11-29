import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Buddy, BUDDY_RATIO } from "../../components/Buddy";
import { CtaPill } from "../../components/CtaPill";
import { SceneBg, Stage } from "../../components/Stage";
import { Wordmark } from "../../components/Wordmark";
import { blinkScale, clamp, pop, springs } from "../../lib/anim";
import { usePalette } from "../../lib/palette";
import { fonts } from "../../theme";
import { Hand, type HandColors } from "../Hand";
import type { JonglerenProps } from "../schema";

// CTA (blue): wordmark, button and subline. Buddy hops once next to the
// button; the two empty hands wave from the bottom corners.
export const CTA_T = {
  wordmark: 12,
  button: 24,
  subline: 36,
  hop: 30,
  blink: 58,
};

const BUDDY = 160;
const BUDDY_H = BUDDY * BUDDY_RATIO;
const PILL_Y = 400;

export const CtaScene: React.FC<{ props: JonglerenProps["cta"]; hand: string }> = ({ props, hand }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = usePalette();

  const wm = pop(frame, fps, CTA_T.wordmark, springs.smooth);
  const btn = pop(frame, fps, CTA_T.button, springs.bouncy);
  const arrow = pop(frame, fps, CTA_T.button + 6, springs.pop);
  const nudge = frame > CTA_T.button + 14 ? Math.max(0, Math.sin((frame - CTA_T.button - 14) / 4)) * 8 : 0;
  const sub = interpolate(frame, [CTA_T.subline, CTA_T.subline + 14], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });
  const ht = frame - CTA_T.hop;
  const hop = ht >= 0 && ht <= 16 ? Math.sin((Math.PI * ht) / 16) * 50 : 0;
  const sq = ht >= 16 && ht <= 24 ? 1 - 0.12 * Math.sin((Math.PI * (ht - 16)) / 8) : ht >= -6 && ht < 0 ? 0.9 : 1;
  const handsIn = interpolate(frame, [4, 18], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });

  const handColors: HandColors = {
    hand,
    line: "rgba(1, 59, 255, 0.28)",
    sleeve: p.blueDim,
    cuff: p.white,
  };

  return (
    <SceneBg color={p.blue}>
      <Stage>
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 130,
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
            top: PILL_Y - 52,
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
            top: 540,
            textAlign: "center",
            fontFamily: fonts.display,
            fontSize: 46,
            color: p.blueText,
            opacity: sub,
            transform: `translateY(${(1 - sub) * 20}px)`,
          }}
        >
          {props.subline}
        </div>

        {[0, 1].map((i) => (
          <Hand
            key={i}
            x={i === 0 ? 120 : 960}
            y={760 + (1 - handsIn) * 260}
            side={i === 0 ? "left" : "right"}
            colors={handColors}
            scale={0.8}
            open={1}
            wave={16 * Math.sin(frame * 0.32 + i * 1.4)}
            sleeve={28}
          />
        ))}

        <Buddy
          size={BUDDY}
          body={p.white}
          eye={p.blueMascot}
          blink={blinkScale(frame, [CTA_T.blink])}
          look={{ x: 0, y: frame < CTA_T.button ? -0.8 : -0.3 }}
          squash={sq}
          style={{ position: "absolute", left: 540 - BUDDY / 2, top: 840 - hop - BUDDY_H }}
        />
      </Stage>
    </SceneBg>
  );
};
