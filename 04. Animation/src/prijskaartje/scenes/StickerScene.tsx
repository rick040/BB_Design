import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Buddy, BUDDY_RATIO } from "../../components/Buddy";
import { Checkmark } from "../../components/Checkmark";
import { SceneBg, Stage } from "../../components/Stage";
import { Headline } from "../../components/Text";
import { blinkScale, clamp, pop, springs } from "../../lib/anim";
import { usePalette } from "../../lib/palette";
import { fonts } from "../../theme";
import { PriceTag, tagGeometry, TagString } from "../PriceTag";
import type { PrijskaartjeProps } from "../schema";
import { swing } from "../swing";

// Scene 3: big tag on blue. Buddy slaps three stickers on it, one per
// `gap` frames. Sticker i lands at FIRST + i * gap.
export const STICKER_T = {
  headline: 12,
  first: 32, // first sticker lands (after the tag-flip transition)
  fly: 9, // frames from Buddy's hands to the tag
  blink: [20, 150],
};

// Stage coordinates (1080 × 900).
const PEG = { x: 500, y: -6 };
const TAG = { w: 560, h: 860, top: 36 };
const STICKER_Y = [500, 624, 748];
const STICKER_ROT = [-3, 2.2, -1.8];
const STICKER_H = 100;
const BUDDY = 176;
const BUDDY_X = 952;
const FEET_Y = 896;
const HANDS: [number, number] = [BUDDY_X - 40, FEET_Y - 120];

const Sticker: React.FC<{
  text: string;
  color: string;
  ink: string;
  check: number;
  checkColor: string;
}> = ({ text, color, ink, check, checkColor }) => (
  <div
    style={{
      height: STICKER_H,
      borderRadius: 20,
      background: color,
      display: "inline-flex",
      alignItems: "center",
      gap: 16,
      padding: "0 30px 0 18px",
      boxSizing: "border-box",
      boxShadow: "0 10px 20px rgba(0,20,90,0.22)",
      fontFamily: fonts.display,
      fontWeight: 600,
      fontSize: 39,
      letterSpacing: "-0.03em",
      color: ink,
      whiteSpace: "nowrap",
      position: "relative",
    }}
  >
    <div
      style={{
        width: 62,
        height: 62,
        borderRadius: "50%",
        background: "rgba(255,255,255,0.75)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      <Checkmark size={40} color={checkColor} progress={check} strokeWidth={15} />
    </div>
    {text}
    {/* Lifted corner */}
    <div
      style={{
        position: "absolute",
        right: 0,
        top: 0,
        width: 26,
        height: 26,
        borderTopRightRadius: 20,
        background: "rgba(255,255,255,0.7)",
        clipPath: "polygon(0 0, 100% 100%, 0 100%)",
      }}
    />
  </div>
);

export const StickerScene: React.FC<{
  props: PrijskaartjeProps["stickers"];
  tag: PrijskaartjeProps["tag"];
  colors: PrijskaartjeProps["colors"];
  gap: number;
}> = ({ props, tag, colors, gap }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = usePalette();
  const lands = props.items.map((_, i) => STICKER_T.first + i * gap);
  const stickerColors = [colors.sticker1, colors.sticker2, colors.sticker3];

  const angle = swing(frame, [{ at: -10, amp: 2.5 }, ...lands.map((at) => ({ at, amp: 1.6 }))], 50, 30);
  const g = tagGeometry(TAG.w, TAG.h);

  // Buddy: wind-up before each sticker, stretch when he throws it.
  let squash = 1;
  let lookX = -0.6;
  let lookY = -0.2;
  for (const l of lands) {
    const t = frame - (l - STICKER_T.fly);
    if (t >= -8 && t < 0) squash = interpolate(t, [-8, -1], [1, 0.84], clamp);
    if (t >= 0 && t < 12) squash = interpolate(t, [0, 3, 12], [0.84, 1.1, 1], clamp);
  }
  const buddyIn = pop(frame, fps, 2, springs.bouncy);
  const allDone = frame > lands[lands.length - 1] + 10;
  if (allDone) {
    lookX = -0.3;
    lookY = -0.6;
  }

  return (
    <SceneBg color={p.blue}>
      <Headline text={props.headline} color={p.white} delay={STICKER_T.headline} stagger={4} />

      <Stage offsetY={-8}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            transform: `rotate(${angle}deg)`,
            transformOrigin: `${PEG.x}px ${PEG.y}px`,
          }}
        >
          <TagString x1={PEG.x} y1={PEG.y - 60} x2={PEG.x} y2={TAG.top + g.holeY - g.holeR + 2} color={p.white} />
          <PriceTag
            w={TAG.w}
            h={TAG.h}
            paper={p.white}
            edge={p.white}
            ring={p.blueSoft}
            style={{ left: PEG.x - TAG.w / 2, top: TAG.top, filter: "drop-shadow(0 26px 34px rgba(0,10,80,0.35))" }}
            front={
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  top: g.holeY + g.holeR + 20,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  fontFamily: fonts.display,
                  lineHeight: 1,
                }}
              >
                <div style={{ fontSize: 150, fontWeight: 600, color: p.blue, letterSpacing: "-0.05em" }}>{tag.price}</div>
                <div style={{ fontSize: 52, fontWeight: 500, color: p.ink, letterSpacing: "-0.02em", marginTop: 10 }}>
                  {tag.per}
                </div>
                <div style={{ fontSize: 38, fontWeight: 500, color: p.blueMid, letterSpacing: "-0.02em", marginTop: 18 }}>
                  {props.weekLine}
                </div>
              </div>
            }
          />
          <TagString
            x1={PEG.x}
            y1={PEG.y - 60}
            x2={PEG.x}
            y2={TAG.top + g.holeY}
            color={p.white}
            width={7}
          />

          {/* Stickers that have landed ride along with the tag */}
          {props.items.map((text, i) => {
            const land = lands[i];
            if (frame < land) return null;
            const slap = interpolate(frame, [land, land + 3, land + 9], [1.14, 0.97, 1], clamp);
            const check = interpolate(frame, [land + 4, land + 16], [0, 1], clamp);
            return (
              <div
                key={i}
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  top: STICKER_Y[i] - STICKER_H / 2,
                  display: "flex",
                  justifyContent: "center",
                  transform: `translateX(${PEG.x - 540}px) rotate(${STICKER_ROT[i]}deg) scale(${slap})`,
                  zIndex: 10 + i,
                }}
              >
                <Sticker text={text} color={stickerColors[i]} ink={p.ink} check={check} checkColor={p.blue} />
              </div>
            );
          })}
        </div>

        {/* Stickers in flight: from Buddy's hands to their spot */}
        {props.items.map((text, i) => {
          const land = lands[i];
          const start = land - STICKER_T.fly;
          if (frame < start - 6 || frame >= land) return null;
          const t = interpolate(frame, [start, land], [0, 1], { ...clamp, easing: Easing.inOut(Easing.quad) });
          const appear = interpolate(frame, [start - 6, start], [0, 1], clamp);
          const x = interpolate(t, [0, 1], [HANDS[0], PEG.x]);
          const yLin = interpolate(t, [0, 1], [HANDS[1], STICKER_Y[i]]);
          const y = yLin - Math.sin(t * Math.PI) * 120;
          const s = interpolate(t, [0, 1], [0.32, 1.14]);
          const rot = interpolate(t, [0, 1], [18, STICKER_ROT[i]]);
          return (
            <div
              key={`f${i}`}
              style={{
                position: "absolute",
                left: x,
                top: y,
                transform: `translate(-50%, -50%) rotate(${rot}deg) scale(${s * appear})`,
                zIndex: 30,
              }}
            >
              <Sticker text={text} color={stickerColors[i]} ink={p.ink} check={0} checkColor={p.blue} />
            </div>
          );
        })}

        <Buddy
          size={BUDDY}
          body={p.white}
          eye={p.blueMascot}
          blink={blinkScale(frame, STICKER_T.blink)}
          look={{ x: lookX, y: lookY }}
          squash={squash * (0.6 + 0.4 * buddyIn)}
          style={{
            position: "absolute",
            left: BUDDY_X - BUDDY / 2,
            top: FEET_Y - BUDDY * BUDDY_RATIO + (1 - buddyIn) * 140,
            opacity: Math.min(1, buddyIn * 2),
            zIndex: 20,
          }}
        />
      </Stage>
    </SceneBg>
  );
};
