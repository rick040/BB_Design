import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Buddy, BUDDY_RATIO } from "../../components/Buddy";
import { CtaPill } from "../../components/CtaPill";
import { SceneBg, Stage } from "../../components/Stage";
import { Wordmark } from "../../components/Wordmark";
import { blinkScale, clamp, pop, springs } from "../../lib/anim";
import { usePalette } from "../../lib/palette";
import { fonts } from "../../theme";
import type { VanafNuZelfProps } from "../schema";

// CTA (blue): the folder has just closed again (map-dichtklap). Wordmark,
// button, the campaign line, and Buddy hops once next to the button.
export const CTA_T = {
  wordmark: 16,
  button: 26,
  subline: 38,
  hop: 30, // 30..44
  hopLen: 14,
  blink: [70],
};

const BUDDY = 170;
const BUDDY_X = 540;
const FEET_Y = 860;

export const CtaScene: React.FC<{ props: VanafNuZelfProps["cta"] }> = ({ props }) => {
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
  const buddyIn = pop(frame, fps, 10, springs.bouncy);
  const ht = interpolate(frame, [CTA_T.hop, CTA_T.hop + CTA_T.hopLen], [0, 1], clamp);
  const hop = Math.sin(Math.PI * ht) * 50;
  const landT = frame - (CTA_T.hop + CTA_T.hopLen);
  const squash = ht > 0 && ht < 1 ? 1.06 : landT >= 0 && landT < 10 ? interpolate(landT, [0, 3, 10], [0.84, 1.05, 1], clamp) : 1;

  return (
    <SceneBg color={p.blue}>
      <Stage offsetY={-40}>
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
            top: 370,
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
            fontSize: 50,
            lineHeight: 1.2,
            color: p.white,
            opacity: sub,
            transform: `translateY(${(1 - sub) * 20}px)`,
          }}
        >
          {props.subline}
        </div>

        <Buddy
          size={BUDDY}
          body={p.white}
          eye={p.blueMascot}
          blink={blinkScale(frame, CTA_T.blink)}
          look={{ x: 0, y: -0.8 }}
          squash={squash}
          style={{
            position: "absolute",
            left: BUDDY_X - BUDDY / 2,
            top: FEET_Y - hop - BUDDY * BUDDY_RATIO + (1 - buddyIn) * 120,
            opacity: Math.min(1, buddyIn * 2),
          }}
        />
      </Stage>
    </SceneBg>
  );
};
