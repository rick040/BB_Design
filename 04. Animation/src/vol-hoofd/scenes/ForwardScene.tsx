import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { BellBadge } from "../../components/Bell";
import { Buddy, BUDDY_RATIO } from "../../components/Buddy";
import { SceneBg, Stage } from "../../components/Stage";
import { Headline } from "../../components/Text";
import { blinkScale, clamp, pop, springs } from "../../lib/anim";
import { usePalette } from "../../lib/palette";
import { fonts } from "../../theme";
import type { VolHoofdProps } from "../schema";

// Timeline (frames, scene-local). The bill tab is forwarded, Buddy catches it
// and pins it on its day in the agenda.
export const FWD_T = {
  pill: 10, // "Doorsturen → jouwcode@…" appears
  fly: 22, // tab flies down to Buddy
  catch: 38, // Buddy catches it (squash)
  toss: 50, // Buddy tosses it onto the due day
  land: 64, // lands: the day fills, event title shows
  chip: 78, // reminder chip
  blink: 92,
  flyLen: 16,
  tossLen: 14,
};

const CARD = { x: 90, y: 300, w: 900, h: 330 };
const COL0 = CARD.x + 40;
const COL_W = (CARD.w - 80) / 7;
const CELL_Y = CARD.y + 120;
const CELL_H = 170;
const BUDDY = 180;
const BUDDY_X = 230;
const FEET = 870;
const TAB = { w: 400, h: 76 };

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export const ForwardScene: React.FC<{ props: VolHoofdProps["forward"]; bill: VolHoofdProps["bill"]; tabLabel: string }> = ({
  props,
  bill,
  tabLabel,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = usePalette();

  const pill = pop(frame, fps, FWD_T.pill, springs.pop);
  const a = interpolate(frame, [FWD_T.fly, FWD_T.fly + FWD_T.flyLen], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const b = interpolate(frame, [FWD_T.toss, FWD_T.toss + FWD_T.tossLen], [0, 1], { ...clamp, easing: Easing.inOut(Easing.sin) });
  const landed = frame >= FWD_T.land;

  // Tab centre: start under the pill → Buddy's hands → the due day.
  const start = { x: 540, y: 190 };
  const hands = { x: BUDDY_X + 40, y: FEET - BUDDY * BUDDY_RATIO * 0.55 };
  const cellX = COL0 + bill.dueCol * COL_W + COL_W / 2;
  const cell = { x: cellX, y: CELL_Y + CELL_H / 2 };
  let cx = lerp(start.x, hands.x, a);
  let cy = lerp(start.y, hands.y, a) - Math.sin(Math.PI * a) * 60;
  let sc = lerp(1, 0.6, a);
  if (frame >= FWD_T.toss) {
    cx = lerp(hands.x, cell.x, b);
    cy = lerp(hands.y, cell.y, b) - Math.sin(Math.PI * b) * 220;
    sc = lerp(0.6, 0.3, b);
  }

  // Buddy squash on catch and on toss.
  const squash =
    interpolate(frame, [FWD_T.catch, FWD_T.catch + 3, FWD_T.catch + 9], [1, 0.8, 1], clamp) *
    interpolate(frame, [FWD_T.toss - 4, FWD_T.toss, FWD_T.toss + 6], [1, 0.86, 1.06], clamp) *
    (frame > FWD_T.toss + 6 ? interpolate(frame, [FWD_T.toss + 6, FWD_T.toss + 12], [1 / 1.06, 1], clamp) : 1);
  const look =
    frame < FWD_T.catch
      ? { x: 0.4, y: -0.6 }
      : frame < FWD_T.toss + 4
        ? { x: 0.2, y: 0.3 }
        : { x: 0.8, y: -0.7 };

  const fill = pop(frame, fps, FWD_T.land, springs.pop);
  const chip = pop(frame, fps, FWD_T.chip, springs.bouncy);
  const ring = frame > FWD_T.chip + 6 ? Math.sin((frame - FWD_T.chip) / 2.2) * 14 * Math.max(0, 1 - (frame - FWD_T.chip - 6) / 30) : 0;

  return (
    <SceneBg color={p.blue}>
      <Headline text={props.headline} color={p.white} delay={-3} stagger={3} />
      <Stage>
        {/* Forward bar */}
        <div
          style={{
            position: "absolute",
            left: 130,
            right: 130,
            top: 40,
            height: 92,
            borderRadius: 46,
            background: "rgba(255,255,255,0.16)",
            display: "flex",
            alignItems: "center",
            gap: 18,
            padding: "0 34px",
            fontFamily: fonts.ui,
            fontSize: 32,
            color: p.white,
            opacity: Math.min(1, pill * 1.5),
            transform: `scale(${0.9 + 0.1 * pill})`,
            whiteSpace: "nowrap",
            boxSizing: "border-box",
          }}
        >
          <span style={{ fontWeight: 600 }}>Doorsturen →</span>
          <span style={{ color: p.blueSoft }}>{props.to}</span>
        </div>

        {/* Agenda week */}
        <div
          style={{
            position: "absolute",
            left: CARD.x,
            top: CARD.y,
            width: CARD.w,
            height: CARD.h,
            borderRadius: 34,
            background: p.white,
            boxShadow: "0 30px 80px rgba(0, 10, 60, 0.3)",
            fontFamily: fonts.ui,
            color: p.ink,
          }}
        >
          <div style={{ position: "absolute", left: 40, top: 26, fontSize: 32, fontWeight: 600 }}>{props.month}</div>
          {props.weekdays.map((d, i) => {
            const isDue = i === bill.dueCol;
            return (
              <div
                key={d}
                style={{
                  position: "absolute",
                  left: 40 + i * COL_W,
                  top: 80,
                  width: COL_W,
                  textAlign: "center",
                  fontSize: 24,
                  color: p.greyText,
                }}
              >
                {d}
                <div
                  style={{
                    marginTop: 8,
                    fontSize: 40,
                    fontWeight: 600,
                    color: isDue && landed ? p.blue : p.ink,
                  }}
                >
                  {props.weekStart + i}
                </div>
              </div>
            );
          })}
          {/* Event block on the due day */}
          <div
            style={{
              position: "absolute",
              left: 40 + bill.dueCol * COL_W + 6,
              top: CELL_Y - CARD.y + 50,
              width: COL_W - 12,
              height: CELL_H - 50,
              borderRadius: 18,
              background: p.blue,
              color: p.white,
              fontSize: 21,
              fontWeight: 600,
              lineHeight: 1.15,
              padding: "12px 10px",
              boxSizing: "border-box",
              transform: `scale(${fill})`,
              opacity: fill,
            }}
          >
            {props.event}
            <div style={{ fontWeight: 400, fontSize: 19, marginTop: 6, opacity: 0.85 }}>{bill.amount}</div>
          </div>
        </div>

        {/* Reminder chip */}
        <div
          style={{
            position: "absolute",
            left: 400,
            top: 690,
            display: "flex",
            alignItems: "center",
            gap: 16,
            padding: "14px 30px 14px 16px",
            borderRadius: 50,
            background: p.red,
            fontFamily: fonts.ui,
            fontSize: 32,
            fontWeight: 600,
            color: p.ink,
            transform: `scale(${chip})`,
            transformOrigin: "0% 50%",
            whiteSpace: "nowrap",
          }}
        >
          <BellBadge size={56} bg={p.white} fg={p.ink} ring={ring} />
          {props.reminder}
        </div>

        <Buddy
          size={BUDDY}
          body={p.white}
          eye={p.blueMascot}
          blink={blinkScale(frame, [FWD_T.blink])}
          look={look}
          squash={squash}
          style={{ position: "absolute", left: BUDDY_X - BUDDY / 2, top: FEET - BUDDY * BUDDY_RATIO }}
        />

        {/* The flying bill tab */}
        {!landed ? (
          <div
            style={{
              position: "absolute",
              left: cx - TAB.w / 2,
              top: cy - TAB.h / 2,
              width: TAB.w,
              height: TAB.h,
              borderRadius: "18px 18px 0 0",
              background: "#fff6d6",
              borderTop: `6px solid ${p.red}`,
              boxSizing: "border-box",
              display: "flex",
              alignItems: "center",
              padding: "0 20px",
              fontFamily: fonts.ui,
              fontSize: 28,
              fontWeight: 600,
              color: p.ink,
              whiteSpace: "nowrap",
              overflow: "hidden",
              transform: `scale(${sc}) rotate(${frame < FWD_T.toss ? -6 * a : -6 + 20 * b}deg)`,
              opacity: frame < FWD_T.fly ? Math.min(1, pill * 1.5) : 1,
              boxShadow: "0 16px 40px rgba(0, 10, 60, 0.3)",
              zIndex: 10,
            }}
          >
            {tabLabel}
          </div>
        ) : null}
      </Stage>
    </SceneBg>
  );
};
