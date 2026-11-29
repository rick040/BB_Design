import React from "react";
import { Easing, useCurrentFrame, useVideoConfig } from "remotion";
import { Buddy, BUDDY_RATIO } from "../../components/Buddy";
import { SceneBg, Stage } from "../../components/Stage";
import { Headline, Subline } from "../../components/Text";
import { BellGlyph } from "../../draaiknop/DialStage";
import { blinkScale, pop, springs } from "../../lib/anim";
import { usePalette } from "../../lib/palette";
import { fonts } from "../../theme";
import { CalendarIcon } from "../../zo-werkt-het/components/CalendarIcon";
import { Ball } from "../Ball";
import { Hand, type HandColors, restOffset } from "../Hand";
import type { BallData, JonglerenProps } from "../schema";
import { BALL as BIG_BALL, ballTones, EXTRA_TOP } from "./JuggleScene";

// Scene 3 (blue). The yellow ball comes out of the ball zoom and drops;
// Buddy springs up from below and catches it on his head, just in time.
// He lays it in a narrow rack on the right. Then the hands toss him the
// other balls one by one; each lands on his head and he lays it in the
// rack, sorted by date. When the hands are empty they wave, and the rack
// turns out to be an agenda: a white card with the month, a label per
// row and a little bell (seintje) per date.

export const RACK_T = {
  headline: 16,
  fallFrom: 12, // the yellow ball starts to drop...
  catch: 30, // ...and lands on Buddy's head as he lands
  glide0: 34, // laid in the rack 34..46
  toss0: 44, // the hands toss the other balls, one per 10 frames
  tossGap: 10,
  flight: 12,
  glideLen: 10,
  subline: 56,
  handsOpen: 90, // empty hands open and wave
  morph: 110, // the rack turns into an agenda
  morphLen: 18,
  labels: 116,
  bells: 128,
  blink: 150,
};

const BALL = 100;
const R = BALL / 2;
const BUDDY = 200;
const BUDDY_H = BUDDY * BUDDY_RATIO;
const BX = 410;
const FEET = 770;

export const RACK = { x: 586, y: 12, w: 474, header: 96, rowH: 108, slotX: 662 };
export const rowY = (r: number) => RACK.y + RACK.header + RACK.rowH * r + RACK.rowH / 2;
const RACK_BOTTOM = RACK.y + RACK.header + RACK.rowH * 6 + 10;
const POST = { l: RACK.slotX - 64, r: RACK.slotX + 64, top: 96 };

// Both arms come in from the left edge, clear of the subline.
const HAND_SCALE = 0.8;
const HANDS = [
  { x: 92, y: 600, side: "left" as const, sleeve: 42 },
  { x: 262, y: 662, side: "right" as const, sleeve: -40 },
];
const REST = restOffset(R, HAND_SCALE);
// Where each ball sits in its hand before it is tossed (toss order k).
const IN_HAND: Record<number, { h: number; dx: number; dy: number }> = {
  0: { h: 1, dx: 0, dy: REST - 74 },
  1: { h: 0, dx: 26, dy: REST },
  2: { h: 1, dx: -36, dy: REST + 2 },
  3: { h: 0, dx: -32, dy: REST + 4 },
  4: { h: 1, dx: 38, dy: REST + 4 },
};

const smooth = (t: number) => t * t * (3 - 2 * t);
const c01 = (t: number) => Math.max(0, Math.min(1, t));
const bump = (t: number, len: number) => (t < 0 || t > len ? 0 : Math.sin((Math.PI * t) / len));

/** Sorted rows: rowOf[i] for ball i (0..4 the five, 5 the extra). */
const sortRows = (all: BallData[]) => {
  const order = all.map((b, i) => ({ i, d: parseInt(b.day, 10) || 0 })).sort((a, b) => a.d - b.d);
  const rowOf: number[] = [];
  order.forEach((o, r) => {
    rowOf[o.i] = r;
  });
  return rowOf;
};

/** Ball positions on the 1080 × 900 stage, for the zoom into the yellow one. */
export const extraSlot = (balls: BallData[], extra: BallData) => {
  const rowOf = sortRows([...balls, extra]);
  return { x: RACK.slotX, y: rowY(rowOf[5]), r: R };
};

export const RackScene: React.FC<{
  props: JonglerenProps["rack"];
  balls: BallData[];
  extra: BallData;
  teal: string;
  hand: string;
  accent: string;
}> = ({ props, balls, extra, teal, hand, accent }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = usePalette();
  const T = RACK_T;
  const all = [...balls, extra];
  const rowOf = sortRows(all);
  const tones = [...ballTones(p, teal), accent];

  const tossAt = (k: number) => T.toss0 + k * T.tossGap;
  const landAt = (k: number) => tossAt(k) + T.flight;
  const landings = [T.catch, ...[0, 1, 2, 3, 4].map(landAt)];
  const glides = [T.glide0, ...[0, 1, 2, 3, 4].map((k) => landAt(k) + 1)];

  // Buddy springs up from below and lands exactly when the ball does.
  const feetAt = (f: number) => {
    if (f >= T.catch) return FEET;
    const t = c01((f - 8) / (T.catch - 8));
    return FEET + (1250 - FEET) * Math.pow(1 - t, 2) - 4 * 110 * t * (1 - t);
  };
  const squashAt = (f: number) => {
    let s = 1;
    for (const L of landings) s -= 0.13 * bump(f - L, 9);
    return s;
  };
  const leanAt = (f: number) => {
    let a = 0;
    for (const g of glides) a += 7 * bump(f - g, T.glideLen + 2);
    return a;
  };
  const headAt = (f: number) => ({
    x: BX - 10,
    y: feetAt(f) - BUDDY_H * squashAt(f) - R + 14,
  });

  // Hands
  const handOpen = smooth(c01((frame - T.handsOpen) / 10));
  const handPos = (h: number, f: number) => {
    let dy = 0;
    for (let k = 0; k < 5; k++) {
      if (IN_HAND[k].h !== h) continue;
      dy -= 26 * bump(f - (tossAt(k) - 5), 12);
    }
    return { x: HANDS[h].x, y: HANDS[h].y + dy };
  };
  const slot = (i: number) => ({ x: RACK.slotX, y: rowY(rowOf[i]) });

  const glidePos = (from: { x: number; y: number }, to: { x: number; y: number }, t: number) => {
    const e = Easing.inOut(Easing.cubic)(t);
    return { x: from.x + (to.x - from.x) * e, y: from.y + (to.y - from.y) * e - 40 * Math.sin(Math.PI * t) };
  };

  type BallState = { x: number; y: number; size: number; tilt: number; z: number };
  const states: BallState[] = [];

  // Yellow ball (index 5)
  {
    const sl = slot(5);
    let st: BallState;
    if (frame < T.fallFrom) {
      const w = frame + 30;
      st = { x: EXTRA_TOP.x + 7 * Math.sin(w * 0.55), y: EXTRA_TOP.y, size: BIG_BALL, tilt: 12 * Math.sin(w * 0.55 + 0.6), z: 3 };
    } else if (frame < T.catch) {
      const t = (frame - T.fallFrom) / (T.catch - T.fallFrom);
      const hd = headAt(T.catch);
      st = {
        x: EXTRA_TOP.x + (hd.x - EXTRA_TOP.x) * t,
        y: EXTRA_TOP.y + (hd.y - EXTRA_TOP.y) * t * t,
        size: BIG_BALL + (BALL - BIG_BALL) * t,
        tilt: 12 * (1 - t),
        z: 3,
      };
    } else if (frame < T.glide0) {
      const hd = headAt(frame);
      st = { ...hd, size: BALL, tilt: 0, z: 3 };
    } else {
      const t = c01((frame - T.glide0) / T.glideLen);
      st = { ...glidePos(headAt(T.glide0), sl, t), size: BALL, tilt: 0, z: t < 1 ? 3 : 1 };
    }
    states[5] = st;
  }
  // The five others, toss order k = ball index
  for (let k = 0; k < 5; k++) {
    const ih = IN_HAND[k];
    const inHand = (f: number) => {
      const hp = handPos(ih.h, f);
      return { x: hp.x + ih.dx, y: hp.y + ih.dy };
    };
    const t0 = tossAt(k);
    const L = landAt(k);
    let st: BallState;
    if (frame < t0) {
      st = { ...inHand(frame), size: BALL, tilt: 0, z: 0 };
    } else if (frame < L) {
      const t = (frame - t0) / T.flight;
      const a = inHand(t0);
      const b = headAt(L);
      const H = Math.min(a.y, b.y) - 300;
      st = {
        x: a.x + (b.x - a.x) * t,
        y: a.y + (b.y - a.y) * t - 4 * H * t * (1 - t),
        size: BALL,
        tilt: 20 * Math.sin(t * Math.PI),
        z: 2,
      };
    } else if (frame < L + 1) {
      st = { ...headAt(frame), size: BALL, tilt: 0, z: 2 };
    } else {
      const t = c01((frame - L - 1) / T.glideLen);
      st = { ...glidePos(headAt(L + 1), slot(k), t), size: BALL, tilt: 0, z: t < 1 ? 2 : 1 };
    }
    states[k] = st;
  }

  // Settle bounce when a ball lands in its slot.
  const settle = (i: number) => {
    const done = glides[i === 5 ? 0 : i + 1] + T.glideLen;
    return 1 + 0.08 * bump(frame - done, 8);
  };

  // Rack turns into an agenda
  const m = smooth(c01((frame - T.morph) / T.morphLen));
  const head = smooth(c01((frame - T.morph - 6) / 12));
  const card = {
    x: RACK.x,
    y: POST.top - 6 + (RACK.y - (POST.top - 6)) * m,
    w: POST.r - POST.l + 30 + (RACK.w - (POST.r - POST.l + 30)) * m,
  };

  const handColors: HandColors = {
    hand,
    line: "rgba(1, 59, 255, 0.28)",
    sleeve: p.blueDim,
    cuff: p.white,
  };

  const fd = feetAt(frame);
  const sq = squashAt(frame);
  const look =
    frame < T.catch
      ? { x: 0.4, y: -1 }
      : frame >= T.morph
        ? { x: 0.2, y: -0.2 }
        : (() => {
            // Look at the hands before each landing, at the rack while laying.
            for (const g of glides) if (frame >= g && frame < g + T.glideLen) return { x: 0.9, y: -0.3 };
            return { x: -0.8, y: -0.7 };
          })();

  const order = [0, 1, 2, 3, 4, 5].sort((a, b) => states[a].z - states[b].z);
  const renderBall = (i: number) => {
    const s = states[i];
    const sc = s.z === 1 ? settle(i) : 1;
    return (
      <Ball
        key={i}
        size={s.size}
        day={all[i].day}
        fill={tones[i]}
        ink={p.blue}
        outline={p.blue}
        outlineWidth={4}
        tilt={s.tilt}
        style={{ position: "absolute", left: s.x - s.size / 2, top: s.y - s.size / 2, transform: `scale(${sc})` }}
      />
    );
  };

  return (
    <SceneBg color={p.blue}>
      <Headline text={props.headline} color={p.white} delay={T.headline} stagger={3} />
      <Subline text={props.subline} color={p.blueText} delay={T.subline} />
      <Stage>
        {/* The rack (before the morph) */}
        <svg width={1080} height={900} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          <rect
            x={card.x}
            y={card.y}
            width={card.w}
            height={RACK_BOTTOM - card.y}
            rx={32}
            fill={p.white}
            opacity={Math.min(1, m * 2)}
          />
          <g opacity={1 - m} stroke={p.white} strokeLinecap="round">
            <line x1={POST.l} y1={POST.top} x2={POST.l} y2={RACK_BOTTOM} strokeWidth={12} />
            <line x1={POST.r} y1={POST.top} x2={POST.r} y2={RACK_BOTTOM} strokeWidth={12} />
            <line x1={POST.l} y1={POST.top} x2={POST.r} y2={POST.top} strokeWidth={12} />
            {[0, 1, 2, 3, 4, 5].map((r) => (
              <line key={r} x1={POST.l} y1={rowY(r) + R + 4} x2={POST.r} y2={rowY(r) + R + 4} strokeWidth={10} />
            ))}
          </g>
          <g opacity={m} stroke={p.grey} strokeWidth={3}>
            {[0, 1, 2, 3, 4, 5].map((r) => (
              <line key={r} x1={RACK.x + 22} y1={rowY(r) - RACK.rowH / 2} x2={RACK.x + RACK.w - 22} y2={rowY(r) - RACK.rowH / 2} />
            ))}
          </g>
        </svg>
        {/* Agenda header, labels and bells */}
        <div
          style={{
            position: "absolute",
            left: RACK.x + 26,
            top: RACK.y + 14,
            display: "flex",
            alignItems: "center",
            gap: 18,
            opacity: head,
            transform: `translateY(${(1 - head) * 14}px)`,
          }}
        >
          <CalendarIcon size={64} day={props.iconText} band={p.blue} ink={p.ink} />
          <span style={{ fontFamily: fonts.display, fontWeight: 600, fontSize: 46, color: p.ink, letterSpacing: "-0.03em" }}>
            {props.month}
          </span>
        </div>
        {all.map((b, i) => {
          const r = rowOf[i];
          const t = smooth(c01((frame - T.labels - r * 3) / 10));
          const bell = pop(frame, fps, T.bells + r * 3, springs.pop);
          return (
            <React.Fragment key={i}>
              <div
                style={{
                  position: "absolute",
                  left: RACK.slotX + R + 22,
                  top: rowY(r) - 28,
                  height: 56,
                  lineHeight: "56px",
                  fontFamily: fonts.display,
                  fontWeight: 500,
                  fontSize: 46,
                  letterSpacing: "-0.02em",
                  color: p.ink,
                  opacity: t,
                  transform: `translateX(${(1 - t) * -24}px)`,
                  whiteSpace: "nowrap",
                }}
              >
                {b.label}
              </div>
              <div
                style={{
                  position: "absolute",
                  left: RACK.x + RACK.w - 72,
                  top: rowY(r) - 22,
                  transform: `scale(${bell})`,
                  opacity: Math.min(1, bell * 2),
                }}
              >
                <BellGlyph color={p.blue} size={44} />
              </div>
            </React.Fragment>
          );
        })}

        {/* Hands */}
        {HANDS.map((h, i) => {
          const hp = handPos(i, frame);
          const wave = 16 * Math.sin((frame - T.handsOpen - 6) * 0.32 + i * 1.4) * handOpen;
          return (
            <Hand
              key={i}
              x={hp.x}
              y={hp.y}
              side={h.side}
              colors={handColors}
              scale={HAND_SCALE}
              open={handOpen}
              wave={wave}
              sleeve={h.sleeve}
            />
          );
        })}

        {/* Balls still in the hands, in front so the dates stay readable */}
        {order.filter((i) => states[i].z === 0).map(renderBall)}
        <Buddy
          size={BUDDY}
          body={p.white}
          eye={p.blueMascot}
          blink={blinkScale(frame, [T.blink])}
          look={look}
          squash={sq}
          style={{
            position: "absolute",
            left: BX - BUDDY / 2,
            top: fd - BUDDY_H,
            transform: `rotate(${leanAt(frame)}deg)`,
            transformOrigin: "50% 100%",
          }}
        />

        {order.filter((i) => states[i].z > 0).map(renderBall)}
      </Stage>
    </SceneBg>
  );
};
