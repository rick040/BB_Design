import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { BillCard } from "../../components/BillCard";
import { Buddy, BUDDY_RATIO } from "../../components/Buddy";
import { SceneBg, Stage } from "../../components/Stage";
import { Headline } from "../../components/Text";
import { blinkScale, clamp, pop, shake, springs } from "../../lib/anim";
import { usePalette } from "../../lib/palette";
import { fonts } from "../../theme";
import type { GeenAiProps } from "../schema";

// Timeline (frames, scene-local).
// The "AI-model" chip creeps toward the bill and scans it; Buddy hops onto
// the bill, bumps the chip away, a yellow strike crosses it out and it drops.
export const HOOK_T = {
  hopStart: 34,
  hopLen: 16,
  bump: 50, // Buddy lands = chip gets bumped
  strike: 56,
  strikeLen: 8,
  drop: 70,
  blink: 84,
};

const BILL = { x: 110, y: 300 };
const BUDDY = 160;
const LAND = { x: 470, feet: BILL.y + 6 };
const CHIP_W = 330;
const CHIP_H = 100;

const Sparkle: React.FC<{ size: number; color: string }> = ({ size, color }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" style={{ display: "block" }}>
    <path d="M20 2c1.6 9.4 8.6 16.4 18 18-9.4 1.6-16.4 8.6-18 18-1.6-9.4-8.6-16.4-18-18 9.4-1.6 16.4-8.6 18-18Z" fill={color} />
  </svg>
);

export const HookScene: React.FC<{ props: GeenAiProps["hook"]; bill: GeenAiProps["bill"] }> = ({ props, bill }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = usePalette();

  // Chip creeps in from the top right while it "scans".
  const creep = interpolate(frame, [-20, HOOK_T.bump], [0, 1], { ...clamp, easing: Easing.inOut(Easing.sin) });
  let chipX = 680 - creep * 110;
  let chipY = 60 + creep * 80 + Math.sin(frame / 7) * 6;
  let chipR = -4 + Math.sin(frame / 9) * 2;
  // Bumped away by Buddy.
  const bumped = pop(frame, fps, HOOK_T.bump, springs.bouncy);
  chipX += bumped * 170;
  chipY -= bumped * 40;
  chipR += bumped * 9;
  const sh = shake(frame, HOOK_T.bump, 12, 14);
  // Drops off the bottom after the strike.
  const fall = interpolate(frame, [HOOK_T.drop, HOOK_T.drop + 20], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  chipY += fall * 900;
  chipR += fall * 40;
  const chipOpacity = 1 - interpolate(frame, [HOOK_T.drop + 10, HOOK_T.drop + 20], [0, 1], clamp);
  const strike = interpolate(frame, [HOOK_T.strike, HOOK_T.strike + HOOK_T.strikeLen], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });

  // Scan beam sweeps over the bill until Buddy lands.
  const scanning = frame < HOOK_T.bump;
  const beamY = BILL.y + 20 + ((frame + 40) % 40) / 40 * 290;
  const beamOpacity = scanning ? 0.16 : interpolate(frame, [HOOK_T.bump, HOOK_T.bump + 6], [0.16, 0], clamp);

  // Buddy hops in from the bottom left and lands on the bill.
  const u = interpolate(frame, [HOOK_T.hopStart, HOOK_T.hopStart + HOOK_T.hopLen], [0, 1], {
    ...clamp,
    easing: Easing.inOut(Easing.sin),
  });
  const startX = -160;
  const startFeet = 760;
  const bx = startX + (LAND.x - startX) * u;
  const feet = startFeet + (LAND.feet - startFeet) * u - Math.sin(Math.PI * u) * 70;
  const land = HOOK_T.hopStart + HOOK_T.hopLen;
  const squash =
    frame < HOOK_T.hopStart
      ? 1
      : frame < land
        ? interpolate(frame, [HOOK_T.hopStart, HOOK_T.hopStart + 4, land], [0.85, 1.12, 1.05], clamp)
        : interpolate(frame, [land, land + 3, land + 9], [1, 0.78, 1], clamp);
  const look =
    frame < land
      ? { x: 0.7, y: -0.4 }
      : frame < HOOK_T.drop + 6
        ? { x: 0.3, y: -0.9 }
        : { x: 0, y: 0.2 };

  return (
    <SceneBg color={p.light}>
      <Headline text={props.headline} color={p.blue} delay={-40} />
      <Stage offsetY={10}>
        <BillCard sender={bill.sender} subject={bill.subject} amount={bill.amount} dueLabel={bill.dueLabel} style={{ position: "absolute", left: BILL.x, top: BILL.y }} />
        {/* Scan beam */}
        <div
          style={{
            position: "absolute",
            left: BILL.x + 20,
            width: 820,
            top: beamY,
            height: 34,
            borderRadius: 17,
            background: p.ink,
            opacity: beamOpacity,
          }}
        />
        {/* Buddy (behind the chip, in front of the bill) */}
        {frame >= HOOK_T.hopStart ? (
          <Buddy
            size={BUDDY}
            body={p.blueMascot}
            eye={p.white}
            blink={blinkScale(frame, [HOOK_T.blink])}
            look={look}
            squash={squash}
            style={{ position: "absolute", left: bx - BUDDY / 2, top: feet - BUDDY * BUDDY_RATIO }}
          />
        ) : null}
        {/* AI chip */}
        <div
          style={{
            position: "absolute",
            left: chipX + sh.x,
            top: chipY + sh.y,
            width: CHIP_W,
            height: CHIP_H,
            borderRadius: CHIP_H / 2,
            background: p.ink,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 18,
            transform: `rotate(${chipR + sh.r}deg)`,
            opacity: chipOpacity,
            boxShadow: "0 20px 50px rgba(17,17,20,0.25)",
          }}
        >
          <Sparkle size={44} color={p.white} />
          <span style={{ fontFamily: fonts.display, fontWeight: 500, fontSize: 46, color: p.white, letterSpacing: "-0.03em" }}>
            {props.aiLabel}
          </span>
          {/* Strike */}
          <div
            style={{
              position: "absolute",
              left: -24,
              right: -24,
              top: CHIP_H / 2 - 9,
              height: 18,
              borderRadius: 9,
              background: p.red,
              transform: `rotate(-9deg) scaleX(${strike})`,
              transformOrigin: "0% 50%",
            }}
          />
        </div>
      </Stage>
    </SceneBg>
  );
};
