import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Buddy, BUDDY_RATIO } from "../../components/Buddy";
import { SceneBg, Stage } from "../../components/Stage";
import { Headline } from "../../components/Text";
import { blinkScale, clamp, pop, springs } from "../../lib/anim";
import { usePalette } from "../../lib/palette";
import { BellBubble, CalendarSheet, Plant, Sill, spoutTip, WateringCan, WindowFrame } from "../Props";
import type { PlantjeProps } from "../schema";

// Scene 3 (blue): months later. The plant has grown a lot. The words of the
// headline get their own beat: "Seintje." (the bell rings), "Betalen." (the
// day on the calendar is ticked off), "Weer een maand." (Buddy waters the
// plant with a small watering can and one more leaf unfolds).
export const GROW_T = {
  head: 6, // headline words pop from here
  bell: 8, // bell rings by the calendar
  check: 24, // 24..34 the pay day is ticked off
  buddyIn: 10, // 10..26 Buddy hops in from the right
  buddyLen: 16,
  tilt: 34, // 34..44 the can tilts
  pourEnd: 80, // water stops
  untilt: 82, // 82..92 the can goes back
  leaf: 58, // 58..78 one more leaf
  leafLen: 20,
  happy: 94, // Buddy hops, eyes happy
};

const SILL_Y = 840;
const PLANT = { x: 320, y: 846, scale: 1.15 };
const BUDDY = 240;
const BUDDY_X = 820;
const CAN = { x: 604, y: 500, scale: 1.2 };
const CAL_POS = { x: 700, y: 24, scale: 0.95 };
const BELL = { cx: 640, cy: 78, size: 112 };

export const GrowScene: React.FC<{
  props: PlantjeProps["grow"];
  calendar: PlantjeProps["calendar"];
  leaf: string;
  leafDark: string;
  soil: string;
  accent: string;
}> = ({ props, calendar, leaf, leafDark, soil, accent }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = usePalette();

  const g = 8 + interpolate(frame, [GROW_T.leaf, GROW_T.leaf + GROW_T.leafLen], [0, 1], clamp);
  const sway = 6 * Math.sin(frame / 20);

  // Bell
  const bellIn = pop(frame, fps, GROW_T.bell, springs.pop);
  const bt = frame - GROW_T.bell;
  const wiggle = bt >= 0 && bt <= 18 ? Math.sin(bt * 1.6) * 16 * (1 - bt / 18) : 0;
  const waves = bt >= 0 && bt <= 22 ? Math.min(1, bt / 3) * (1 - Math.max(0, bt - 18) / 4) : 0;
  const check = interpolate(frame, [GROW_T.check, GROW_T.check + 10], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });

  // Buddy hops in
  const inU = interpolate(frame, [GROW_T.buddyIn, GROW_T.buddyIn + GROW_T.buddyLen], [0, 1], clamp);
  const bx = BUDDY_X + (1 - Easing.out(Easing.cubic)(inU)) * 420;
  const hopIn = Math.sin(Math.PI * Math.min(1, inU * 1.0)) * 70 * (inU < 1 ? 1 : 0);
  const land = interpolate(frame, [GROW_T.buddyIn + GROW_T.buddyLen, GROW_T.buddyIn + GROW_T.buddyLen + 4, GROW_T.buddyIn + GROW_T.buddyLen + 10], [1, 0.86, 1], clamp);
  const hapU = interpolate(frame, [GROW_T.happy, GROW_T.happy + 12], [0, 1], clamp);
  const hop = Math.sin(Math.PI * hapU) * 46;
  const squash = frame < GROW_T.happy ? land : interpolate(frame, [GROW_T.happy + 12, GROW_T.happy + 15, GROW_T.happy + 20], [1, 0.88, 1], clamp);

  // Watering can: comes in with Buddy, tilts, pours, goes back.
  const tiltIn = interpolate(frame, [GROW_T.tilt, GROW_T.tilt + 10], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const tiltOut = interpolate(frame, [GROW_T.untilt, GROW_T.untilt + 10], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const tilt = -36 * tiltIn * (1 - tiltOut);
  const canX = CAN.x + (bx - BUDDY_X);
  const canY = CAN.y - hopIn - hop;
  const tip = spoutTip(canX, canY, tilt, CAN.scale);
  const pouring = frame >= GROW_T.tilt + 8 && frame <= GROW_T.pourEnd;
  const pourFade = Math.min(
    interpolate(frame, [GROW_T.tilt + 8, GROW_T.tilt + 12], [0, 1], clamp),
    interpolate(frame, [GROW_T.pourEnd - 4, GROW_T.pourEnd], [1, 0], clamp),
  );
  const soilY = PLANT.y - 172 * PLANT.scale;
  const target = { x: PLANT.x + 60, y: soilY };
  const drops: React.ReactNode[] = [];
  if (pouring) {
    for (let i = 0; i < 7; i++) {
      const t = (((frame * 1.4 + i * 7) % 20) + 20) % 20 / 20;
      const x = tip.x + (target.x - tip.x) * t;
      const y = tip.y + (target.y - tip.y) * t + Math.sin(Math.PI * t) * -14;
      drops.push(
        <ellipse key={i} cx={x} cy={y} rx={11} ry={15} fill={p.white} opacity={pourFade * (1 - t * 0.4)} />,
      );
    }
  }
  // The plant perks up when it gets water.
  const perk = interpolate(frame, [GROW_T.tilt + 14, GROW_T.tilt + 26, GROW_T.tilt + 40], [1, 1.04, 1], clamp);

  return (
    <SceneBg color={p.blue}>
      <Headline text={props.headline} color={p.white} delay={GROW_T.head} stagger={4} />

      <Stage>
        <WindowFrame x={30} y={0} w={490} h={800} frame="#3d6cff" pane="#1d4fff" />
        <Sill y={SILL_Y} top="#4a76ff" edge={p.blueMid} wall="#0a42fa" />

        {/* The calendar, months later */}
        <div
          style={{
            position: "absolute",
            left: CAL_POS.x,
            top: CAL_POS.y,
            transform: `scale(${CAL_POS.scale})`,
            transformOrigin: "0 0",
          }}
        >
          <CalendarSheet
            month={calendar.laterMonth}
            firstWeekday={calendar.laterFirstWeekday}
            days={calendar.laterDays}
            payDay={calendar.payDay}
            ring={1}
            check={check}
            ringColor={accent}
            style={{ left: 0, top: 0 }}
          />
        </div>
        <BellBubble
          size={BELL.size}
          color={accent}
          glyph={p.blue}
          wiggle={wiggle}
          waves={waves}
          style={{
            left: BELL.cx - BELL.size / 2,
            top: BELL.cy - BELL.size / 2,
            transform: `scale(${bellIn})`,
          }}
        />

        <div style={{ position: "absolute", inset: 0, transform: `scale(${perk})`, transformOrigin: `${PLANT.x}px ${PLANT.y}px` }}>
          <Plant g={g} leaf={leaf} leafDark={leafDark} soil={soil} pot={p.white} rim={p.blueSoft} sway={sway} scale={PLANT.scale} x={PLANT.x} y={PLANT.y} />
        </div>

        <svg width={1080} height={900} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {drops}
        </svg>

        <WateringCan color={accent} dark="#e0a800" tilt={tilt} scale={CAN.scale} style={{ left: canX, top: canY }} />

        <Buddy
          size={BUDDY}
          body={p.white}
          eye={p.blueMascot}
          squash={squash}
          blink={frame >= GROW_T.happy && frame < GROW_T.happy + 20 ? 0.18 : blinkScale(frame, [48])}
          look={{ x: -0.9, y: frame < GROW_T.happy ? 0.5 : -0.3 }}
          style={{
            position: "absolute",
            left: bx - BUDDY / 2,
            top: SILL_Y + 4 - BUDDY * BUDDY_RATIO - hopIn - hop,
          }}
        />
      </Stage>
    </SceneBg>
  );
};
