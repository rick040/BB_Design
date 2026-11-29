import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Buddy, BUDDY_RATIO } from "../../components/Buddy";
import { CtaPill } from "../../components/CtaPill";
import { SceneBg, Stage } from "../../components/Stage";
import { Wordmark } from "../../components/Wordmark";
import { blinkScale, clamp, pop, springs } from "../../lib/anim";
import { usePalette } from "../../lib/palette";
import { fonts } from "../../theme";
import { Sun } from "../Props";
import type { WolkjeProps } from "../schema";

// CTA (blue): wordmark, button, and the little sun coming up behind Buddy.
export const CTA_T = {
  wordmark: 8,
  button: 18,
  subline: 30,
  sun: 12, // 12..40 the sun rises behind Buddy
  sunLen: 28,
  blink: 56,
};

const PILL_Y = 420;
const BUDDY = 160;
const BUDDY_X = 540;
const FEET_Y = 860;
const SUN = 200;

export const CtaScene: React.FC<{ props: WolkjeProps["cta"]; sunColor: string }> = ({ props, sunColor }) => {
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
  const rise = interpolate(frame, [CTA_T.sun, CTA_T.sun + CTA_T.sunLen], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });

  return (
    <SceneBg color={p.blue}>
      <Stage offsetY={-30}>
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 150,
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
            top: 560,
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

        {/* Sun rises behind Buddy */}
        <Sun
          size={SUN}
          color={sunColor}
          spin={frame * 1.2}
          style={{
            left: BUDDY_X + 30,
            top: FEET_Y - 150 - rise * 90,
            opacity: rise,
          }}
        />
        <Buddy
          size={BUDDY}
          body={p.white}
          eye={p.blueMascot}
          blink={frame > CTA_T.button + 4 && frame < CTA_T.button + 22 ? 0.2 : blinkScale(frame, [CTA_T.blink])}
          look={{ x: 0.5, y: -0.6 }}
          style={{ position: "absolute", left: BUDDY_X - BUDDY / 2 - 40, top: FEET_Y - BUDDY * BUDDY_RATIO }}
        />
      </Stage>
    </SceneBg>
  );
};
