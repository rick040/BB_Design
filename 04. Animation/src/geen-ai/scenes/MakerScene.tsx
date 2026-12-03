import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Buddy, BUDDY_RATIO } from "../../components/Buddy";
import { SceneBg, Stage } from "../../components/Stage";
import { Headline } from "../../components/Text";
import { blinkScale, clamp, pop, shake, springs } from "../../lib/anim";
import { usePalette } from "../../lib/palette";
import { fonts } from "../../theme";
import type { GeenAiProps } from "../schema";

// Timeline (frames, scene-local). A postage stamp "Gemaakt in Geldrop" drops
// in, a round postmark slams onto it, Buddy hops along; the KvK chip follows.
export const MAKER_T = {
  stamp: 6,
  postmark: 34,
  chip: 52,
  blink: 76,
};

const STAMP = { x: 240, y: 40, w: 420, h: 500 };
const MARK = { cx: 690, cy: 540, r: 112 };
const BUDDY = 150;

const Perforated: React.FC<{ w: number; h: number; paper: string; hole: string }> = ({ w, h, paper, hole }) => {
  const r = 13;
  const step = 34;
  const holes: React.ReactNode[] = [];
  for (let x = step / 2; x < w; x += step) {
    holes.push(<circle key={`t${x}`} cx={x} cy={0} r={r} fill={hole} />);
    holes.push(<circle key={`b${x}`} cx={x} cy={h} r={r} fill={hole} />);
  }
  for (let y = step / 2; y < h; y += step) {
    holes.push(<circle key={`l${y}`} cx={0} cy={y} r={r} fill={hole} />);
    holes.push(<circle key={`r${y}`} cx={w} cy={y} r={r} fill={hole} />);
  }
  return (
    <svg width={w} height={h} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <rect x={0} y={0} width={w} height={h} fill={paper} />
      {holes}
    </svg>
  );
};

export const MakerScene: React.FC<{ props: GeenAiProps["maker"] }> = ({ props }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = usePalette();

  const drop = pop(frame, fps, MAKER_T.stamp, springs.bouncy);
  const sh = shake(frame, MAKER_T.postmark, 12, 10);
  const mark = interpolate(frame, [MAKER_T.postmark - 6, MAKER_T.postmark], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
  const chip = pop(frame, fps, MAKER_T.chip, springs.pop);

  const squash = interpolate(frame, [MAKER_T.postmark, MAKER_T.postmark + 3, MAKER_T.postmark + 6, MAKER_T.postmark + 12], [1, 0.8, 1.12, 1], clamp);
  const lift = interpolate(frame, [MAKER_T.postmark + 3, MAKER_T.postmark + 9, MAKER_T.postmark + 15], [0, 70, 0], {
    ...clamp,
    easing: Easing.inOut(Easing.sin),
  });
  const bFeet = 560 - lift;
  const bX = 880;

  const pathId = "postmark-ring";

  return (
    <SceneBg color={p.light}>
      <Headline text={props.headline} color={p.blue} delay={4} />
      <Stage offsetY={0}>
        {/* Stamp */}
        <div
          style={{
            position: "absolute",
            left: STAMP.x + sh.x,
            top: STAMP.y + (1 - drop) * -700 + sh.y,
            width: STAMP.w,
            height: STAMP.h,
            transform: `rotate(${-5 + sh.r}deg)`,
            filter: "drop-shadow(0 24px 40px rgba(1,40,160,0.18))",
          }}
        >
          <Perforated w={STAMP.w} h={STAMP.h} paper={p.white} hole={p.light} />
          <div
            style={{
              position: "absolute",
              left: 30,
              top: 30,
              right: 30,
              bottom: 30,
              background: p.blue,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
            }}
          >
            <Buddy size={96} body={p.white} eye={p.blueMascot} blink={blinkScale(frame, [MAKER_T.blink])} />
            <div style={{ fontFamily: fonts.display, fontSize: 36, color: p.blueSoft, marginTop: 18 }}>{props.stampTop}</div>
            <div style={{ fontFamily: fonts.display, fontWeight: 600, fontSize: 82, color: p.white, letterSpacing: "-0.05em", lineHeight: 1 }}>
              {props.stampBig}
            </div>
            <div style={{ fontFamily: fonts.display, fontSize: 36, color: p.blueSoft }}>{props.stampBottom}</div>
          </div>
        </div>

        {/* Postmark */}
        <svg
          width={MARK.r * 2 + 20}
          height={MARK.r * 2 + 20}
          viewBox={`${-MARK.r - 10} ${-MARK.r - 10} ${MARK.r * 2 + 20} ${MARK.r * 2 + 20}`}
          style={{
            position: "absolute",
            left: MARK.cx - MARK.r - 10,
            top: MARK.cy - MARK.r - 10,
            opacity: mark * 0.92,
            transform: `scale(${1.7 - 0.7 * mark}) rotate(${-14 + (1 - mark) * 20}deg)`,
          }}
        >
          <defs>
            <path id={pathId} d={`M 0 ${-MARK.r + 30} a ${MARK.r - 30} ${MARK.r - 30} 0 1 1 -0.01 0`} />
          </defs>
          <circle r={MARK.r} fill="none" stroke={p.ink} strokeWidth={7} />
          <circle r={MARK.r - 56} fill="none" stroke={p.ink} strokeWidth={4} />
          <text style={{ fontFamily: fonts.display, fontWeight: 600, fontSize: 24, letterSpacing: "0.12em" }} fill={p.ink}>
            <textPath href={`#${pathId}`}>{props.postmark}</textPath>
          </text>
          <text
            textAnchor="middle"
            dominantBaseline="central"
            style={{ fontFamily: fonts.display, fontWeight: 700, fontSize: 52, letterSpacing: "-0.04em" }}
            fill={p.ink}
          >
            NL
          </text>
        </svg>

        <Buddy
          size={BUDDY}
          body={p.blueMascot}
          eye={p.white}
          blink={blinkScale(frame, [MAKER_T.blink + 4])}
          look={frame < MAKER_T.postmark + 16 ? { x: -0.9, y: 0 } : { x: -0.2, y: 0.2 }}
          squash={squash}
          style={{ position: "absolute", left: bX - BUDDY / 2, top: bFeet - BUDDY * BUDDY_RATIO }}
        />

        {/* KvK chip */}
        <div style={{ position: "absolute", left: 0, right: 0, top: 640, display: "flex", justifyContent: "center" }}>
          <div
            style={{
              padding: "18px 40px",
              borderRadius: 40,
              background: p.grey,
              fontFamily: fonts.ui,
              fontWeight: 500,
              fontSize: 38,
              color: p.ink,
              opacity: Math.min(1, chip * 2),
              transform: `translateY(${(1 - chip) * 30}px) scale(${0.85 + 0.15 * chip})`,
            }}
          >
            {props.chip}
          </div>
        </div>
      </Stage>
    </SceneBg>
  );
};
