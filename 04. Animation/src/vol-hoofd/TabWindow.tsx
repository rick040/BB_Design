import React from "react";
import { usePalette } from "../lib/palette";
import { fonts } from "../theme";

// A generic browser window whose tab strip stands for "what's in your head".
// Each tab has a weight 0..1: 0 = closed/absent, 1 = fully open. When the
// natural widths don't fit, every tab is squeezed (labels get cut off).

export type TabSpec = {
  label: string;
  weight: number;
  accent?: boolean;
  active?: boolean;
  /** Lift the tab out of the strip (px down) and tilt it. */
  drop?: number;
  hidden?: boolean;
};

export const WIN = { x: 40, y: 40, w: 1000, h: 640, barH: 100, tabH: 74, natural: 205 };

/** x position and width of every tab, in window coordinates. */
export const layoutTabs = (tabs: TabSpec[], stripW: number, natural = WIN.natural) => {
  const total = tabs.reduce((a, t) => a + natural * t.weight, 0);
  const scale = total > stripW ? stripW / total : 1;
  let x = 0;
  return tabs.map((t) => {
    const w = natural * t.weight * scale;
    const r = { x, w };
    x += w;
    return r;
  });
};

export const Tab: React.FC<{ spec: TabSpec; w: number; h: number }> = ({ spec, w, h }) => {
  const p = usePalette();
  const narrow = w < 110;
  return (
    <div
      style={{
        width: w,
        height: h,
        boxSizing: "border-box",
        padding: "0 4px",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          height: "100%",
          borderRadius: "18px 18px 0 0",
          background: spec.active ? p.white : spec.accent ? "#fff6d6" : "#dde3ea",
          borderTop: spec.accent ? `6px solid ${p.red}` : "6px solid transparent",
          boxSizing: "border-box",
          display: "flex",
          alignItems: "center",
          gap: 8,
          padding: narrow ? "0 8px" : "0 14px 0 18px",
          fontFamily: fonts.ui,
          fontSize: 29,
          fontWeight: spec.accent ? 600 : 500,
          color: p.ink,
          whiteSpace: "nowrap",
          overflow: "hidden",
        }}
      >
        <span style={{ flex: 1, minWidth: 0, overflow: "hidden", textOverflow: narrow ? "clip" : "ellipsis" }}>
          {spec.label}
        </span>
        {w > 70 ? (
          <span style={{ flex: "0 0 auto", fontSize: 26, color: p.greyText, fontWeight: 400 }}>×</span>
        ) : null}
      </div>
    </div>
  );
};

export const TabWindow: React.FC<{
  tabs: TabSpec[];
  style?: React.CSSProperties;
  /** Content area under the strip. */
  children?: React.ReactNode;
  height?: number;
}> = ({ tabs, style, children, height = WIN.h }) => {
  const p = usePalette();
  const stripX = 120;
  const stripW = WIN.w - stripX - 24;
  const pos = layoutTabs(tabs, stripW);
  return (
    <div
      style={{
        position: "absolute",
        left: WIN.x,
        top: WIN.y,
        width: WIN.w,
        height,
        borderRadius: 34,
        background: p.white,
        boxShadow: "0 30px 80px rgba(0, 20, 120, 0.18)",
        ...style,
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 0,
          height: WIN.barH,
          borderRadius: "34px 34px 0 0",
          background: p.grey,
        }}
      />
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: 30 + i * 28,
            top: 40,
            width: 18,
            height: 18,
            borderRadius: "50%",
            background: "#c9d1db",
          }}
        />
      ))}
      {tabs.map((t, i) =>
        t.hidden || pos[i].w < 1 ? null : (
          <div
            key={i}
            style={{
              position: "absolute",
              left: stripX + pos[i].x,
              top: WIN.barH - WIN.tabH,
              transform: t.drop ? `translateY(${t.drop}px) rotate(${Math.min(14, t.drop / 20)}deg)` : undefined,
              zIndex: t.drop ? 5 : t.active ? 2 : 1,
            }}
          >
            <Tab spec={t} w={pos[i].w} h={WIN.tabH} />
          </div>
        ),
      )}
      <div style={{ position: "absolute", left: 0, right: 0, top: WIN.barH, bottom: 0 }}>{children}</div>
    </div>
  );
};

/** Grey placeholder lines for the page content. */
export const Skeleton: React.FC<{ rows: number[]; top?: number }> = ({ rows, top = 50 }) => {
  const p = usePalette();
  return (
    <>
      {rows.map((w, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: 60,
            top: top + i * 52,
            width: w,
            height: 24,
            borderRadius: 12,
            background: p.grey,
          }}
        />
      ))}
    </>
  );
};
