import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Buddy } from "../../components/Buddy";
import { SceneBg, Stage } from "../../components/Stage";
import { Headline } from "../../components/Text";
import { blinkScale, clamp, pop, shake, springs } from "../../lib/anim";
import { usePalette } from "../../lib/palette";
import { fonts, headlineTracking } from "../../theme";
import type { MaandGratisProps } from "../schema";

// Timeline (frames, scene-local). Buddy hangs on the end of the receipt;
// his weight pulls it out of the slot line by line. Then the stamp.
export const BON_T = {
  unroll: 8, // Buddy grabs the receipt and starts pulling
  unrollLen: 46,
  stamp: 60, // stamp ("Geen incasso" in the video) lands next to the receipt
  blink: 82,
};

const R = { x: 110, w: 690, top: 40, rowH: 76, pad: 40 } as const;
const BUDDY = 124;

export const BonScene: React.FC<{ props: MaandGratisProps["bon"]; settled?: boolean }> = ({ props, settled = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = usePalette();

  const rowsH = props.rows.length * R.rowH;
  const totalTop = R.pad + rowsH + 30;
  const fullH = totalTop + 120;

  const u = settled ? 1 : interpolate(frame, [BON_T.unroll, BON_T.unroll + BON_T.unrollLen], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const h = 70 + (fullH - 70) * u;
  const stamp = settled ? 1 : pop(frame, fps, BON_T.stamp, springs.pop);
  const sh = settled ? { x: 0, y: 0, r: 0 } : shake(frame, BON_T.stamp + 3, 12, 8);
  const sway = settled ? 0 : Math.sin(frame / 7) * 4 * (1 - u * 0.6);

  const zigzag = (() => {
    const n = 24;
    const pts: string[] = ["0% 0%", "100% 0%"];
    for (let i = n; i >= 0; i--) pts.push(`${(100 * i) / n}% ${i % 2 === 0 ? "100%" : "calc(100% - 14px)"}`);
    return `polygon(${pts.join(", ")})`;
  })();

  const line = (label: string, value: string, top: number, big = false) => (
    <div
      key={label + top}
      style={{
        position: "absolute",
        left: R.pad,
        right: R.pad,
        top,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "baseline",
        fontFamily: fonts.ui,
        fontWeight: 500,
        fontSize: 36,
        color: big ? p.blue : p.ink,
      }}
    >
      <span>{label}</span>
      <span
        style={{
          fontFamily: big ? fonts.display : fonts.ui,
          fontWeight: big ? 500 : 700,
          fontSize: big ? 76 : 36,
          letterSpacing: big ? headlineTracking : "0",
          color: p.blue,
        }}
      >
        {value}
      </span>
    </div>
  );

  return (
    <SceneBg color={p.light}>
      <Headline text={props.headline} color={p.blue} delay={-8} stagger={3} />
      {/* Fewer rows: lower the receipt a bit so it sits in the middle. */}
      <Stage offsetY={Math.max(0, 4 - props.rows.length) * 40}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 900, transform: `translate(${sh.x}px, ${sh.y}px)` }}>
          {/* Slot */}
          <div style={{ position: "absolute", left: R.x - 40, top: R.top - 26, width: R.w + 80, height: 40, borderRadius: 20, background: p.blue }} />
          {/* Receipt */}
          <div
            style={{
              position: "absolute",
              left: R.x,
              top: R.top,
              width: R.w,
              height: h,
              background: p.white,
              boxShadow: "0 24px 50px rgba(1, 40, 160, 0.14)",
              clipPath: zigzag,
              overflow: "hidden",
              transform: `rotate(${sway * 0.2}deg)`,
              transformOrigin: "50% 0%",
            }}
          >
            {props.rows.map((r, i) => line(r.label, r.value, R.pad + i * R.rowH))}
            <div style={{ position: "absolute", left: R.pad, right: R.pad, top: R.pad + rowsH + 6, borderTop: `3px dashed ${p.grey}` }} />
            {line(props.totalLabel, props.totalValue, totalTop, true)}
          </div>
          {/* Buddy hangs on the bottom edge */}
          <Buddy
            size={BUDDY}
            body={p.blueMascot}
            eye={p.white}
            blink={blinkScale(frame, [BON_T.blink])}
            squash={settled ? 1 : 1.06 - 0.06 * u}
            look={{ x: 0.3, y: -0.6 + 0.6 * u }}
            style={{
              position: "absolute",
              left: R.x + R.w * 0.5 - BUDDY / 2,
              top: R.top + h - 14,
              transform: `rotate(${sway}deg)`,
              transformOrigin: "50% 0%",
            }}
          />
          {/* Stamp */}
          <div
            style={{
              position: "absolute",
              left: R.x + R.w + 14,
              top: R.top + 150,
              width: 200,
              height: 200,
              borderRadius: 100,
              background: p.red,
              border: `6px solid ${p.blue}`,
              boxSizing: "border-box",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: fonts.display,
              fontWeight: 600,
              fontSize: props.stamp.includes("\n") ? 40 : 52,
              lineHeight: 1.05,
              textAlign: "center",
              whiteSpace: "pre-line",
              letterSpacing: headlineTracking,
              color: p.blue,
              opacity: Math.min(1, stamp * 2),
              transform: `rotate(-14deg) scale(${2.2 - 1.2 * stamp})`,
            }}
          >
            {props.stamp}
          </div>
        </div>
      </Stage>
    </SceneBg>
  );
};

