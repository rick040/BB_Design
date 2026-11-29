import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { SceneBg, Stage } from "../../components/Stage";
import { Headline } from "../../components/Text";
import { clamp } from "../../lib/anim";
import { usePalette } from "../../lib/palette";
import { Ball } from "../Ball";
import { Hand, type HandColors, restOffset } from "../Hand";
import { ballAt, handAt, type JuggleCfg, juggleTime } from "../juggle";
import type { BallData, JonglerenProps } from "../schema";

// Scene 1+2 (light), one shot. Two flat hands juggle five dates. One more
// ball (yellow) comes in from the side, the right hand catches it, the
// rhythm hurries and stutters, and the yellow ball is thrown too high. It
// hangs and wobbles at the top while everything else slows to a stop.
// Nothing falls: the ball zoom dives into the yellow ball.

export const BALL = 132;
const HAND_SCALE = 1.2;
const R = BALL / 2;

export const CFG: JuggleCfg = {
  n: 5,
  beat: 10,
  dwell: 7,
  cx: 540,
  handY: 735,
  inner: 140,
  outer: 300,
  peakY: 240,
  rest: restOffset(R, HAND_SCALE),
};

/** Where the yellow ball hangs (and where the ball zoom dives in). */
export const EXTRA_TOP = { x: 540, y: 125 };

// Relative to extraAt (E + n)
export const JUGGLE_T = {
  headlineOut: -16, // E-16..E-9 the first headline fades out
  headline2: -11, // pops in while the first one fades
  lobLen: 16, // E..E+16 the yellow ball lobs into the right hand
  hold: 8, // held for 8 frames
  riseLen: 30, // thrown too high, reaches the top at E+54
  hurryFrom: 18, // the hands hurry and stutter
  freezeFrom: 50, // everything slows down...
  freezeTo: 64, // ...and stops
};

const smooth = (t: number) => t * t * (3 - 2 * t);

export const ballTones = (p: ReturnType<typeof usePalette>, teal: string) => [
  p.blueSoft,
  p.white,
  teal,
  p.blueSoft,
  p.white,
];

export const JuggleScene: React.FC<{
  props: JonglerenProps["juggle"];
  balls: BallData[];
  extra: BallData;
  extraAt: number;
  teal: string;
  hand: string;
  /** Colour of the sixth ball (yellow). */
  accent: string;
}> = ({ props, balls, extra, extraAt, teal, hand, accent }) => {
  const frame = useCurrentFrame();
  const p = usePalette();
  const E = extraAt;
  const e = (n: number) => E + n;

  const timeOpts = {
    start: 100,
    hurryFrom: e(JUGGLE_T.hurryFrom),
    hurry: 1.35,
    freezeFrom: e(JUGGLE_T.freezeFrom),
    freezeTo: e(JUGGLE_T.freezeTo),
  };
  const tau = juggleTime(frame, timeOpts);
  const tauHurry = juggleTime(timeOpts.hurryFrom, timeOpts);
  // Throws after the hurry start get uneven heights (the rhythm stutters).
  const heightOf = (n: number) => (n * CFG.beat > tauHurry ? 1 + 0.2 * Math.sin(n * 2.1) : 1);
  const stutter = smooth(interpolate(frame, [timeOpts.hurryFrom, timeOpts.hurryFrom + 12], [0, 1], clamp));
  const still = interpolate(frame, [timeOpts.freezeFrom, timeOpts.freezeTo], [1, 0], clamp);
  const jitter = (k: number) => ({
    x: 5 * stutter * still * Math.sin(frame * 1.7 + k),
    y: 4 * stutter * still * Math.cos(frame * 2.3 + k),
  });

  const hands = [0, 1].map((h) => {
    const hp = handAt(CFG, h, tau);
    const j = jitter(h * 2);
    return { x: hp.x + j.x, y: hp.y + j.y };
  });

  // The yellow ball
  const lobEnd = e(JUGGLE_T.lobLen);
  const throwAt = lobEnd + JUGGLE_T.hold;
  const topAt = throwAt + JUGGLE_T.riseLen;
  const holdOff = { x: 40, y: -14 };
  const rightAt = (f: number) => {
    const hp = handAt(CFG, 1, juggleTime(f, timeOpts));
    return { x: hp.x + holdOff.x, y: hp.y + CFG.rest + holdOff.y };
  };
  let extraPos: { x: number; y: number } | null = null;
  let extraTilt = 0;
  if (frame >= E) {
    if (frame < lobEnd) {
      const t = (frame - E) / JUGGLE_T.lobLen;
      const a = { x: 1180, y: 70 };
      const b = rightAt(lobEnd);
      extraPos = { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t - 4 * 70 * t * (1 - t) };
      extraTilt = -40 * (1 - t);
    } else if (frame < throwAt) {
      const r = rightAt(frame);
      const j = jitter(4);
      extraPos = { x: r.x + j.x, y: r.y + j.y };
    } else {
      const a = rightAt(throwAt);
      const t = Math.min(1, (frame - throwAt) / JUGGLE_T.riseLen);
      const x = a.x + (EXTRA_TOP.x - a.x) * Easing.out(Easing.cubic)(t);
      const y = a.y + (EXTRA_TOP.y - a.y) * Easing.out(Easing.quad)(t);
      const w = Math.max(0, frame - topAt + 6);
      // It hangs at the top and wobbles.
      const wob = Math.min(1, w / 10);
      extraPos = { x: x + 7 * wob * Math.sin(w * 0.55), y: y + 3 * wob * Math.sin(w * 0.9) };
      extraTilt = 12 * wob * Math.sin(w * 0.55 + 0.6);
    }
  }

  const h1Out = interpolate(frame, [e(JUGGLE_T.headlineOut), e(JUGGLE_T.headlineOut + 7)], [1, 0], {
    ...clamp,
    easing: Easing.inOut(Easing.cubic),
  });

  const tones = ballTones(p, teal);
  const handColors: HandColors = {
    hand,
    line: "rgba(1, 59, 255, 0.28)",
    sleeve: p.blueDim,
    cuff: p.white,
  };

  return (
    <SceneBg color={p.light}>
      <div style={{ opacity: h1Out }}>
        <Headline text={props.headline} color={p.blue} delay={-24} stagger={3} />
      </div>
      <Headline text={props.headline2} color={p.blue} delay={e(JUGGLE_T.headline2)} stagger={3} />
      <Stage>
        {balls.map((b, i) => {
          const pos = ballAt(CFG, i, tau, heightOf);
          const j = pos.hand >= 0 ? jitter(pos.hand * 2) : { x: 0, y: 0 };
          return (
            <Ball
              key={i}
              size={BALL}
              day={b.day}
              fill={tones[i % tones.length]}
              ink={p.blue}
              outline={p.blue}
              outlineWidth={4}
              tilt={pos.hand >= 0 ? 0 : 6 * Math.sin(pos.beat * 1.3)}
              style={{ position: "absolute", left: pos.x + j.x - R, top: pos.y + j.y - R }}
            />
          );
        })}
        {extraPos ? (
          <Ball
            size={BALL}
            day={extra.day}
            fill={accent}
            ink={p.blue}
            outline={p.blue}
            outlineWidth={4}
            tilt={extraTilt}
            style={{ position: "absolute", left: extraPos.x - R, top: extraPos.y - R }}
          />
        ) : null}
        <Hand x={hands[0].x} y={hands[0].y} side="left" colors={handColors} scale={HAND_SCALE} sleeve={12} />
        <Hand x={hands[1].x} y={hands[1].y} side="right" colors={handColors} scale={HAND_SCALE} sleeve={12} />
      </Stage>
    </SceneBg>
  );
};
