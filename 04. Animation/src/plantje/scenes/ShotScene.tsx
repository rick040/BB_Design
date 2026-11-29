import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { SceneBg, Stage } from "../../components/Stage";
import { Headline } from "../../components/Text";
import { clamp, pop, springs } from "../../lib/anim";
import { usePalette } from "../../lib/palette";
import { fonts } from "../../theme";
import { BellBubble, CAL, CalendarSheet, dayCell, Hand, Plant, Sill, WindowFrame } from "../Props";
import type { PlantjeProps } from "../schema";

// Scene 1+2 (light): one continuous shot at the window sill. A small cutting
// in a pot, a wall calendar on January ("Rust komt niet in één dag.").
// From `firstMonthAt` the months go by, one every `monthEvery` frames:
// the bell rings, a flat hand ticks the circled day off ("betaald"), a new
// leaf unfolds, and the page is torn off and drops away (no flip).
// Beats inside a month are relative to its start S (S + n).
export const SHOT_T = {
  ring: 18, // 18..34 yellow ring around the pay day of January (hook)
  ringLen: 16,
  bell: 0, // S: bell pops in and rings
  wiggleLen: 18,
  handIn: 6, // S+6..S+14 the hand comes in
  tap: 14, // S+14: tap on the day
  check: 15, // S+15..S+25 checkmark draws, "betaald" comes up
  leaf: 18, // S+18..S+34 a new leaf unfolds
  leafLen: 16,
  handOut: 22, // S+22..S+32 the hand goes
  bellOut: 28, // S+28..S+36 bell fades
  tear: 32, // S+32..S+38 the page tears loose at the top left
  drop: 38, // S+38..S+56 it drops away
};

const CAL_X = 548;
const CAL_Y = 30;
// The calendar is drawn at this scale (big enough to read on a phone).
const CS = 1.3;
const PLANT = { x: 290, y: 806, scale: 1.25 };
const SILL_Y = 800;
const BELL = { cx: 468, cy: 104, size: 130 };
const START_LEAVES = 2;

export const ShotScene: React.FC<{
  hook: PlantjeProps["hook"];
  calendar: PlantjeProps["calendar"];
  firstMonthAt: number;
  monthEvery: number;
  leaf: string;
  leafDark: string;
  soil: string;
  /** Accent (colors.alert): bell, ring, sunlight. */
  accent: string;
}> = ({ hook, calendar, firstMonthAt, monthEvery, leaf, leafDark, soil, accent }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = usePalette();
  const n = calendar.months.length;
  const start = (k: number) => firstMonthAt + k * monthEvery;

  // Which month is on top, and how far its page has gone.
  let g = START_LEAVES;
  for (let k = 0; k < n; k++) {
    const s = start(k);
    g += interpolate(frame, [s + SHOT_T.leaf, s + SHOT_T.leaf + SHOT_T.leafLen], [0, 1], clamp);
  }
  const sway = 7 * Math.sin(frame / 20);

  // Sunlight patch on the sill drifts slowly: time is passing.
  const sunX = interpolate(frame, [0, 240], [600, 760], clamp);

  const pages: React.ReactNode[] = [];
  // Draw from the last month (bottom) to the first (top).
  for (let k = n - 1; k >= 0; k--) {
    const s = start(k);
    const ringIn =
      k === 0
        ? interpolate(frame, [SHOT_T.ring, SHOT_T.ring + SHOT_T.ringLen], [0, 1], clamp)
        : interpolate(frame, [s - 4, s + 8], [0, 1], clamp);
    const check = interpolate(frame, [s + SHOT_T.check, s + SHOT_T.check + 10], [0, 1], {
      ...clamp,
      easing: Easing.out(Easing.cubic),
    });
    const paidIn = interpolate(frame, [s + SHOT_T.check + 2, s + SHOT_T.check + 14], [0, 1], clamp);
    const isLast = k === n - 1;
    const tear = isLast ? 0 : interpolate(frame, [s + SHOT_T.tear, s + SHOT_T.drop], [0, 1], { ...clamp, easing: Easing.out(Easing.quad) });
    const drop = isLast
      ? 0
      : interpolate(frame, [s + SHOT_T.drop, s + SHOT_T.drop + 18], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
    if (drop >= 1) continue;
    const rot = -9 * tear - 26 * drop;
    pages.push(
      <CalendarSheet
        key={k}
        month={calendar.months[k]}
        firstWeekday={calendar.firstWeekday[k] ?? 0}
        days={calendar.days[k] ?? 30}
        payDay={calendar.payDay}
        ring={ringIn}
        check={check}
        paidIn={paidIn}
        paidLabel={calendar.paid}
        ringColor={accent}
        style={{
          left: 0,
          top: 0,
          transformOrigin: "100% 0%",
          transform: `translate(${-50 * drop}px, ${520 * drop}px) rotate(${rot}deg)`,
          opacity: 1 - interpolate(drop, [0.4, 1], [0, 1], clamp),
        }}
      />,
    );
  }

  // Bell + hand for the month that is active now.
  let active = -1;
  for (let k = 0; k < n; k++) {
    if (frame >= start(k) - 2 && frame < start(k) + monthEvery) active = k;
  }
  let bell: React.ReactNode = null;
  let hand: React.ReactNode = null;
  if (active >= 0) {
    const s = start(active);
    const bellIn = pop(frame, fps, s + SHOT_T.bell, springs.pop);
    const bellOut = interpolate(frame, [s + SHOT_T.bellOut, s + SHOT_T.bellOut + 8], [0, 1], clamp);
    const wt = frame - s;
    const wiggle = wt >= 0 && wt <= SHOT_T.wiggleLen ? Math.sin(wt * 1.6) * 16 * (1 - wt / SHOT_T.wiggleLen) : 0;
    const waves = wt >= 0 && wt <= SHOT_T.wiggleLen + 4 ? Math.min(1, wt / 3) * (1 - Math.max(0, wt - SHOT_T.wiggleLen) / 4) : 0;
    const vis = bellIn * (1 - bellOut);
    bell = (
      <div style={{ opacity: Math.min(1, vis * 1.5) }}>
        <div
          style={{
            position: "absolute",
            right: 1080 - (BELL.cx - BELL.size / 2 - 14),
            top: BELL.cy - 36,
            height: 72,
            padding: "0 26px",
            borderRadius: 36,
            background: p.white,
            boxShadow: "0 10px 24px rgba(1,30,140,0.14)",
            color: p.blue,
            fontFamily: fonts.display,
            fontWeight: 600,
            fontSize: 40,
            letterSpacing: "-0.03em",
            lineHeight: "72px",
            whiteSpace: "nowrap",
            transform: `translateX(${(1 - bellIn) * 30}px)`,
          }}
        >
          {calendar.seintje}
        </div>
        <BellBubble
          size={BELL.size}
          color={accent}
          glyph={p.blue}
          wiggle={wiggle}
          waves={waves}
          style={{ left: BELL.cx - BELL.size / 2, top: BELL.cy - BELL.size / 2, transform: `scale(${bellIn})` }}
        />
      </div>
    );

    const cell = dayCell(calendar.payDay, calendar.firstWeekday[active] ?? 0);
    const tip = { x: CAL_X + (cell.x + 8) * CS, y: CAL_Y + (cell.y + 4) * CS };
    const hin = interpolate(frame, [s + SHOT_T.handIn, s + SHOT_T.tap], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
    const hout = interpolate(frame, [s + SHOT_T.handOut, s + SHOT_T.handOut + 10], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
    const press = interpolate(frame, [s + SHOT_T.tap - 1, s + SHOT_T.tap + 1, s + SHOT_T.tap + 5], [0, 1, 0], clamp);
    const away = (1 - hin) + hout;
    const ripple = interpolate(frame, [s + SHOT_T.tap, s + SHOT_T.tap + 14], [0, 1], clamp);
    if (hin > 0 && hout < 1) {
      hand = (
        <>
          <div
            style={{
              position: "absolute",
              left: tip.x - 70 * ripple,
              top: tip.y - 70 * ripple,
              width: 140 * ripple,
              height: 140 * ripple,
              borderRadius: "50%",
              border: `5px solid ${p.blueMid}`,
              opacity: ripple > 0 && ripple < 1 ? 1 - ripple : 0,
            }}
          />
          <Hand
            fill={p.blueSoft}
            line={p.blueMid}
            tilt={-12}
            scale={1.2}
            style={{ left: tip.x + away * 480 - press * 6, top: tip.y - away * 100 + press * 2 }}
          />
        </>
      );
    }
  }

  return (
    <SceneBg color={p.light}>
      <Headline text={hook.headline} color={p.blue} delay={-24} stagger={3} />

      <Stage>
        <WindowFrame x={30} y={0} w={490} h={770} frame={p.blueSoft} pane="#e9efff" />
        <Sill y={SILL_Y} top="#dfe6ff" edge={p.blueSoft} wall="#f0f3ff" />
        {/* Sunlight on the sill: a slanted window shape, slowly moving */}
        <svg width={1080} height={900} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {[0, 1].map((c) => (
            <polygon
              key={c}
              points={`${sunX - 260 + c * 130},${SILL_Y + 2} ${sunX - 140 + c * 130},${SILL_Y + 2} ${sunX - 90 + c * 130},${SILL_Y + 26} ${sunX - 210 + c * 130},${SILL_Y + 26}`}
              fill={accent}
              opacity={0.35}
            />
          ))}
        </svg>
        {/* Calendar clip */}
        <div
          style={{
            position: "absolute",
            left: CAL_X + (CAL.w * CS) / 2 - 60,
            top: CAL_Y - 20,
            width: 120,
            height: 40,
            borderRadius: 10,
            background: p.blue,
            zIndex: 3,
          }}
        />
        <div style={{ position: "absolute", left: CAL_X, top: CAL_Y, transform: `scale(${CS})`, transformOrigin: "0 0" }}>
          {pages}
        </div>
        <Plant
          g={g}
          leaf={leaf}
          leafDark={leafDark}
          soil={soil}
          pot={p.blueMid}
          rim={p.blueSoft}
          sway={sway}
          scale={PLANT.scale}
          x={PLANT.x}
          y={PLANT.y}
        />
        {bell}
        {hand}
      </Stage>
    </SceneBg>
  );
};
