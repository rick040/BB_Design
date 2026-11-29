import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Checkmark } from "../../components/Checkmark";
import { SceneBg, Stage } from "../../components/Stage";
import { clamp, pop, springs } from "../../lib/anim";
import { type Palette, usePalette } from "../../lib/palette";
import { fonts, headlineTracking } from "../../theme";
import type { DemoProps } from "../schema";

// Chapter 5 (light): the pilot. The sentence from the brief on top, three
// tiles underneath: 10 residents (ten small figures), 2 months (eight weeks
// that fill up), and evaluating together (two speech balloons + a check).
export const PILOT_T = {
  line: 6,
  tiles: [20, 45, 70],
  fill: 8, // icon animation starts this many frames after its tile
  fillLen: 30,
};

const TILE = { y: 250, w: 316, h: 440, xs: [24, 382, 740] };

const People: React.FC<{ p: Palette; u: number }> = ({ p, u }) => (
  <svg width={240} height={120} viewBox="0 0 240 120">
    {Array.from({ length: 10 }).map((_, i) => {
      const col = i % 5;
      const row = Math.floor(i / 5);
      const x = 24 + col * 48;
      const y = 8 + row * 58;
      const on = interpolate(u, [i / 12, i / 12 + 0.2], [0, 1], clamp);
      return (
        <g key={i} opacity={0.25 + 0.75 * on} transform={`translate(${x} ${y})`}>
          <circle cx={0} cy={10} r={9} fill={p.blue} />
          <rect x={-13} y={22} width={26} height={26} rx={11} fill={p.blue} />
        </g>
      );
    })}
  </svg>
);

const Weeks: React.FC<{ p: Palette; u: number }> = ({ p, u }) => (
  <svg width={240} height={120} viewBox="0 0 240 120">
    {[0, 1].map((m) => (
      <g key={m} transform={`translate(${12 + m * 112} 10)`}>
        <rect x={0} y={0} width={104} height={100} rx={14} fill="#eef2ff" />
        <rect x={0} y={0} width={104} height={24} rx={12} fill={p.blue} />
        <rect x={0} y={12} width={104} height={12} fill={p.blue} />
        {[0, 1, 2, 3].map((w) => {
          const k = m * 4 + w;
          const on = interpolate(u, [k / 9, k / 9 + 0.14], [0, 1], clamp);
          return <rect key={w} x={12} y={32 + w * 16} width={80 * on} height={10} rx={5} fill={p.blueMid} />;
        })}
      </g>
    ))}
  </svg>
);

const Talk: React.FC<{ p: Palette; u: number }> = ({ p, u }) => {
  const a = interpolate(u, [0, 0.35], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.6)) });
  const b = interpolate(u, [0.3, 0.65], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.6)) });
  return (
    <svg width={240} height={120} viewBox="0 0 240 120" style={{ overflow: "visible" }}>
      <g transform={`translate(70 54) scale(${a}) translate(-70 -54)`}>
        <path d="M20 14 h100 a14 14 0 0 1 14 14 v40 a14 14 0 0 1 -14 14 H56 l-22 18 v-18 h-14 a14 14 0 0 1 -14 -14 v-40 a14 14 0 0 1 14 -14 Z" fill={p.blue} />
        {[38, 70, 102].map((x) => (
          <circle key={x} cx={x} cy={48} r={7} fill={p.white} />
        ))}
      </g>
      <g transform={`translate(172 70) scale(${b}) translate(-172 -70)`}>
        <path d="M120 34 h92 a14 14 0 0 1 14 14 v36 a14 14 0 0 1 -14 14 h-10 v16 l-20 -16 H120 a14 14 0 0 1 -14 -14 v-36 a14 14 0 0 1 14 -14 Z" fill={p.blueSoft} />
        {[144, 166, 188].map((x) => (
          <circle key={x} cx={x} cy={66} r={6} fill={p.blue} />
        ))}
      </g>
    </svg>
  );
};

export const PilotScene: React.FC<{ pilot: DemoProps["pilot"] }> = ({ pilot }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = usePalette();
  const T = PILOT_T;
  const lineIn = interpolate(frame, [T.line, T.line + 14], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const icons = [People, Weeks, Talk];

  return (
    <SceneBg color={p.light}>
      <Stage>
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 40,
            textAlign: "center",
            fontFamily: fonts.display,
            fontWeight: 500,
            fontSize: 66,
            lineHeight: 1.08,
            letterSpacing: headlineTracking,
            color: p.blue,
            whiteSpace: "pre-line",
            opacity: lineIn,
            transform: `translateY(${(1 - lineIn) * 24}px)`,
          }}
        >
          {pilot.line}
        </div>
        {pilot.tiles.map((tile, i) => {
          const at = T.tiles[i];
          const inn = pop(frame, fps, at, springs.pop);
          const u = interpolate(frame, [at + T.fill, at + T.fill + T.fillLen], [0, 1], clamp);
          const Icon = icons[i];
          return (
            <React.Fragment key={i}>
              {i > 0 ? (
                <svg
                  width={40}
                  height={60}
                  viewBox="0 0 40 60"
                  style={{ position: "absolute", left: TILE.xs[i] - 40, top: TILE.y + TILE.h / 2 - 30, opacity: inn }}
                >
                  <path d="M12 12 L28 30 L12 48" fill="none" stroke={p.blueSoft} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              ) : null}
              <div
                style={{
                  position: "absolute",
                  left: TILE.xs[i],
                  top: TILE.y,
                  width: TILE.w,
                  height: TILE.h,
                  borderRadius: 40,
                  background: p.white,
                  border: "3px solid #e3e9ff",
                  boxSizing: "border-box",
                  boxShadow: "0 18px 50px rgba(1, 40, 160, 0.10)",
                  transform: `translateY(${(1 - inn) * 60}px) scale(${0.92 + 0.08 * inn})`,
                  opacity: Math.min(1, inn * 1.4),
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  paddingTop: 36,
                  fontFamily: fonts.display,
                }}
              >
                <Icon p={p} u={u} />
                <div
                  style={{
                    height: 150,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 150,
                    fontWeight: 600,
                    letterSpacing: "-0.05em",
                    color: p.blue,
                    lineHeight: 1,
                    marginTop: 10,
                  }}
                >
                  {tile.value ? (
                    tile.value
                  ) : (
                    <div style={{ width: 120, height: 120, borderRadius: 60, background: p.blue, position: "relative" }}>
                      <Checkmark
                        size={66}
                        color={p.white}
                        progress={interpolate(u, [0.6, 0.95], [0, 1], clamp)}
                        strokeWidth={15}
                        style={{ position: "absolute", left: 27, top: 28 }}
                      />
                    </div>
                  )}
                </div>
                <div
                  style={{
                    marginTop: 8,
                    fontSize: 44,
                    fontWeight: 500,
                    letterSpacing: "-0.03em",
                    color: p.ink,
                    textAlign: "center",
                    lineHeight: 1.05,
                    whiteSpace: "pre-line",
                  }}
                >
                  {tile.label}
                </div>
              </div>
            </React.Fragment>
          );
        })}
      </Stage>
    </SceneBg>
  );
};
