import React from "react";

// A flat walking figure: head, body, arms and legs as plain shapes, no face.
// Drawn in its own 100 × 180 box, feet at the bottom centre.
export const WALKER_W = 100;
export const WALKER_H = 180;

export const Walker: React.FC<{
  /** Walk cycle in radians; legs and arms swing with sin(phase). */
  phase: number;
  /** 0 = standing still, 1 = full stride. */
  stride: number;
  /** Lean in degrees (positive = forward, to the right). */
  lean?: number;
  color: string;
  /** Optional outline (used on the blue background). */
  outline?: string;
  style?: React.CSSProperties;
}> = ({ phase, stride, lean = 0, color, outline, style }) => {
  const swing = Math.sin(phase) * 22 * stride;
  const lift = Math.max(0, Math.cos(phase)) * 6 * stride;
  const hip = { x: 50, y: 122 };
  const leg = (a: number) => {
    const r = (a * Math.PI) / 180;
    return { x: hip.x + Math.sin(r) * 54, y: hip.y + Math.cos(r) * 54 };
  };
  const l1 = leg(swing);
  const l2 = leg(-swing);
  const shoulder = { x: 50, y: 74 };
  const arm = (a: number) => {
    const r = (a * Math.PI) / 180;
    return { x: shoulder.x + Math.sin(r) * 44, y: shoulder.y + Math.cos(r) * 44 };
  };
  const a1 = arm(-swing * 0.8);
  const a2 = arm(swing * 0.8);
  const sw = outline ? 5 : 0;
  const parts = (stroke: string | undefined, extra: number) => (
    <g stroke={stroke} strokeLinejoin="round" strokeLinecap="round">
      <line x1={hip.x - 6} y1={hip.y} x2={l2.x - 6} y2={l2.y} strokeWidth={18 + extra} stroke={stroke ?? color} />
      <line x1={shoulder.x} y1={shoulder.y} x2={a2.x} y2={a2.y} strokeWidth={14 + extra} stroke={stroke ?? color} />
      <rect x={24 - extra / 2} y={58 - extra / 2} width={52 + extra} height={74 + extra} rx={24} fill={stroke ?? color} strokeWidth={0} />
      <circle cx={50} cy={30} r={24 + extra / 2} fill={stroke ?? color} strokeWidth={0} />
      <line x1={hip.x + 6} y1={hip.y} x2={l1.x + 6} y2={l1.y} strokeWidth={18 + extra} stroke={stroke ?? color} />
      <line x1={shoulder.x} y1={shoulder.y} x2={a1.x} y2={a1.y} strokeWidth={14 + extra} stroke={stroke ?? color} />
    </g>
  );

  return (
    <div
      style={{
        width: WALKER_W,
        height: WALKER_H,
        transform: `translateY(${-lift}px) rotate(${lean}deg)`,
        transformOrigin: "50% 100%",
        ...style,
      }}
    >
      <svg width={WALKER_W} height={WALKER_H} viewBox={`0 0 ${WALKER_W} ${WALKER_H}`} style={{ overflow: "visible", display: "block" }}>
        {outline ? parts(outline, sw * 2) : null}
        {parts(undefined, 0)}
      </svg>
    </div>
  );
};
