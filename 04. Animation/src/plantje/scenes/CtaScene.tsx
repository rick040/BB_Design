import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Buddy, BUDDY_RATIO } from "../../components/Buddy";
import { CtaPill } from "../../components/CtaPill";
import { SceneBg, Stage } from "../../components/Stage";
import { Wordmark } from "../../components/Wordmark";
import { blinkScale, clamp, pop, springs } from "../../lib/anim";
import { usePalette } from "../../lib/palette";
import { fonts } from "../../theme";
import { Plant, Sill } from "../Props";
import type { PlantjeProps } from "../schema";

// CTA (blue): wordmark, button, and a quiet end picture: the grown plant on
// the sill in a patch of sunlight, Buddy leaning against the pot.
export const CTA_T = {
  wordmark: 8,
  button: 18,
  subline: 30,
  light: 10, // 10..34 the window light settles on the wall
  blink: 62,
};

const PILL_Y = 330;
const SILL_Y = 850;
const PLANT = { x: 420, y: 856, scale: 0.5 };
const BUDDY = 170;
const BUDDY_X = 620;

export const CtaScene: React.FC<{
  props: PlantjeProps["cta"];
  leaf: string;
  leafDark: string;
  soil: string;
  accent: string;
}> = ({ props, leaf, leafDark, soil }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = usePalette();
  const wm = pop(frame, fps, CTA_T.wordmark, springs.smooth);
  const btn = pop(frame, fps, CTA_T.button, springs.bouncy);
  const arrow = pop(frame, fps, CTA_T.button + 6, springs.pop);
  const nudge = frame > CTA_T.button + 14 ? Math.max(0, Math.sin((frame - CTA_T.button - 14) / 4)) * 8 : 0;
  const sub = interpolate(frame, [CTA_T.subline, CTA_T.subline + 14], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });
  const light = interpolate(frame, [CTA_T.light, CTA_T.light + 24], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const sway = 5 * Math.sin(frame / 22);

  // Slanted window light on the wall behind the plant (four panes).
  const lx = 300 + (1 - light) * -80;
  const panes = [0, 1].flatMap((r) =>
    [0, 1].map((c) => {
      const x0 = lx + c * 150;
      const y0 = 610 + r * 124;
      const sk = 60;
      return `${x0 + sk},${y0} ${x0 + 136 + sk},${y0} ${x0 + 136 + sk - 50},${y0 + 108} ${x0 + sk - 50},${y0 + 108}`;
    }),
  );

  return (
    <SceneBg color={p.blue}>
      <Stage offsetY={-30}>
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 110,
            display: "flex",
            justifyContent: "center",
            opacity: wm,
            transform: `translateY(${(1 - wm) * 30}px)`,
          }}
        >
          <Wordmark size={124} betaal={p.blueSoft} buddy={p.white} />
        </div>

        <div
          style={{
            position: "absolute",
            left: -100,
            right: -100,
            top: PILL_Y - 52,
            display: "flex",
            justifyContent: "center",
            opacity: Math.min(1, btn * 2),
            transform: `scale(${1.3 * btn})`,
          }}
        >
          <CtaPill text={props.button} arrowIn={arrow} arrowNudge={nudge} />
        </div>

        <div
          style={{
            position: "absolute",
            left: 40,
            right: 40,
            top: 450,
            textAlign: "center",
            fontFamily: fonts.display,
            fontSize: 42,
            color: p.blueText,
            opacity: sub,
            transform: `translateY(${(1 - sub) * 20}px)`,
          }}
        >
          {props.subline}
        </div>

        <svg width={1080} height={900} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {panes.map((pts, i) => (
            <polygon key={i} points={pts} fill={p.blueMid} opacity={light} />
          ))}
        </svg>
        <Sill y={SILL_Y} top="#4a76ff" edge={p.blueMid} />
        <Plant
          g={9}
          leaf={leaf}
          leafDark={leafDark}
          soil={soil}
          pot={p.white}
          rim={p.blueSoft}
          sway={sway}
          scale={PLANT.scale}
          x={PLANT.x}
          y={PLANT.y}
        />
        <Buddy
          size={BUDDY}
          body={p.white}
          eye={p.blueMascot}
          blink={frame > CTA_T.button + 4 && frame < CTA_T.button + 22 ? 0.2 : blinkScale(frame, [CTA_T.blink])}
          look={{ x: -0.6, y: -0.4 }}
          style={{ position: "absolute", left: BUDDY_X - BUDDY / 2, top: SILL_Y + 4 - BUDDY * BUDDY_RATIO }}
        />
      </Stage>
    </SceneBg>
  );
};
