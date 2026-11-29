import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Checkmark } from "../../components/Checkmark";
import { Phone } from "../../components/Phone";
import { SceneBg } from "../../components/Stage";
import { Headline } from "../../components/Text";
import { clamp, pop, springs } from "../../lib/anim";
import { usePalette } from "../../lib/palette";
import { fonts } from "../../theme";
import { CoffeeCup } from "../CoffeeCup";
import type { SamenInstellenProps } from "../schema";
import { C1Stage, CUP_LEFT_X, CUP_RIGHT_X, CUP_TOP, PHONE_BOX, PHONE_TOP, Table } from "../TableStage";

// Scene 1+2 (light): one continuous shot. A table from the side, two full
// glass cups and a phone with the set-up page. Three steps pop up one by one;
// each gets a check and both coffee levels drop a notch. The coffee is the
// clock of the conversation. Exported for reuse (C3 "Samen instellen").

/** Frames relative to the start of step i (firstStep + i * stepGap). */
export const STEP_T = {
  pop: 0,
  check: 16, // check draws itself (10 frames)
  drop: 20, // coffee drops 20..38
  dropLen: 18,
  sloshLen: 44,
};

/** Coffee level and wobble at a given frame of the setup shot. */
export const coffeeAt = (
  frame: number,
  firstStep: number,
  stepGap: number,
  full: number,
  perStep: number,
) => {
  let level = full;
  let slosh = 0;
  for (let i = 0; i < 3; i++) {
    const s = firstStep + i * stepGap + STEP_T.drop;
    level -=
      perStep *
      interpolate(frame, [s, s + STEP_T.dropLen], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
    slosh = Math.max(slosh, interpolate(frame, [s, s + 8, s + STEP_T.sloshLen], [0, 1, 0], clamp));
  }
  return { level, slosh };
};

const Lock: React.FC<{ color: string }> = ({ color }) => (
  <svg width={20} height={24} viewBox="0 0 20 24" style={{ display: "block" }}>
    <rect x={2} y={10} width={16} height={12} rx={3} fill={color} />
    <path d="M5.5 10V7a4.5 4.5 0 0 1 9 0v3" fill="none" stroke={color} strokeWidth={2.6} />
  </svg>
);

/** The phone screen with the set-up page (web page, not an app). */
export const StepsScreen: React.FC<{
  setup: SamenInstellenProps["setup"];
  firstStep: number;
  stepGap: number;
}> = ({ setup, firstStep, stepGap }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = usePalette();
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: fonts.ui }}>
      {/* Address bar */}
      <div
        style={{
          position: "absolute",
          left: 40,
          right: 40,
          top: 60,
          height: 50,
          borderRadius: 25,
          background: p.grey,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 10,
          fontSize: 25,
          color: "#6b6b75",
        }}
      >
        <Lock color="#8a8a94" />
        {setup.url}
      </div>
      <div
        style={{
          position: "absolute",
          left: 34,
          top: 140,
          fontFamily: fonts.display,
          fontSize: 50,
          fontWeight: 600,
          letterSpacing: "-0.04em",
          color: p.blue,
        }}
      >
        {setup.header}
      </div>
      {setup.steps.map((label, i) => {
        const s = firstStep + i * stepGap;
        const inP = pop(frame, fps, s + STEP_T.pop, springs.pop);
        const check = interpolate(frame, [s + STEP_T.check, s + STEP_T.check + 10], [0, 1], clamp);
        const fill = interpolate(frame, [s + STEP_T.check - 2, s + STEP_T.check + 4], [0, 1], clamp);
        const top = 236 + i * 178;
        return (
          <React.Fragment key={i}>
            {/* Empty slot, so frame 0 already shows three steps are coming */}
            <div
              style={{
                position: "absolute",
                left: 20,
                right: 20,
                top,
                height: 156,
                borderRadius: 30,
                border: `4px dashed ${p.blueSoft}`,
                boxSizing: "border-box",
                opacity: 1 - Math.min(1, inP * 1.5),
              }}
            />
            <div
              style={{
                position: "absolute",
                left: 20,
                right: 20,
                top,
                height: 156,
                borderRadius: 30,
                background: p.white,
                boxShadow: "0 10px 26px rgba(1,30,140,0.12)",
                display: "flex",
                alignItems: "center",
                gap: 16,
                padding: "0 16px",
                boxSizing: "border-box",
                opacity: Math.min(1, inP * 1.6),
                transform: `translateY(${(1 - inP) * -26}px) scale(${0.85 + 0.15 * inP})`,
              }}
            >
              <div
                style={{
                  position: "relative",
                  width: 84,
                  height: 84,
                  flexShrink: 0,
                  borderRadius: "50%",
                  background: fill > 0 ? p.blueMid : p.white,
                  border: `5px solid ${p.blueMid}`,
                  boxSizing: "border-box",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: fonts.display,
                  fontSize: 44,
                  fontWeight: 600,
                  color: p.blueMid,
                }}
              >
                <span style={{ opacity: 1 - fill }}>{i + 1}</span>
                <Checkmark
                  size={46}
                  color={p.white}
                  progress={check}
                  strokeWidth={15}
                  style={{ position: "absolute", left: 14, top: 15 }}
                />
              </div>
              <div
                style={{
                  fontSize: 37,
                  fontWeight: 650,
                  lineHeight: 1.08,
                  color: p.ink,
                  whiteSpace: "pre-line",
                  letterSpacing: "-0.01em",
                }}
              >
                {label}
              </div>
            </div>
          </React.Fragment>
        );
      })}
    </div>
  );
};

/** Two cups and the table, shared by the light setup shot. */
export const SetupTable: React.FC<{
  coffee: SamenInstellenProps["coffee"];
  level: number;
  slosh: number;
  steam: number;
  children?: React.ReactNode;
}> = ({ coffee, level, slosh, steam, children }) => {
  const frame = useCurrentFrame();
  const p = usePalette();
  const ticks = [0, 1, 2].map((i) => coffee.full - coffee.perStep * (i + 1));
  const cup = {
    frame,
    level,
    slosh,
    steam,
    glass: "rgba(255,255,255,0.75)",
    glassLine: p.blueSoft,
    coffee: coffee.coffee,
    crema: coffee.crema,
    saucer: "#c7d3ff",
    steamColor: p.blueSoft,
    ticks,
  };
  return (
    <>
      <Table color={coffee.table} edge="#c7d3ff" />
      <CoffeeCup {...cup} handle="left" style={{ position: "absolute", left: CUP_LEFT_X, top: CUP_TOP }} />
      <CoffeeCup {...cup} handle="right" style={{ position: "absolute", left: CUP_RIGHT_X, top: CUP_TOP }} />
      {children}
    </>
  );
};

export const SetupScene: React.FC<{
  setup: SamenInstellenProps["setup"];
  coffee: SamenInstellenProps["coffee"];
  firstStep: number;
  stepGap: number;
}> = ({ setup, coffee, firstStep, stepGap }) => {
  const frame = useCurrentFrame();
  const p = usePalette();
  const { level, slosh } = coffeeAt(frame, firstStep, stepGap, coffee.full, coffee.perStep);
  // Steam fades as the coffee cools down and goes.
  const steam = interpolate(level, [coffee.full - coffee.perStep * 3, coffee.full], [0.15, 1], clamp);

  return (
    <SceneBg color={p.light}>
      <Headline text={setup.headline} color={p.blue} delay={-24} stagger={3} />
      <C1Stage>
        <SetupTable coffee={coffee} level={level} slosh={slosh} steam={steam}>
          <Phone
            width={PHONE_BOX.w}
            height={PHONE_BOX.h}
            screen="#eef2fb"
            style={{ position: "absolute", left: PHONE_BOX.x, top: PHONE_TOP }}
          >
            <StepsScreen setup={setup} firstStep={firstStep} stepGap={stepGap} />
          </Phone>
        </SetupTable>
      </C1Stage>
    </SceneBg>
  );
};
