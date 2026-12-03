import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Buddy, BUDDY_RATIO } from "../../components/Buddy";
import { SceneBg, Stage } from "../../components/Stage";
import { Headline, Subline } from "../../components/Text";
import { blinkScale, clamp, pop, springs } from "../../lib/anim";
import { usePalette } from "../../lib/palette";
import { fonts } from "../../theme";
import type { GeenAiProps } from "../schema";

// Timeline (frames, scene-local). The first ~12 frames overlap the transition.
// A yellow marker underlines the amount and the date in the mail (fixed rules,
// no guessing); both pop out as chips, the rest of the mail drops away.
export const RULES_T = {
  markAmount: 24,
  chipAmount: 38,
  markDate: 48,
  chipDate: 62,
  mailGone: 80,
  chipsUp: 96,
  hop: 98,
  hopLen: 14,
  subline: 100,
  blink: 122,
};

const DOC = { x: 250, y: 0, w: 600, h: 500 };
const ROW_AMOUNT_Y = 200;
const ROW_DATE_Y = 330;
const CHIP_W = 330;
const CHIP_H = 120;
const CHIP_FROM = {
  amount: { x: DOC.x + 260, y: DOC.y + ROW_AMOUNT_Y - 30 },
  date: { x: DOC.x + 260, y: DOC.y + ROW_DATE_Y - 30 },
};
const CHIP_MID = { amount: { x: 180, y: 560 }, date: { x: 570, y: 560 } };
const CHIP_END = { amount: { x: 180, y: 250 }, date: { x: 570, y: 250 } };
const BUDDY = 150;

const Bar: React.FC<{ w: number; color: string }> = ({ w, color }) => (
  <div style={{ width: w, height: 18, borderRadius: 9, background: color, margin: "14px 0" }} />
);

const Chip: React.FC<{ label: string; value: string; x: number; y: number; s: number; color: string; labelColor: string; bg: string }> = ({
  label,
  value,
  x,
  y,
  s,
  color,
  labelColor,
  bg,
}) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      width: CHIP_W,
      height: CHIP_H,
      borderRadius: 34,
      background: bg,
      boxShadow: "0 20px 50px rgba(0,20,120,0.28)",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      paddingLeft: 34,
      boxSizing: "border-box",
      transform: `scale(${0.6 + 0.4 * s})`,
      opacity: Math.min(1, s * 2),
    }}
  >
    <div style={{ fontFamily: fonts.ui, fontSize: 26, fontWeight: 500, color: labelColor }}>{label}</div>
    <div style={{ fontFamily: fonts.display, fontSize: 52, fontWeight: 500, color, letterSpacing: "-0.04em", lineHeight: 1.05 }}>{value}</div>
  </div>
);

export const RulesScene: React.FC<{ props: GeenAiProps["rules"]; bill: GeenAiProps["bill"] }> = ({ props, bill }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = usePalette();

  const markA = interpolate(frame, [RULES_T.markAmount, RULES_T.markAmount + 10], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const markD = interpolate(frame, [RULES_T.markDate, RULES_T.markDate + 10], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });

  // Mail drops away.
  const gone = interpolate(frame, [RULES_T.mailGone, RULES_T.mailGone + 16], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });

  // Chips: out of the mail, then up to the centre.
  const chipPos = (key: "amount" | "date", start: number) => {
    const out = pop(frame, fps, start, springs.pop);
    const up = pop(frame, fps, RULES_T.chipsUp, springs.smooth);
    const from = CHIP_FROM[key];
    const mid = CHIP_MID[key];
    const end = CHIP_END[key];
    const x1 = from.x + (mid.x - from.x) * out;
    const y1 = from.y + (mid.y - from.y) * out;
    return { x: x1 + (end.x - x1) * up, y: y1 + (end.y - y1) * up, s: out };
  };
  const ca = chipPos("amount", RULES_T.chipAmount);
  const cd = chipPos("date", RULES_T.chipDate);

  // Buddy: next to the mail, small bounce per chip, then hops to the centre.
  const bounce = (start: number) => interpolate(frame, [start, start + 3, start + 9], [1, 0.82, 1], clamp);
  let squash = Math.min(bounce(RULES_T.chipAmount), bounce(RULES_T.chipDate));
  const u = interpolate(frame, [RULES_T.hop, RULES_T.hop + RULES_T.hopLen], [0, 1], { ...clamp, easing: Easing.inOut(Easing.sin) });
  const restX = 140;
  const restFeet = 500;
  const endX = 540;
  const endFeet = 580;
  const bx = restX + (endX - restX) * u;
  const feet = restFeet + (endFeet - restFeet) * u - Math.sin(Math.PI * u) * 90;
  const landF = RULES_T.hop + RULES_T.hopLen;
  if (frame >= landF) squash = interpolate(frame, [landF, landF + 3, landF + 9], [1, 0.8, 1], clamp);
  const look =
    frame < RULES_T.markDate
      ? { x: 0.9, y: -0.1 }
      : frame < RULES_T.hop
        ? { x: 0.9, y: 0.3 }
        : { x: 0, y: -0.8 };

  const rowText: React.CSSProperties = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "baseline",
    fontFamily: fonts.ui,
    fontSize: 34,
    color: p.ink,
    position: "relative",
  };
  const mark = (v: number): React.CSSProperties => ({
    position: "absolute",
    left: -14,
    right: -14,
    top: -6,
    bottom: -8,
    borderRadius: 12,
    background: p.red,
    transform: `scaleX(${v})`,
    transformOrigin: "0% 50%",
    zIndex: 0,
  });

  return (
    <SceneBg color={p.blue}>
      <Headline text={props.headline} color={p.white} delay={6} />
      <Stage offsetY={30}>
        {/* The forwarded mail */}
        <div
          style={{
            position: "absolute",
            left: DOC.x,
            top: DOC.y,
            width: DOC.w,
            height: DOC.h,
            borderRadius: 40,
            background: p.white,
            padding: "36px 40px",
            boxSizing: "border-box",
            boxShadow: "0 30px 80px rgba(0,20,120,0.3)",
            transform: `translateY(${gone * 160}px) rotate(${gone * 7}deg) scale(${1 - gone * 0.3})`,
            opacity: 1 - gone,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div
              style={{
                width: 64,
                height: 64,
                borderRadius: "50%",
                background: p.grey,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: fonts.ui,
                fontWeight: 600,
                fontSize: 30,
                color: p.blueMid,
              }}
            >
              {bill.sender[0]}
            </div>
            <div style={{ fontFamily: fonts.ui, fontWeight: 600, fontSize: 34, color: p.ink }}>{bill.sender}</div>
          </div>
          <div style={{ fontFamily: fonts.ui, fontSize: 30, color: "#4a4a55", marginTop: 22 }}>{props.greeting}</div>
          <Bar w={480} color={p.grey} />
          <div style={{ ...rowText, marginTop: 6 }}>
            <div style={mark(markA)} />
            <span style={{ position: "relative", zIndex: 1 }}>{props.amountLabel}</span>
            <span style={{ position: "relative", zIndex: 1, fontWeight: 650 }}>{bill.amount}</span>
          </div>
          <Bar w={400} color={p.grey} />
          <Bar w={460} color={p.grey} />
          <div style={{ ...rowText, marginTop: 6 }}>
            <div style={mark(markD)} />
            <span style={{ position: "relative", zIndex: 1 }}>{props.dueLabel}</span>
            <span style={{ position: "relative", zIndex: 1, fontWeight: 650 }}>{props.dueRaw}</span>
          </div>
          <Bar w={300} color={p.grey} />
        </div>

        <Buddy
          size={BUDDY}
          body={p.white}
          eye={p.blueMascot}
          blink={blinkScale(frame, [RULES_T.blink])}
          look={look}
          squash={squash}
          style={{ position: "absolute", left: bx - BUDDY / 2, top: feet - BUDDY * BUDDY_RATIO }}
        />

        {frame >= RULES_T.chipAmount ? (
          <Chip label={props.chipAmountLabel} value={bill.amount} x={ca.x} y={ca.y} s={ca.s} color={p.blue} labelColor={p.greyText} bg={p.white} />
        ) : null}
        {frame >= RULES_T.chipDate ? (
          <Chip label={props.chipDateLabel} value={props.chipDate} x={cd.x} y={cd.y} s={cd.s} color={p.blue} labelColor={p.greyText} bg={p.white} />
        ) : null}
      </Stage>
      <Subline text={props.subline} color={p.blueText} delay={RULES_T.subline} />
    </SceneBg>
  );
};
