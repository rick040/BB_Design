import React from "react";
import { Buddy, BUDDY_RATIO } from "../components/Buddy";
import { usePalette } from "../lib/palette";
import { fonts } from "../theme";
import { type DraaiknopProps, KNOB } from "./schema";

// The big knob with its scale, and a three-week agenda underneath where the
// seintje (bell) sits `bellDays` days before the due date. Shared by scene 1
// (light) and scene 2 (blue) so everything stays in exactly the same place.

export const choiceAngle = (i: number, n: number) => -110 + (220 * i) / Math.max(1, n - 1);

const G = { x: 104, y: 548, cellW: 116, cellH: 70, gap: 8, headH: 34, labelH: 42 };
const cellPos = (idx: number) => {
  const row = Math.floor(idx / 7);
  const col = idx % 7;
  return {
    x: G.x + col * (G.cellW + G.gap),
    y: G.y + G.labelH + G.headH + row * (G.cellH + G.gap),
  };
};

export const DialStage: React.FC<{
  dial: DraaiknopProps["dial"];
  agenda: DraaiknopProps["agenda"];
  /** Knob angle in degrees (0 = up). */
  angle: number;
  /** Index of the highlighted choice (or -1). */
  active: number;
  /** 0..1 strength of the highlight. */
  activeIn: number;
  /** Days before the due date where the bell sits (may be fractional while moving). */
  bellDays: number;
  /** Bell pulse 0..1. */
  bellPulse?: number;
  onBlue: boolean;
  /** Buddy hanging on the grip (null = no Buddy). */
  buddy?: { size: number; drop: number; squash: number; swing: number; blink: number } | null;
}> = ({ dial, agenda, angle, active, activeIn, bellDays, bellPulse = 0, onBlue, buddy }) => {
  const p = usePalette();
  const n = dial.choices.length;
  const ink = onBlue ? p.white : p.blue;
  const rad = (angle * Math.PI) / 180;

  // Agenda days
  const days: { day: number; inMonth: boolean }[] = [];
  for (let i = 0; i < 21; i++) {
    const d = agenda.firstDay + i;
    days.push(d > agenda.prevMonthDays ? { day: d - agenda.prevMonthDays, inMonth: true } : { day: d, inMonth: agenda.firstDay === 1 });
  }
  const dueIdx = days.findIndex((d) => d.inMonth && d.day === agenda.dueDay);
  const bellF = Math.max(0, dueIdx - bellDays);
  const b0 = cellPos(Math.floor(bellF));
  const b1 = cellPos(Math.min(20, Math.ceil(bellF)));
  const fr = bellF - Math.floor(bellF);
  const bell = { x: b0.x + (b1.x - b0.x) * fr, y: b0.y + (b1.y - b0.y) * fr };
  const due = cellPos(dueIdx);

  // Grip end where Buddy hangs
  const gx = KNOB.x + (KNOB.r - 6) * Math.sin(rad);
  const gy = KNOB.y - (KNOB.r - 6) * Math.cos(rad);

  return (
    <>
      {/* Scale: ticks and labels */}
      <svg width={1080} height={900} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        {Array.from({ length: 23 }).map((_, i) => {
          const a = ((-110 + i * 10) * Math.PI) / 180;
          const r1 = KNOB.r + 18;
          const r2 = KNOB.r + (i % 5 === 0 ? 40 : 30);
          return (
            <line
              key={i}
              x1={KNOB.x + r1 * Math.sin(a)}
              y1={KNOB.y - r1 * Math.cos(a)}
              x2={KNOB.x + r2 * Math.sin(a)}
              y2={KNOB.y - r2 * Math.cos(a)}
              stroke={ink}
              strokeOpacity={0.35}
              strokeWidth={4}
              strokeLinecap="round"
            />
          );
        })}
      </svg>
      {dial.choices.map((c, i) => {
        const a = (choiceAngle(i, n) * Math.PI) / 180;
        const r = KNOB.r + 108;
        const on = i === active ? activeIn : 0;
        return (
          <div
            key={c + i}
            style={{
              position: "absolute",
              left: KNOB.x + r * Math.sin(a),
              top: KNOB.y - r * Math.cos(a),
              transform: `translate(-50%, -50%) scale(${1 + 0.12 * on})`,
              padding: "6px 18px",
              borderRadius: 30,
              background: on > 0.01 ? p.red : "transparent",
              opacity: on > 0.01 ? 1 : 0.85,
              fontFamily: fonts.display,
              fontWeight: 500,
              fontSize: 50,
              letterSpacing: "-0.03em",
              color: on > 0.5 ? p.ink : ink,
              whiteSpace: "nowrap",
            }}
          >
            {c}
          </div>
        );
      })}

      {/* Knob */}
      <div
        style={{
          position: "absolute",
          left: KNOB.x - KNOB.r,
          top: KNOB.y - KNOB.r,
          width: KNOB.r * 2,
          height: KNOB.r * 2,
          borderRadius: "50%",
          background: p.white,
          boxShadow: onBlue
            ? "0 24px 60px rgba(0,10,80,0.35), inset 0 -10px 0 rgba(1,59,255,0.08)"
            : "0 24px 60px rgba(1,30,140,0.18), inset 0 -10px 0 rgba(1,59,255,0.06)",
          transform: `rotate(${angle}deg)`,
        }}
      >
        <div
          style={{
            position: "absolute",
            left: KNOB.r - 34,
            top: 20,
            width: 68,
            height: KNOB.r * 2 - 40,
            borderRadius: 34,
            background: onBlue ? p.blueSoft : p.grey,
          }}
        />
        <div
          style={{
            position: "absolute",
            left: KNOB.r - 13,
            top: 38,
            width: 26,
            height: 26,
            borderRadius: "50%",
            background: p.blue,
          }}
        />
      </div>

      {/* Agenda: three weeks */}
      <div
        style={{
          position: "absolute",
          left: G.x - 26,
          top: G.y - 14,
          width: 7 * G.cellW + 6 * G.gap + 52,
          height: G.labelH + G.headH + 3 * G.cellH + 2 * G.gap + 34,
          borderRadius: 32,
          background: p.white,
          boxShadow: onBlue ? "0 26px 60px rgba(0,10,80,0.3)" : "0 20px 50px rgba(1,30,140,0.12)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: G.x,
          top: G.y,
          fontFamily: fonts.ui,
          fontSize: 32,
          fontWeight: 650,
          color: p.ink,
        }}
      >
        {agenda.month}
      </div>
      {agenda.weekdays.map((w, i) => (
        <div
          key={w}
          style={{
            position: "absolute",
            left: G.x + i * (G.cellW + G.gap),
            top: G.y + G.labelH,
            width: G.cellW,
            textAlign: "center",
            fontFamily: fonts.ui,
            fontSize: 22,
            color: p.greyText,
          }}
        >
          {w}
        </div>
      ))}
      {days.map((d, i) => {
        const c = cellPos(i);
        const isDue = i === dueIdx;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: c.x,
              top: c.y,
              width: G.cellW,
              height: G.cellH,
              borderRadius: 14,
              background: isDue ? p.blueMid : "#f3f5fb",
              color: isDue ? p.white : d.inMonth ? p.ink : p.greyText,
              fontFamily: fonts.ui,
              fontSize: 28,
              fontWeight: 600,
              padding: "6px 10px",
              boxSizing: "border-box",
            }}
          >
            {d.day}
          </div>
        );
      })}
      <div
        style={{
          position: "absolute",
          left: due.x,
          top: due.y + G.cellH - 26,
          width: G.cellW,
          textAlign: "center",
          fontFamily: fonts.ui,
          fontSize: 18,
          fontWeight: 600,
          color: p.white,
        }}
      >
        {agenda.dueLabel}
      </div>
      {/* Bell (the seintje) */}
      <div
        style={{
          position: "absolute",
          left: bell.x + G.cellW - 60,
          top: bell.y + 8,
          width: 52,
          height: 52,
          borderRadius: 14,
          background: p.red,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: `scale(${1 + 0.25 * Math.sin(Math.PI * Math.min(1, bellPulse))})`,
          boxShadow: "0 6px 14px rgba(0,0,0,0.15)",
        }}
      >
        <BellGlyph color={p.ink} />
      </div>

      {buddy ? (
        <div
          style={{
            position: "absolute",
            left: gx - buddy.size / 2,
            top: gy - 18 - buddy.drop,
            transformOrigin: "50% 0%",
            transform: `rotate(${buddy.swing}deg)`,
          }}
        >
          <Buddy
            size={buddy.size}
            body={p.white}
            eye={p.blueMascot}
            blink={buddy.blink}
            look={{ x: 0, y: -0.9 }}
            squash={buddy.squash}
            style={{ filter: "drop-shadow(0 10px 18px rgba(0,10,80,0.35))" }}
          />
        </div>
      ) : null}
    </>
  );
};

/** Simple bell glyph (SVG, no emoji). */
export const BellGlyph: React.FC<{ color: string; size?: number }> = ({ color, size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <path
      d="M12 3a6 6 0 0 0-6 6v4l-2 3h16l-2-3V9a6 6 0 0 0-6-6Z"
      fill={color}
    />
    <circle cx={12} cy={19.5} r={2.2} fill={color} />
  </svg>
);

export const BUDDY_H = (size: number) => size * BUDDY_RATIO;
