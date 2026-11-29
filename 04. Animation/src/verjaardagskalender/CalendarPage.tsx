import React from "react";
import { usePalette } from "../lib/palette";
import { fonts } from "../theme";

// A classic birthday calendar page (no brand): month on top, the days 1–31 in
// two columns with a line per day, names written next to some days.
// Bills that Buddy writes appear in marker, revealed by `billProgress`.

export type Entry = { day: number; name: string; cake: boolean };

export const PAGE_HEAD = 118;
export const rowGeom = (w: number, h: number) => {
  const rowH = (h - PAGE_HEAD - 22) / 16;
  return {
    rowH,
    pos: (day: number) => {
      const col = day <= 16 ? 0 : 1;
      const row = col === 0 ? day - 1 : day - 17;
      return { x: 26 + col * (w / 2), y: PAGE_HEAD + row * rowH, w: w / 2 - 40 };
    },
  };
};

export const Cake: React.FC<{ size?: number; flame?: number }> = ({ size = 30, flame = 1 }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" style={{ display: "inline-block", verticalAlign: "-4px" }}>
    <rect x={5} y={16} width={22} height={11} rx={3} fill="#f7b6c8" />
    <rect x={5} y={16} width={22} height={4} rx={2} fill="#fff4f8" />
    <rect x={14.5} y={8} width={3} height={8} rx={1.2} fill="#7da2ff" />
    <ellipse cx={16} cy={6} rx={2.4 * flame} ry={3.4 * flame} fill="#ffce31" />
  </svg>
);

export const CalendarPage: React.FC<{
  w: number;
  h: number;
  month: string;
  entries: Entry[];
  bills?: { day: number; name: string }[];
  billProgress?: number[];
  /** Yellow marker ring around one day (0..1 draw progress). */
  ringDay?: number;
  ring?: number;
  flame?: number;
}> = ({ w, h, month, entries, bills = [], billProgress = [], ringDay, ring = 0, flame = 1 }) => {
  const p = usePalette();
  const g = rowGeom(w, h);
  const pen = "#24306e";

  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: fonts.display }}>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 34,
          textAlign: "center",
          fontSize: 60,
          fontWeight: 500,
          letterSpacing: "-0.04em",
          color: p.blue,
        }}
      >
        {month}
      </div>
      {Array.from({ length: 31 }).map((_, i) => {
        const day = i + 1;
        const r = g.pos(day);
        return (
          <React.Fragment key={day}>
            <div
              style={{
                position: "absolute",
                left: r.x,
                top: r.y,
                width: 40,
                height: g.rowH,
                lineHeight: `${g.rowH}px`,
                fontSize: 24,
                fontWeight: 600,
                color: p.blueMid,
                textAlign: "right",
              }}
            >
              {day}
            </div>
            <div
              style={{
                position: "absolute",
                left: r.x + 50,
                top: r.y + g.rowH - 6,
                width: r.w - 50,
                height: 2,
                background: "#e3e8f4",
              }}
            />
          </React.Fragment>
        );
      })}
      {entries.map((e) => {
        const r = g.pos(e.day);
        return (
          <div
            key={`${e.day}-${e.name}`}
            style={{
              position: "absolute",
              left: r.x + 56,
              top: r.y,
              height: g.rowH,
              lineHeight: `${g.rowH}px`,
              fontSize: 31,
              fontStyle: "italic",
              color: pen,
              whiteSpace: "nowrap",
              display: "flex",
              alignItems: "center",
              gap: 6,
            }}
          >
            {e.name} {e.cake ? <Cake size={40} flame={flame} /> : null}
          </div>
        );
      })}
      {bills.map((b, i) => {
        const r = g.pos(b.day);
        const pr = billProgress[i] ?? 0;
        return (
          <div
            key={`bill-${b.day}`}
            style={{
              position: "absolute",
              left: r.x + 54,
              top: r.y - 2,
              height: g.rowH,
              lineHeight: `${g.rowH}px`,
              fontSize: 35,
              fontWeight: 700,
              letterSpacing: "-0.02em",
              color: p.blueMid,
              whiteSpace: "nowrap",
              clipPath: `inset(0 ${(1 - pr) * 100}% 0 0)`,
              transform: "rotate(-2deg)",
            }}
          >
            {b.name}
          </div>
        );
      })}
      {ringDay ? (
        <svg
          width={w}
          height={h}
          style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}
        >
          {(() => {
            const r = g.pos(ringDay);
            const cx = r.x + 24;
            const cy = r.y + g.rowH / 2;
            const len = 2 * Math.PI * 30;
            return (
              <ellipse
                cx={cx}
                cy={cy}
                rx={34}
                ry={26}
                fill="none"
                stroke={p.red}
                strokeWidth={6}
                strokeLinecap="round"
                strokeDasharray={`${len * ring} ${len}`}
                transform={`rotate(-20 ${cx} ${cy})`}
              />
            );
          })()}
        </svg>
      ) : null}
    </div>
  );
};

/** Paper page with ring binding at the top. Children draw the content. */
export const PaperPage: React.FC<{
  w: number;
  h: number;
  back?: boolean;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ w, h, back = false, children, style }) => (
  <div
    style={{
      position: "absolute",
      width: w,
      height: h,
      background: back ? "#eef1f8" : "#ffffff",
      borderRadius: "6px 6px 14px 14px",
      boxShadow: "0 24px 50px rgba(1,30,140,0.16)",
      overflow: "hidden",
      ...style,
    }}
  >
    {children}
  </div>
);

/** The ring binding drawn over the top edge of the page. */
export const Rings: React.FC<{ w: number; color?: string }> = ({ w, color = "#3b4466" }) => (
  <>
    {Array.from({ length: 11 }).map((_, i) => (
      <div
        key={i}
        style={{
          position: "absolute",
          left: 28 + (i * (w - 56)) / 10 - 6,
          top: -18,
          width: 12,
          height: 34,
          borderRadius: 6,
          border: `4px solid ${color}`,
          boxSizing: "border-box",
          background: "transparent",
        }}
      />
    ))}
  </>
);
