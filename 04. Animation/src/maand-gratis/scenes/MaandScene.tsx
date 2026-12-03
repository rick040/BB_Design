import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Buddy, BUDDY_RATIO } from "../../components/Buddy";
import { calendarCells, CalendarGrid, cellRect, type GridGeom } from "../../components/CalendarGrid";
import { Checkmark } from "../../components/Checkmark";
import { Notification } from "../../components/Notification";
import { SceneBg, Stage } from "../../components/Stage";
import { Headline } from "../../components/Text";
import { clamp, pop, springs } from "../../lib/anim";
import { usePalette } from "../../lib/palette";
import { fonts } from "../../theme";
import type { MaandGratisProps } from "../schema";

// Timeline (frames, scene-local). The month passes day by day; every bill
// gets its seintje when the day comes.
export const MAAND_T = {
  label: 8,
  billIn: 14, // first forwarded bill drops into its day
  billStagger: 9,
  sweep: 48, // the day highlight starts walking through the month
  sweepEnd: 112,
};

const GEOM: GridGeom = { x: 56, y: 70, cellW: 128, cellH: 100, gap: 12, headerH: 44 };
const WEEKS = 5;
const BUDDY = 104;

export const dayFrame = (day: number) => MAAND_T.sweep + ((day - 1) / 30) * (MAAND_T.sweepEnd - MAAND_T.sweep);

export const MaandScene: React.FC<{ props: MaandGratisProps["maand"] }> = ({ props }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = usePalette();

  const cells = calendarCells(props.gridStart, WEEKS);
  const focusMonth = cells[7].month;
  const inMonth = cells.filter((c) => c.month === focusMonth);
  const cellOf = (day: number) => inMonth.find((c) => c.day === day) ?? inMonth[inMonth.length - 1];

  const label = pop(frame, fps, MAAND_T.label, springs.smooth);

  // Bills arriving.
  const fill: Record<string, number> = {};
  const arrivals = props.bills.map((b, i) => {
    const start = MAAND_T.billIn + i * MAAND_T.billStagger;
    const t = interpolate(frame, [start, start + 14], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
    const c = cellOf(b.day);
    fill[c.iso] = interpolate(frame, [start + 12, start + 18], [0, 1], clamp);
    return { b, c, t, start };
  });

  // Day highlight.
  const dayFloat = interpolate(frame, [MAAND_T.sweep, MAAND_T.sweepEnd], [1, 31], clamp);
  const day = Math.floor(dayFloat + 1e-6);
  const ringOn = interpolate(frame, [MAAND_T.sweep - 4, MAAND_T.sweep, MAAND_T.sweepEnd, MAAND_T.sweepEnd + 6], [0, 1, 1, 0], clamp);
  const ringCell = cellOf(Math.min(day, inMonth.length));
  const ringRect = cellRect(GEOM, ringCell.row, ringCell.col);

  // Which bill has the latest seintje?
  const fired = props.bills
    .map((b, i) => ({ b, i, at: dayFrame(b.day) }))
    .filter((x) => frame >= x.at);
  const last = fired[fired.length - 1];
  const notifPop = last ? pop(frame, fps, last.at, springs.pop) : 0;

  // Buddy hops at every seintje.
  const hop = fired.reduce((acc, x) => {
    const t = frame - x.at;
    return t >= 0 && t < 14 ? Math.sin((t / 14) * Math.PI) : acc;
  }, 0);

  const gridBottom = GEOM.y + GEOM.headerH + WEEKS * GEOM.cellH + (WEEKS - 1) * GEOM.gap;
  const notifTop = gridBottom + 34;
  const notifW = 780;

  return (
    <SceneBg color={p.blue}>
      <Headline text={props.headline} color={p.white} delay={4} stagger={3} />
      <Stage offsetY={30}>
        <div
          style={{
            position: "absolute",
            left: GEOM.x,
            top: 0,
            fontFamily: fonts.display,
            fontWeight: 500,
            fontSize: 40,
            color: p.blueSoft,
            opacity: label,
            transform: `translateY(${(1 - label) * 16}px)`,
          }}
        >
          {props.label}
        </div>
        <CalendarGrid geom={GEOM} cells={cells} weekdays={props.weekdays} focusMonth={focusMonth} dark fill={fill} />
        {/* Amount + check inside the filled cells */}
        {arrivals.map(({ b, c, start }) => {
          const r = cellRect(GEOM, c.row, c.col);
          const a = interpolate(frame, [start + 14, start + 20], [0, 1], clamp);
          const done = interpolate(frame, [dayFrame(b.day), dayFrame(b.day) + 8], [0, 1], clamp);
          return (
            <React.Fragment key={`a-${c.iso}`}>
              <div
                style={{
                  position: "absolute",
                  left: r.x,
                  top: r.y + r.h - 40,
                  width: r.w,
                  textAlign: "center",
                  fontFamily: fonts.ui,
                  fontWeight: 700,
                  fontSize: 25,
                  color: p.blue,
                  opacity: a,
                }}
              >
                {b.amount}
              </div>
              <div style={{ position: "absolute", left: r.x + r.w - 46, top: r.y + 10, width: 34, height: 34, borderRadius: 17, background: p.red, opacity: done, transform: `scale(${0.5 + 0.5 * done})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Checkmark size={22} color={p.blue} progress={done} strokeWidth={16} />
              </div>
            </React.Fragment>
          );
        })}
        {/* Day highlight ring */}
        <div
          style={{
            position: "absolute",
            left: ringRect.x - 6,
            top: ringRect.y - 6,
            width: ringRect.w + 12,
            height: ringRect.h + 12,
            borderRadius: 30,
            border: `6px solid ${p.red}`,
            boxSizing: "border-box",
            opacity: ringOn,
          }}
        />
        {/* Forwarded bills dropping in */}
        {arrivals.map(({ b, c, t }) => {
          if (t <= 0 || t >= 1) return null;
          const r = cellRect(GEOM, c.row, c.col);
          return (
            <div
              key={`f-${c.iso}`}
              style={{
                position: "absolute",
                left: r.x - 20,
                top: r.y - 20 - (1 - t) * 520,
                width: r.w + 40,
                height: r.h + 40,
                borderRadius: 24,
                background: p.white,
                boxShadow: "0 18px 40px rgba(0, 10, 80, 0.35)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: fonts.ui,
                fontWeight: 700,
                fontSize: 28,
                color: p.blue,
                transform: `scale(${1 - 0.2 * t}) rotate(${(1 - t) * -8}deg)`,
              }}
            >
              {b.amount}
            </div>
          );
        })}
        {/* Seintje */}
        {last ? (
          <div
            style={{
              position: "absolute",
              left: GEOM.x,
              top: notifTop,
              opacity: Math.min(1, notifPop * 1.5),
              transform: `translateY(${(1 - notifPop) * -30}px) scale(${0.92 + 0.08 * notifPop})`,
              transformOrigin: "50% 0%",
            }}
          >
            <Notification text={`${last.b.sender} · ${last.b.amount}`} time={props.notificationTime} icon="new" width={notifW} />
          </div>
        ) : null}
        <Buddy
          size={BUDDY}
          body={p.white}
          eye={p.blueMascot}
          squash={1 + 0.1 * hop}
          look={{ x: -0.7, y: 0.4 - 0.5 * hop }}
          style={{
            position: "absolute",
            left: GEOM.x + notifW + 40,
            top: notifTop + 150 - BUDDY * BUDDY_RATIO - hop * 50,
          }}
        />
      </Stage>
    </SceneBg>
  );
};
