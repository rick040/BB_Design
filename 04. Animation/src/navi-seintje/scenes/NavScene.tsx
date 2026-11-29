import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Buddy, BUDDY_RATIO } from "../../components/Buddy";
import { SceneBg, Stage } from "../../components/Stage";
import { Headline } from "../../components/Text";
import { blinkScale, clamp, pop, springs } from "../../lib/anim";
import { usePalette } from "../../lib/palette";
import { fonts } from "../../theme";
import { CarMarker, TurnArrow } from "../NavParts";
import { CAR_Y, MAP, NAV, NAV_OFFSET, roadAngle, roadPath, roadX, scrollAt } from "../road";
import type { NaviProps } from "../schema";

// Scene 1+2 (light): one continuous shot on a flat navigation screen. The
// "afslagen" are due dates. The headline swaps at `swapAt` (F); later beats
// are relative to it (F + n).
export const NAV_T = {
  buddy: 8, // F+8: Buddy pops up at the corner and looks ahead
  sign1: 14, // F+14: first road sign ("Energie 12 jan")
  flip: 28, // F+28..F+38: the bar flips to "Over 7 dagen · Energie"
  flipLen: 10,
  sign2: 46, // F+46: second road sign ("Zorgverzekeraar 20 jan")
  blink: 70,
};

// Where each sign appears on the map (map-local y) when it pops in.
const SIGN_Y0 = [130, 44];
const SIGN_W = [270, 390];
const SIGN_H = 140;

// Flat map blocks in road coordinates (they scroll with the road).
const BLOCKS: Array<[number, number, number, number]> = [
  [40, 560, 220, 150], [700, 600, 230, 170], [60, 330, 180, 160], [720, 360, 210, 140],
  [30, 110, 230, 150], [700, 80, 240, 190], [60, -150, 200, 180], [720, -170, 220, 150],
  [40, -420, 220, 170], [700, -440, 240, 160], [60, -680, 200, 160], [720, -700, 220, 180],
];
const STREETS = [250, -40, -330, -620];

export const NavScene: React.FC<{
  props: NaviProps["nav"];
  swapAt: number;
}> = ({ props, swapAt }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = usePalette();
  const F = swapAt;
  const r = (n: number) => F + n;

  const scroll = scrollAt(frame);
  const carRy = CAR_Y - scroll;
  const carX = roadX(carRy);
  const carAngle = roadAngle(carRy);

  const h1Out = interpolate(frame, [F - 3, F + 2], [0, 1], clamp);

  // Bar flip: old content rotates away, new content rotates in.
  const flip = interpolate(frame, [r(NAV_T.flip), r(NAV_T.flip + NAV_T.flipLen)], [0, 1], {
    ...clamp,
    easing: Easing.inOut(Easing.cubic),
  });
  const showNext = flip >= 0.5;
  const barTurn = showNext ? props.barNext : props.barFirst;
  const barRot = showNext ? (1 - flip) * -90 : flip * 90;

  const buddyIn = pop(frame, fps, r(NAV_T.buddy), springs.bouncy);
  const signIn = [pop(frame, fps, r(NAV_T.sign1), springs.pop), pop(frame, fps, r(NAV_T.sign2), springs.pop)];
  const signRy = [SIGN_Y0[0] - scrollAt(r(NAV_T.sign1)), SIGN_Y0[1] - scrollAt(r(NAV_T.sign2))];

  // Buddy looks at sign 1, then the bar, then sign 2.
  const lookX = interpolate(frame, [r(10), r(18), r(26), r(34), r(44), r(52)], [-0.2, -0.6, -0.6, -0.2, -0.2, -0.9], clamp);
  const lookY = interpolate(frame, [r(10), r(18), r(26), r(34), r(44), r(52)], [-0.4, -0.7, -0.7, -1, -1, -0.6], clamp);

  const BUDDY = 190;
  const BUDDY_X = 930;
  const FEET_Y = NAV.y + NAV.h + 14;

  return (
    <SceneBg color={p.light}>
      <div style={{ opacity: 1 - h1Out }}>
        <Headline text={props.headline} color={p.blue} delay={-24} stagger={3} />
      </div>
      {frame >= F - 1 ? <Headline text={props.headline2} color={p.blue} delay={F + 1} stagger={3} /> : null}

      <Stage offsetY={NAV_OFFSET}>
        {/* Navigation screen */}
        <div
          style={{
            position: "absolute",
            left: NAV.x,
            top: NAV.y,
            width: NAV.w,
            height: NAV.h,
            borderRadius: NAV.r,
            background: "#0b1640",
            padding: 14,
            boxSizing: "border-box",
            boxShadow: "0 40px 90px rgba(1, 30, 140, 0.22)",
          }}
        >
          <div
            style={{
              position: "relative",
              width: "100%",
              height: "100%",
              borderRadius: NAV.r - 14,
              overflow: "hidden",
              background: "#e4eafa",
            }}
          >
            {/* Map */}
            <div style={{ position: "absolute", left: -14, top: NAV.bar - 14, width: MAP.w, height: MAP.h }}>
              <svg width={MAP.w} height={MAP.h} style={{ position: "absolute", inset: 0 }}>
                {BLOCKS.map(([x, y, w, h], i) => (
                  <rect key={i} x={x} y={y + scroll} width={w} height={h} rx={26} fill="#f1f4fd" />
                ))}
                {STREETS.map((y, i) => (
                  <rect key={i} x={0} y={y + scroll - 13} width={MAP.w} height={26} fill="#ffffff" opacity={0.85} />
                ))}
                {/* Road: edge, surface, route behind (grey) and ahead (blue) */}
                <path d={roadPath(900, -1200, scroll)} fill="none" stroke="#c6d2f2" strokeWidth={118} strokeLinecap="round" />
                <path d={roadPath(900, -1200, scroll)} fill="none" stroke="#ffffff" strokeWidth={96} strokeLinecap="round" />
                <path d={roadPath(900, carRy, scroll)} fill="none" stroke="#b7c4e8" strokeWidth={30} strokeLinecap="round" />
                <path d={roadPath(carRy, -1200, scroll)} fill="none" stroke={p.blueMid} strokeWidth={30} strokeLinecap="round" />
              </svg>

              {/* Road signs along the route */}
              {props.signs.map((s, i) => {
                const ry = signRy[i];
                const y = ry + scroll;
                const rx = roadX(ry);
                const right = true;
                const w = SIGN_W[i];
                const x = right ? rx + 92 : rx - 92 - w;
                const postX1 = right ? x : x + w;
                const postX2 = right ? rx + 52 : rx - 52;
                return (
                  <React.Fragment key={i}>
                    <svg
                      width={MAP.w}
                      height={MAP.h}
                      style={{ position: "absolute", inset: 0, opacity: Math.min(1, signIn[i] * 2) }}
                    >
                      <line x1={postX1} y1={y} x2={postX2} y2={y} stroke="#8fa3dc" strokeWidth={10} strokeLinecap="round" />
                    </svg>
                    <div
                      style={{
                        position: "absolute",
                        left: x,
                        top: y - SIGN_H / 2,
                        width: w,
                        height: SIGN_H,
                        borderRadius: 22,
                        background: p.blue,
                        border: "5px solid #ffffff",
                        boxSizing: "border-box",
                        boxShadow: "0 12px 26px rgba(1,30,140,0.25)",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center",
                        alignItems: "center",
                        fontFamily: fonts.ui,
                        color: p.white,
                        lineHeight: 1.1,
                        opacity: Math.min(1, signIn[i] * 2),
                        transform: `scale(${0.6 + 0.4 * signIn[i]})`,
                        transformOrigin: right ? "0% 50%" : "100% 50%",
                      }}
                    >
                      <div style={{ fontSize: 42, fontWeight: 650 }}>{s.name}</div>
                      <div style={{ fontSize: 40, fontWeight: 500, color: p.blueSoft }}>{s.date}</div>
                    </div>
                  </React.Fragment>
                );
              })}

              {/* You are here */}
              <CarMarker
                size={104}
                color={p.blueMid}
                angle={carAngle}
                style={{ position: "absolute", left: carX - 52, top: CAR_Y - 52 }}
              />
            </div>

            {/* Navigation bar: next "afslag" */}
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: 0,
                height: NAV.bar - 14,
                background: p.blue,
                perspective: 900,
              }}
            >
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  alignItems: "center",
                  gap: 30,
                  padding: "0 44px",
                  transform: `rotateX(${barRot}deg)`,
                  transformOrigin: "50% 50%",
                  backfaceVisibility: "hidden",
                }}
              >
                <TurnArrow size={120} flip={showNext} />
                <div style={{ fontFamily: fonts.ui, color: p.white, lineHeight: 1.08 }}>
                  <div style={{ fontSize: 66, fontWeight: 650, letterSpacing: "-0.02em" }}>{barTurn.when}</div>
                  <div style={{ fontSize: 52, fontWeight: 500, color: p.blueSoft }}>{barTurn.what}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Buddy sits on the corner of the screen and looks ahead */}
        <Buddy
          size={BUDDY}
          body={p.blueMascot}
          eye={p.white}
          blink={blinkScale(frame, [r(NAV_T.blink)])}
          look={{ x: lookX, y: lookY }}
          squash={interpolate(buddyIn, [0, 1], [0.7, 1])}
          style={{
            position: "absolute",
            left: BUDDY_X - BUDDY / 2,
            top: FEET_Y - BUDDY * BUDDY_RATIO + (1 - buddyIn) * 60,
            opacity: Math.min(1, buddyIn * 3),
            filter: "drop-shadow(0 14px 18px rgba(1,30,140,0.25))",
          }}
        />
      </Stage>
    </SceneBg>
  );
};
