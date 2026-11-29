import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { SceneBg, Stage } from "../../components/Stage";
import { Headline } from "../../components/Text";
import { clamp, shake } from "../../lib/anim";
import { usePalette } from "../../lib/palette";
import { BELL_BODY_CY, BELL_PIVOT, BELL_RATIO, BigBell, SoundArcs } from "../Bell";
import type { ZachtSeintjeProps } from "../schema";

// Scene 1+2 (light), one shot: a big bell rings with sound lines around it
// (readable without sound), rings harder, the picture trembles a little, and
// then everything freezes. All movement is short and soft: no flashes.

export const RING = {
  size: 500,
  pivotX: 540,
  pivotY: 150,
  period: 9, // frames per swing
  amp: 8, // degrees, scene 1
  ampHard: 13, // degrees, scene 2
  // Scene 1 rings in bursts (scene-local frames), so it never rattles on.
  bursts: [
    [-12, 24],
    [34, 66],
  ] as [number, number][],
  shakeLen: 12, // frames of soft trembling after `harderAt`
  shakeAmp: 5, // px
};

const BELL_H = RING.size * BELL_RATIO;
const BELL_TOP = RING.pivotY - BELL_PIVOT * BELL_H;
const BODY_CY = BELL_TOP + BELL_BODY_CY * BELL_H;

/** 0..1 ringing strength in scene 1 (smooth in and out of each burst). */
const burstEnv = (f: number) => {
  for (const [a, b] of RING.bursts) {
    if (f >= a && f <= b) {
      return Math.min(interpolate(f, [a, a + 5], [0, 1], clamp), interpolate(f, [b - 6, b], [1, 0], clamp));
    }
  }
  return 0;
};

export const RingScene: React.FC<{
  props: ZachtSeintjeProps["ring"];
  harderAt: number;
  freezeAt: number;
}> = ({ props, harderAt, freezeAt }) => {
  const frame = useCurrentFrame();
  const p = usePalette();
  // Freeze: from `freezeAt` on, every animation reads the same frame.
  const f = Math.min(frame, freezeAt);
  const hard = f >= harderAt;

  const env = hard ? interpolate(f, [harderAt, harderAt + 6], [0, 1], clamp) : burstEnv(f);
  const amp = hard ? RING.ampHard : RING.amp;
  const w = (2 * Math.PI) / RING.period;
  const angle = amp * env * Math.sin(w * f);
  const clapper = -amp * 1.5 * env * Math.sin(w * (f - 2));

  // Sound lines keep moving outward while the bell rings, and fade in rests.
  const arcPhase = hard ? f / 13 : f / 18;
  const arcCount = hard ? 4 : 3;
  const arcOpacity = 0.3 + 0.7 * (hard ? 1 : Math.max(env, 0.25));

  // Soft, short tremble of the picture right after it rings harder.
  const tr = frame < freezeAt ? shake(frame, harderAt + 4, RING.shakeLen, RING.shakeAmp) : { x: 0, y: 0, r: 0 };

  // Frozen: the colour drains a little from the sound lines (it went quiet).
  const still = interpolate(frame, [freezeAt, freezeAt + 8], [0, 1], clamp);

  return (
    <SceneBg color={p.light}>
      <Headline text={props.headline} color={p.blue} delay={-24} stagger={3} sizeFactor={0.9} />
      <Stage offsetY={10}>
        <div style={{ position: "absolute", inset: 0, transform: `translate(${tr.x}px, ${tr.y}px) rotate(${tr.r * 0.4}deg)` }}>
          {/* Soft floor shadow, swings along a little */}
          <div
            style={{
              position: "absolute",
              left: RING.pivotX - 190 + angle * 3,
              top: BELL_TOP + BELL_H + 50,
              width: 380,
              height: 44,
              borderRadius: "50%",
              background: p.blue,
              opacity: 0.08,
            }}
          />
          <svg width={1080} height={900} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            <SoundArcs
              cx={RING.pivotX}
              cy={BODY_CY}
              r0={300}
              travel={hard ? 200 : 170}
              phase={arcPhase}
              count={arcCount}
              color={p.blue}
              width={hard ? 19 : 16}
              spread={hard ? 38 : 32}
              opacity={arcOpacity * (1 - 0.45 * still)}
            />
          </svg>
          <BigBell
            size={RING.size}
            angle={angle}
            clapper={clapper}
            fill={p.red}
            outline={p.blue}
            shade="#f0b400"
            style={{ position: "absolute", left: RING.pivotX - RING.size / 2, top: BELL_TOP }}
          />
        </div>
      </Stage>
    </SceneBg>
  );
};
