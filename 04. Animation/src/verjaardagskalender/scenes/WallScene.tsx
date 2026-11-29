import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { SceneBg, Stage } from "../../components/Stage";
import { Headline } from "../../components/Text";
import { clamp } from "../../lib/anim";
import { usePalette } from "../../lib/palette";
import { CalendarPage, PaperPage, Rings } from "../CalendarPage";
import { PAGE, type VerjaardagProps } from "../schema";

// Scene 1+2 (light): the birthday calendar on a tiled wall. At `lookAt` the
// second headline comes in and the page flips over the ring binding.
export const WALL_T = {
  ring: 30, // yellow ring around the first birthday (30..48)
  ringLen: 18,
  flip: 8, // lookAt + 8 .. + 30: page flips up
  flipLen: 22,
};

export const WallScene: React.FC<{ props: VerjaardagProps["calendar"]; lookAt: number }> = ({ props, lookAt }) => {
  const frame = useCurrentFrame();
  const p = usePalette();
  const L = lookAt;
  const ring = interpolate(frame, [WALL_T.ring, WALL_T.ring + WALL_T.ringLen], [0, 1], clamp);
  const flip = interpolate(frame, [L + WALL_T.flip, L + WALL_T.flip + WALL_T.flipLen], [0, 1], {
    ...clamp,
    easing: Easing.inOut(Easing.cubic),
  });
  // The page lifts over the rings and is gone before it reaches the headline.
  const angle = flip * 115;
  const pageOpacity = interpolate(angle, [70, 105], [1, 0], clamp);
  const flame = 1 + 0.12 * Math.sin(frame * 0.9) + 0.06 * Math.sin(frame * 2.3);
  const h1Out = interpolate(frame, [L - 3, L + 2], [0, 1], clamp);
  const first = props.firstEntries[0];

  return (
    <SceneBg color={p.light}>
      {/* Tiled wall */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(#e6ebf6 3px, transparent 3px), linear-gradient(90deg, #e6ebf6 3px, transparent 3px)",
          backgroundSize: "150px 150px",
          backgroundPosition: "-20px -40px",
        }}
      />
      <div style={{ opacity: 1 - h1Out }}>
        <Headline text={props.headline} color={p.blue} delay={-20} stagger={3} />
      </div>
      {frame >= L - 1 ? <Headline text={props.lookHeadline} color={p.blue} delay={L + 1} stagger={3} /> : null}

      <Stage offsetY={10}>
        {/* Nail and string */}
        <svg width={1080} height={900} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          <line x1={540} y1={6} x2={PAGE.x + 90} y2={PAGE.y - 10} stroke="#9aa3bd" strokeWidth={3} />
          <line x1={540} y1={6} x2={PAGE.x + PAGE.w - 90} y2={PAGE.y - 10} stroke="#9aa3bd" strokeWidth={3} />
          <circle cx={540} cy={6} r={9} fill="#7b84a3" />
        </svg>
        {/* Page underneath (next month) */}
        <PaperPage w={PAGE.w} h={PAGE.h} style={{ left: PAGE.x, top: PAGE.y }}>
          <CalendarPage w={PAGE.w} h={PAGE.h} month={props.nextMonth} entries={props.nextEntries} flame={flame} />
        </PaperPage>
        {/* Front page flips up over the rings */}
        <div
          style={{
            position: "absolute",
            left: PAGE.x,
            top: PAGE.y,
            width: PAGE.w,
            height: PAGE.h,
            perspective: 2200,
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              transformOrigin: "50% 0%",
              transform: `rotateX(${angle}deg)`,
              transformStyle: "preserve-3d",
              opacity: pageOpacity,
            }}
          >
            <PaperPage w={PAGE.w} h={PAGE.h} back={angle > 90} style={{ left: 0, top: 0 }}>
              {angle <= 90 ? (
                <CalendarPage
                  w={PAGE.w}
                  h={PAGE.h}
                  month={props.firstMonth}
                  entries={props.firstEntries}
                  ringDay={first?.day}
                  ring={ring}
                  flame={flame}
                />
              ) : null}
            </PaperPage>
          </div>
        </div>
        <div style={{ position: "absolute", left: PAGE.x, top: PAGE.y, width: PAGE.w }}>
          <Rings w={PAGE.w} />
        </div>
      </Stage>
    </SceneBg>
  );
};
