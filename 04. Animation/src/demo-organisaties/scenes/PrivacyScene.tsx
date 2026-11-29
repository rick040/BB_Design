import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Checkmark } from "../../components/Checkmark";
import { SceneBg, Stage } from "../../components/Stage";
import { clamp, pop, springs } from "../../lib/anim";
import { type Palette, usePalette } from "../../lib/palette";
import { fonts } from "../../theme";
import type { DemoProps } from "../schema";

// Chapter 3 (light): three rows build up one by one, each with a small
// animated icon: a bank with a plug that stays apart, a mailbox that locks,
// a mail that drops into a bin. A check pops on each row.
export const PRIVACY_T = {
  rows: [10, 85, 160], // each row slides in
  icon: 14, // icon animation starts this many frames after its row
  iconLen: 34,
  check: 30, // check pops after its row
};

const ROW = { x: 30, w: 1020, h: 250, ys: [30, 320, 610] };
const ICON = 200;

const BankIcon: React.FC<{ p: Palette; u: number }> = ({ p, u }) => {
  // The plug pulls back from the bank: there is no connection.
  const plugX = interpolate(u, [0, 0.5, 1], [128, 120, 150], clamp);
  return (
    <svg width={ICON} height={ICON} viewBox="0 0 200 200">
      <polygon points="20,74 76,40 132,74" fill={p.blue} />
      {[34, 60, 86, 112].map((x) => (
        <rect key={x} x={x - 7} y={84} width={14} height={60} rx={4} fill={p.blue} />
      ))}
      <rect x={20} y={148} width={112} height={14} rx={5} fill={p.blue} />
      {/* socket on the bank */}
      <rect x={124} y={104} width={10} height={26} rx={3} fill={p.blueSoft} />
      {/* plug and cable */}
      <path d={`M ${plugX + 26} 117 C ${plugX + 48} 117, 170 150, 196 150`} fill="none" stroke={p.blueMid} strokeWidth={7} strokeLinecap="round" />
      <rect x={plugX} y={104} width={28} height={26} rx={6} fill={p.blueMid} />
      <rect x={plugX - 10} y={109} width={12} height={5} rx={2} fill={p.blueMid} />
      <rect x={plugX - 10} y={120} width={12} height={5} rx={2} fill={p.blueMid} />
    </svg>
  );
};

const MailboxIcon: React.FC<{ p: Palette; u: number }> = ({ p, u }) => {
  // A padlock drops onto the inbox tray and its shackle closes.
  const drop = interpolate(u, [0, 0.55], [-46, 0], { ...clamp, easing: Easing.out(Easing.back(1.6)) });
  const shut = interpolate(u, [0.6, 0.85], [12, 0], clamp);
  const lockIn = interpolate(u, [0, 0.15], [0, 1], clamp);
  return (
    <svg width={ICON} height={ICON} viewBox="0 0 200 200" style={{ overflow: "visible" }}>
      {/* inbox tray */}
      <path d="M22 96 L50 52 H150 L178 96 V156 a10 10 0 0 1 -10 10 H32 a10 10 0 0 1 -10 -10 Z" fill={p.blue} />
      <path d="M22 96 H70 a30 22 0 0 0 60 0 H178 V156 a10 10 0 0 1 -10 10 H32 a10 10 0 0 1 -10 -10 Z" fill={p.blueMid} />
      <rect x={64} y={64} width={72} height={8} rx={4} fill={p.blueSoft} />
      <rect x={70} y={78} width={60} height={8} rx={4} fill={p.blueSoft} />
      {/* padlock (palette "red" is the alert colour: yellow in this campaign) */}
      <g transform={`translate(0 ${drop})`} opacity={lockIn}>
        <path d={`M86 ${118 - shut} v-16 a14 14 0 0 1 28 0 v16`} fill="none" stroke={p.red} strokeWidth={8} strokeLinecap="round" />
        <rect x={78} y={114} width={44} height={36} rx={8} fill={p.red} />
        <circle cx={100} cy={130} r={5} fill={p.blue} />
      </g>
    </svg>
  );
};

const BinIcon: React.FC<{ p: Palette; u: number }> = ({ p, u }) => {
  // The mail slides down into the bin; the lid tips open and shut.
  const fall = interpolate(u, [0.1, 0.65], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  const lid = interpolate(u, [0, 0.12, 0.7, 0.85], [0, -24, -24, 0], clamp);
  const ex = interpolate(fall, [0, 1], [56, 100]);
  const ey = interpolate(fall, [0, 1], [26, 132]);
  const rot = interpolate(fall, [0, 1], [-14, 0]);
  return (
    <svg width={ICON} height={ICON} viewBox="0 0 200 200">
      <defs>
        <clipPath id="c3-bin-clip">
          <rect x={0} y={-60} width={200} height={170} />
        </clipPath>
      </defs>
      {/* envelope (above the bin opening only) */}
      <g clipPath="url(#c3-bin-clip)">
        <g transform={`translate(${ex} ${ey}) rotate(${rot})`}>
          <rect x={-40} y={-26} width={80} height={52} rx={6} fill={p.white} stroke={p.blue} strokeWidth={5} />
          <path d="M-36 -22 L0 6 L36 -22" fill="none" stroke={p.blue} strokeWidth={5} strokeLinejoin="round" />
        </g>
      </g>
      {/* bin */}
      <path d="M58 112 H142 L134 180 a8 8 0 0 1 -8 7 H74 a8 8 0 0 1 -8 -7 Z" fill={p.blue} />
      {[84, 100, 116].map((x) => (
        <rect key={x} x={x - 3} y={126} width={6} height={48} rx={3} fill={p.blueMid} />
      ))}
      <g transform={`rotate(${lid} 52 104)`}>
        <rect x={50} y={98} width={100} height={12} rx={6} fill={p.blue} />
        <rect x={88} y={90} width={24} height={10} rx={4} fill={p.blue} />
      </g>
    </svg>
  );
};

export const PrivacyScene: React.FC<{ privacy: DemoProps["privacy"] }> = ({ privacy }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = usePalette();
  const T = PRIVACY_T;
  const icons = [BankIcon, MailboxIcon, BinIcon];

  return (
    <SceneBg color={p.light}>
      <Stage>
        {privacy.rows.map((row, i) => {
          const at = T.rows[i];
          const inn = pop(frame, fps, at, springs.smooth);
          const u = interpolate(frame, [at + T.icon, at + T.icon + T.iconLen], [0, 1], clamp);
          const chk = pop(frame, fps, at + T.check, springs.bouncy);
          const draw = interpolate(frame, [at + T.check + 2, at + T.check + 12], [0, 1], clamp);
          const Icon = icons[i];
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: ROW.x,
                top: ROW.ys[i],
                width: ROW.w,
                height: ROW.h,
                borderRadius: 40,
                background: p.white,
                boxShadow: "0 18px 50px rgba(1, 40, 160, 0.10)",
                border: `3px solid #e3e9ff`,
                boxSizing: "border-box",
                opacity: Math.min(1, inn * 1.3),
                transform: `translateX(${(1 - inn) * 120}px)`,
                display: "flex",
                alignItems: "center",
                gap: 34,
                padding: "0 40px 0 24px",
                fontFamily: fonts.display,
              }}
            >
              <div
                style={{
                  width: ICON + 10,
                  height: ICON + 10,
                  borderRadius: 34,
                  background: "#eef2ff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <Icon p={p} u={u} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 50, fontWeight: 600, letterSpacing: "-0.03em", color: p.blue, lineHeight: 1.05 }}>
                  {row.title}
                </div>
                <div
                  style={{
                    marginTop: 14,
                    fontFamily: fonts.ui,
                    fontSize: 32,
                    fontWeight: 500,
                    color: "#3a4266",
                    lineHeight: 1.25,
                    whiteSpace: "pre-line",
                  }}
                >
                  {row.line}
                </div>
              </div>
              <div
                style={{
                  width: 84,
                  height: 84,
                  borderRadius: 42,
                  background: p.blue,
                  flexShrink: 0,
                  transform: `scale(${chk})`,
                  position: "relative",
                }}
              >
                <Checkmark size={46} color={p.white} progress={draw} strokeWidth={15} style={{ position: "absolute", left: 19, top: 20 }} />
              </div>
            </div>
          );
        })}
      </Stage>
    </SceneBg>
  );
};
