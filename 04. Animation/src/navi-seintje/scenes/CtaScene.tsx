import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Buddy, BUDDY_RATIO } from "../../components/Buddy";
import { CtaPill } from "../../components/CtaPill";
import { SceneBg, Stage } from "../../components/Stage";
import { Headline } from "../../components/Text";
import { Wordmark } from "../../components/Wordmark";
import { blinkScale, clamp, pop, springs } from "../../lib/anim";
import { usePalette } from "../../lib/palette";
import { fonts } from "../../theme";
import { CarMarker, DestinationPin } from "../NavParts";
import type { NaviProps } from "../schema";

// CTA (blue): "Op tijd." as the destination reached. The car marker arrives
// at the pin, the pin gets its check, then wordmark and button.
export const CTA_T = {
  drive: 0, // 0..22 the marker drives the last bit of the route
  driveLen: 22,
  arrive: 22, // pin gets its check, Buddy hops
  wordmark: 26,
  button: 34,
  subline: 44,
  blink: 64,
};

const ROUTE = "M-60 330 C150 330 250 300 330 240 C400 190 440 170 520 165";
const PIN = { x: 560, y: 160, size: 120 };
const BUDDY = 150;
const BUDDY_X = 790;
const FEET_Y = 300;

// Point on the cubic route (two segments) for t in 0..1.
const cubic = (a: number[], b: number[], c: number[], d: number[], t: number) => {
  const u = 1 - t;
  return [
    u * u * u * a[0] + 3 * u * u * t * b[0] + 3 * u * t * t * c[0] + t * t * t * d[0],
    u * u * u * a[1] + 3 * u * u * t * b[1] + 3 * u * t * t * c[1] + t * t * t * d[1],
  ];
};
const routeAt = (t: number) =>
  t < 0.5
    ? cubic([-60, 330], [150, 330], [250, 300], [330, 240], t * 2)
    : cubic([330, 240], [400, 190], [440, 170], [520, 165], (t - 0.5) * 2);

export const CtaScene: React.FC<{ props: NaviProps["cta"] }> = ({ props }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = usePalette();

  const drive = interpolate(frame, [CTA_T.drive, CTA_T.drive + CTA_T.driveLen], [0.35, 1], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });
  const [cx, cy] = routeAt(drive);
  const [nx, ny] = routeAt(Math.min(1, drive + 0.02));
  const ang = (Math.atan2(nx - cx, -(ny - cy)) * 180) / Math.PI;
  const markerOut = interpolate(frame, [CTA_T.arrive - 2, CTA_T.arrive + 6], [1, 0], clamp);
  const pinPop = pop(frame, fps, CTA_T.arrive - 4, springs.bouncy);
  const check = interpolate(frame, [CTA_T.arrive, CTA_T.arrive + 10], [0, 1], clamp);
  const wm = pop(frame, fps, CTA_T.wordmark, springs.smooth);
  const btn = pop(frame, fps, CTA_T.button, springs.bouncy);
  const arrow = pop(frame, fps, CTA_T.button + 6, springs.pop);
  const nudge = frame > CTA_T.button + 14 ? Math.max(0, Math.sin((frame - CTA_T.button - 14) / 4)) * 8 : 0;
  const sub = interpolate(frame, [CTA_T.subline, CTA_T.subline + 14], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });
  // Small happy hop on arrival (low arc, stays under the headline).
  const ht = frame - CTA_T.arrive;
  const hop = ht >= 0 && ht <= 14 ? Math.sin((ht / 14) * Math.PI) * 50 : 0;
  const sq = ht >= 0 && ht <= 3 ? 0.85 : ht > 14 && ht <= 18 ? 0.9 : 1;

  return (
    <SceneBg color={p.blue}>
      <Headline text={props.arrival} color={p.white} delay={14} stagger={3} />
      <Stage>
        {/* The last bit of the route, ending at the destination */}
        <svg width={1080} height={900} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          <path d={ROUTE} fill="none" stroke={p.blueMid} strokeWidth={96} strokeLinecap="round" />
          <path d={ROUTE} fill="none" stroke={p.blueSoft} strokeWidth={26} strokeLinecap="round" />
        </svg>
        <div
          style={{
            position: "absolute",
            left: PIN.x - PIN.size / 2,
            top: PIN.y - PIN.size * 1.3 + 12,
            transform: `scale(${0.4 + 0.6 * pinPop})`,
            transformOrigin: "50% 100%",
            filter: "drop-shadow(0 16px 20px rgba(0,10,80,0.3))",
          }}
        >
          <DestinationPin size={PIN.size} body={p.white} check={p.blue} checkIn={check} />
        </div>
        {markerOut > 0 ? (
          <CarMarker
            size={84}
            color={p.blueMid}
            angle={ang}
            style={{ position: "absolute", left: cx - 42, top: cy - 42, opacity: markerOut, transform: `scale(${0.6 + 0.4 * markerOut})` }}
          />
        ) : null}
        <Buddy
          size={BUDDY}
          body={p.white}
          eye={p.blueMascot}
          blink={ht > 2 && ht < 16 ? 0.2 : blinkScale(frame, [CTA_T.blink])}
          look={{ x: frame < CTA_T.arrive ? -0.8 : -0.2, y: frame < CTA_T.arrive ? 0.2 : 0.3 }}
          squash={sq}
          style={{ position: "absolute", left: BUDDY_X - BUDDY / 2, top: FEET_Y - BUDDY * BUDDY_RATIO - hop }}
        />

        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 400,
            display: "flex",
            justifyContent: "center",
            opacity: wm,
            transform: `translateY(${(1 - wm) * 30}px)`,
          }}
        >
          <Wordmark size={120} betaal={p.blueSoft} buddy={p.white} />
        </div>
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 590,
            display: "flex",
            justifyContent: "center",
            opacity: Math.min(1, btn * 2),
            transform: `scale(${1.25 * btn})`,
          }}
        >
          <CtaPill text={props.button} arrowIn={arrow} arrowNudge={nudge} />
        </div>
        <div
          style={{
            position: "absolute",
            left: 40,
            right: 40,
            top: 780,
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
      </Stage>
    </SceneBg>
  );
};
