import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { SceneBg, Stage } from "../../components/Stage";
import { Headline } from "../../components/Text";
import { clamp } from "../../lib/anim";
import { usePalette } from "../../lib/palette";
import { DominoStone, STONE_H, STONE_W } from "../DominoStone";
import type { DominoProps } from "../schema";

// Scene 1+2 (light), one shot: a row of five stones, the first one wobbles
// on frame 0 and, from `fallAt`, tips over in slow motion until it touches
// the second, which starts to lean. Nothing hits the floor.
export const FALL_T = {
  wobbleGrow: 60, // wobble amplitude grows over the first 2 s
  fallLen: 40, // fallAt..fallAt+40: the first stone tips to the contact angle
  leanLen: 46, // then the second stone starts to lean
};

export const GROUND_Y = 860;
const GAP = 80;
const ROW_W = STONE_W.reduce((a, b) => a + b, 0) + GAP * 4;
const X0 = (1080 - ROW_W) / 2;
export const ROW_X = STONE_W.map((_, i) => X0 + STONE_W.slice(0, i).reduce((a, b) => a + b, 0) + GAP * i);
/** Angle at which stone 1 touches stone 2. */
export const CONTACT = (Math.asin(GAP / STONE_H[0]) * 180) / Math.PI;

export const FallScene: React.FC<{
  stones: DominoProps["stones"];
  props: DominoProps["fall"];
  fallAt: number;
}> = ({ stones, props, fallAt }) => {
  const frame = useCurrentFrame();
  const p = usePalette();

  // Wobble: tips forward on its front edge and drops back, a bit more each time.
  const amp = interpolate(frame, [0, FALL_T.wobbleGrow], [2.5, 6], clamp);
  const wob = frame < fallAt ? Math.max(0, Math.sin((frame + 4) / 4.2)) * amp : 0;
  const fall = interpolate(frame, [fallAt, fallAt + FALL_T.fallLen], [0, 1], {
    ...clamp,
    easing: Easing.in(Easing.quad),
  });
  const lean = interpolate(
    frame,
    [fallAt + FALL_T.fallLen, fallAt + FALL_T.fallLen + FALL_T.leanLen],
    [0, 1],
    { ...clamp, easing: Easing.out(Easing.quad) },
  );
  const lean2 = 7 * lean;
  // While stone 2 leans by phi, stone 1 rests on its face:
  // sin(a1) - sin(phi)·cos(a1) = GAP / H1.
  const k = Math.sin((lean2 * Math.PI) / 180);
  const resting = ((Math.asin(GAP / STONE_H[0] / Math.sqrt(1 + k * k)) + Math.atan(k)) * 180) / Math.PI;
  const a1 = frame < fallAt ? wob : lean > 0 ? resting : CONTACT * fall;
  const angles = [a1, lean2, 0, 0, 0];

  // Slow-motion trail behind the top of stone 1 (dashed arc).
  const pivotX = ROW_X[0] + STONE_W[0];
  const R = STONE_H[0];
  const arc = (deg: number) => {
    const r = (deg * Math.PI) / 180;
    return [pivotX + R * Math.sin(r), GROUND_Y - R * Math.cos(r)];
  };
  const trailFrom = Math.max(0, a1 - 12);
  const [ax, ay] = arc(trailFrom);
  const [bx, by] = arc(a1);
  const trailOn = frame >= fallAt + 4 && a1 - trailFrom > 1;
  // Little motion marks next to the wobbling stone.
  const markOn = frame < fallAt && wob > amp * 0.55 ? 1 : 0;

  return (
    <SceneBg color={p.light}>
      <Headline text={props.headline} color={p.blue} delay={-24} stagger={3} />
      <Stage>
        {/* Floor line */}
        <div
          style={{
            position: "absolute",
            left: 20,
            right: 20,
            top: GROUND_Y,
            height: 6,
            borderRadius: 3,
            background: p.blueSoft,
          }}
        />
        {trailOn ? (
          <svg width={1080} height={900} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            <path
              d={`M ${ax} ${ay} A ${R} ${R} 0 0 1 ${bx} ${by}`}
              fill="none"
              stroke={p.blueSoft}
              strokeWidth={8}
              strokeDasharray="16 14"
              strokeLinecap="round"
            />
          </svg>
        ) : null}
        <svg
          width={1080}
          height={900}
          style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: markOn }}
        >
          {[0, 1].map((i) => (
            <path
              key={i}
              d={`M ${ROW_X[0] - 30 - i * 22} ${GROUND_Y - R + 30 + i * 6} q -14 30 0 60`}
              fill="none"
              stroke={p.blueMid}
              strokeWidth={7}
              strokeLinecap="round"
            />
          ))}
        </svg>
        {stones.map((label, i) => (
          <DominoStone
            key={i}
            label={label}
            x={ROW_X[i]}
            groundY={GROUND_Y}
            w={STONE_W[i]}
            h={STONE_H[i]}
            angle={angles[i]}
            face={p.blue}
            ink={p.white}
            pip={p.blueSoft}
            edge={p.blue}
          />
        ))}
      </Stage>
    </SceneBg>
  );
};
