import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Buddy, BUDDY_RATIO } from "../../components/Buddy";
import { CtaPill } from "../../components/CtaPill";
import { SceneBg, Stage } from "../../components/Stage";
import { Wordmark } from "../../components/Wordmark";
import { blinkScale, clamp, pop, springs } from "../../lib/anim";
import { usePalette } from "../../lib/palette";
import { fonts } from "../../theme";
import { bezier, PaperPlane, planeBox, trailPath } from "../PaperPlane";
import type { VliegtuigjeProps } from "../schema";

// CTA: Buddy throws one more paper plane; it loops up and lands as the button.
export const CTA_T = {
  windup: 2,
  throw: 8, // 8..32 the plane loops to the button
  flyLen: 24,
  wordmark: 10,
  button: 30,
  subline: 42,
  blink: 62,
};

const PILL_C: [number, number] = [540, 420];
const BUDDY = 160;
const BUDDY_X = 540;
const FEET_Y = 830;

export const CtaScene: React.FC<{ props: VliegtuigjeProps["cta"] }> = ({ props }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = usePalette();

  const fly = interpolate(frame, [CTA_T.throw, CTA_T.throw + CTA_T.flyLen], [0, 1], {
    ...clamp,
    easing: Easing.inOut(Easing.sin),
  });
  const a: [number, number] = [BUDDY_X + 70, FEET_Y - 150];
  const c: [number, number] = [1080, 160];
  const b = bezier(a, c, PILL_C, fly);
  const planeOut = interpolate(frame, [CTA_T.button - 2, CTA_T.button + 4], [1, 0], clamp);
  const wm = pop(frame, fps, CTA_T.wordmark, springs.smooth);
  const btn = pop(frame, fps, CTA_T.button, springs.bouncy);
  const arrow = pop(frame, fps, CTA_T.button + 6, springs.pop);
  const nudge = frame > CTA_T.button + 14 ? Math.max(0, Math.sin((frame - CTA_T.button - 14) / 4)) * 8 : 0;
  const sub = interpolate(frame, [CTA_T.subline, CTA_T.subline + 14], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });
  const throwSq = interpolate(frame, [CTA_T.windup, CTA_T.throw, CTA_T.throw + 6], [1, 0.85, 1.08], clamp);
  const settle = interpolate(frame, [CTA_T.throw + 6, CTA_T.throw + 14], [1.08, 1], clamp);
  const sq = frame < CTA_T.throw + 6 ? throwSq : settle;
  const box = planeBox(10, 10, 150);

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

        {fly > 0 && planeOut > 0 ? (
          <svg width={1080} height={900} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            <path
              d={trailPath(a, c, PILL_C, fly)}
              fill="none"
              stroke={p.white}
              strokeOpacity={0.5 * planeOut}
              strokeWidth={6}
              strokeDasharray="18 16"
              strokeLinecap="round"
            />
          </svg>
        ) : null}

        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: PILL_C[1] - 52,
            display: "flex",
            justifyContent: "center",
            opacity: Math.min(1, btn * 2),
            transform: `scale(${1.3 * btn})`,
          }}
        >
          <CtaPill text={props.button} arrowIn={arrow} arrowNudge={nudge} />
        </div>

        {fly > 0 && planeOut > 0 ? (
          <div
            style={{
              position: "absolute",
              left: b.x - box / 2,
              top: b.y - box / 2,
              transform: `rotate(${b.angle}deg) scale(${planeOut})`,
              filter: "drop-shadow(0 14px 20px rgba(0,10,80,0.3))",
            }}
          >
            <PaperPlane fold={1} sheetW={10} sheetH={10} planeL={150} paper={p.white} shade={p.blueSoft} />
          </div>
        ) : null}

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

        <Buddy
          size={BUDDY}
          body={p.white}
          eye={p.blueMascot}
          blink={frame > CTA_T.button + 4 && frame < CTA_T.button + 22 ? 0.2 : blinkScale(frame, [CTA_T.blink])}
          look={{ x: frame < CTA_T.button ? 0.6 : 0, y: -0.8 }}
          squash={sq}
          style={{ position: "absolute", left: BUDDY_X - BUDDY / 2, top: FEET_Y - BUDDY * BUDDY_RATIO }}
        />
      </Stage>
    </SceneBg>
  );
};
