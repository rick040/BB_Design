import React from "react";

// A hang tag: rectangle with cut-off top corners, rounded bottom corners and
// a punched hole with a reinforcement ring. Drawn as SVG, faces as HTML.

/** SVG path of the tag outline (and the hole, for evenodd fills/clips). */
export const tagPath = (
  x: number,
  y: number,
  w: number,
  h: number,
  chamfer: number,
  hole?: { cx: number; cy: number; r: number },
  radius = 0,
) => {
  const c = Math.max(0, Math.min(chamfer, w / 2, h / 2));
  const r = Math.max(0, Math.min(radius, w / 2, (h - c) / 2));
  const outline =
    `M${x + c} ${y} L${x + w - c} ${y} L${x + w} ${y + c} L${x + w} ${y + h - r} ` +
    (r > 0 ? `A${r} ${r} 0 0 1 ${x + w - r} ${y + h} ` : "") +
    `L${x + r} ${y + h} ` +
    (r > 0 ? `A${r} ${r} 0 0 1 ${x} ${y + h - r} ` : "") +
    `L${x} ${y + c} Z`;
  if (!hole || hole.r <= 0.5) return outline;
  const { cx, cy, r: hr } = hole;
  return `${outline} M${cx - hr} ${cy} A${hr} ${hr} 0 1 0 ${cx + hr} ${cy} A${hr} ${hr} 0 1 0 ${cx - hr} ${cy} Z`;
};

export type TagGeometry = { w: number; h: number; chamfer: number; holeY: number; holeR: number };

export const tagGeometry = (w: number, h: number): TagGeometry => ({
  w,
  h,
  chamfer: w * 0.2,
  holeY: w * 0.13,
  holeR: w * 0.042,
});

/**
 * The tag body. `turn` is the rotation around the string in degrees
 * (0 = front, 180 = back); it is drawn as a horizontal squash so it stays
 * crisp. Faces are laid out in the tag's own w × h box.
 */
export const PriceTag: React.FC<{
  w: number;
  h: number;
  turn?: number;
  paper: string;
  edge: string;
  ring: string;
  front: React.ReactNode;
  back?: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ w, h, turn = 0, paper, edge, ring, front, back, style }) => {
  const g = tagGeometry(w, h);
  const rad = (turn * Math.PI) / 180;
  const cos = Math.cos(rad);
  const showFront = cos >= 0;
  const sx = Math.max(0.02, Math.abs(cos));
  const shade = (1 - Math.abs(cos)) * 0.35;
  const id = `tag-${React.useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const path = tagPath(0, 0, w, h, g.chamfer, { cx: w / 2, cy: g.holeY, r: g.holeR }, w * 0.06);

  return (
    <div style={{ position: "absolute", width: w, height: h, ...style }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scaleX(${sx})`,
          transformOrigin: "50% 50%",
        }}
      >
        <svg width={w} height={h} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
          <defs>
            <clipPath id={id}>
              <path d={path} clipRule="evenodd" />
            </clipPath>
          </defs>
          <path d={path} fill={paper} fillRule="evenodd" stroke={edge} strokeWidth={5} />
          <circle cx={w / 2} cy={g.holeY} r={g.holeR + 9} fill="none" stroke={ring} strokeWidth={9} />
        </svg>
        <div style={{ position: "absolute", inset: 0, clipPath: `path(evenodd, "${path}")` }}>
          {showFront ? front : back}
          {shade > 0.01 ? (
            <div style={{ position: "absolute", inset: 0, background: `rgba(0,20,90,${shade})` }} />
          ) : null}
        </div>
      </div>
    </div>
  );
};

/** A string from a peg down to the tag's hole. */
export const TagString: React.FC<{
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color: string;
  width?: number;
}> = ({ x1, y1, x2, y2, color, width = 6 }) => (
  <svg style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }} width={1} height={1}>
    <path
      d={`M${x1} ${y1} Q${(x1 + x2) / 2 + 3} ${(y1 + y2) / 2} ${x2} ${y2}`}
      fill="none"
      stroke={color}
      strokeWidth={width}
      strokeLinecap="round"
    />
  </svg>
);
