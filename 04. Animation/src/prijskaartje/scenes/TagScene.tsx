import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { SceneBg, Stage } from "../../components/Stage";
import { Headline } from "../../components/Text";
import { pop } from "../../lib/anim";
import { usePalette } from "../../lib/palette";
import { fonts } from "../../theme";
import { PriceTag, tagGeometry, TagString } from "../PriceTag";
import type { PrijskaartjeProps } from "../schema";
import { swing } from "../swing";

// Scene 1+2: one shot. A price tag dangles on a string (frame 0: already
// swinging, price in view); at `flipAt` it turns around to the weekly price.
export const TAG_T = {
  turnLen: 18, // F..F+18: half a turn (spring with a little overshoot)
};

// Stage coordinates (1080 × 900).
export const PEG = { x: 540, y: 34 };
export const TAG = { w: 640, h: 690, top: 176 };

export const TagFace: React.FC<{
  w: number;
  h: number;
  top: string;
  big: string;
  bottom: string;
  bigSize: number;
  color: string;
  ink: string;
  topSize?: number;
}> = ({ w, h, top, big, bottom, bigSize, color, ink, topSize }) => {
  const g = tagGeometry(w, h);
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top: g.holeY + g.holeR + 10,
        width: w,
        height: h - g.holeY - g.holeR - 10,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: fonts.display,
        lineHeight: 1,
        paddingBottom: 20,
        boxSizing: "border-box",
      }}
    >
      {top ? (
        <div style={{ fontSize: topSize ?? bigSize * 0.3, fontWeight: 500, color: ink, letterSpacing: "-0.02em" }}>
          {top}
        </div>
      ) : null}
      <div
        style={{
          fontSize: bigSize,
          fontWeight: 600,
          color,
          letterSpacing: "-0.05em",
          margin: `${bigSize * 0.04}px 0 ${bigSize * 0.1}px`,
        }}
      >
        {big}
      </div>
      <div style={{ fontSize: bigSize * 0.32, fontWeight: 500, color: ink, letterSpacing: "-0.02em" }}>{bottom}</div>
    </div>
  );
};

export const TagScene: React.FC<{
  props: PrijskaartjeProps["tag"];
  flipAt: number;
}> = ({ props, flipAt }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = usePalette();
  const F = flipAt;

  // Already swinging on frame 0; a small nudge when it turns.
  const angle = swing(frame, [
    { at: -14, amp: 7 },
    { at: F - 2, amp: 3 },
  ]);
  // A slight idle twist on the string before the turn, then half a turn.
  const idle = frame < F ? 14 * Math.sin(frame / 8) * Math.exp(-frame / 30) : 0;
  const turn = idle + 180 * pop(frame, fps, F, { damping: 11, stiffness: 120, mass: 0.8 });

  const g = tagGeometry(TAG.w, TAG.h);
  const tagLeft = PEG.x - TAG.w / 2;

  return (
    <SceneBg color={p.light}>
      <Headline text={props.headline} color={p.blue} delay={-24} stagger={4} />

      <Stage offsetY={0}>
        {/* Peg */}
        <div
          style={{
            position: "absolute",
            left: PEG.x - 18,
            top: PEG.y - 18,
            width: 36,
            height: 36,
            borderRadius: "50%",
            background: p.blueSoft,
            boxShadow: "inset 0 -5px 0 rgba(1,30,140,0.15)",
          }}
        />
        {/* String + tag swing around the peg */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            transform: `rotate(${angle}deg)`,
            transformOrigin: `${PEG.x}px ${PEG.y}px`,
          }}
        >
          <TagString
            x1={PEG.x}
            y1={PEG.y}
            x2={PEG.x}
            y2={TAG.top + g.holeY}
            color={p.blueMid}
          />
          <PriceTag
            w={TAG.w}
            h={TAG.h}
            turn={turn}
            paper={p.white}
            edge={p.blueSoft}
            ring={p.blueSoft}
            style={{ left: tagLeft, top: TAG.top, filter: "drop-shadow(0 22px 30px rgba(1,30,140,0.16))" }}
            front={
              <TagFace
                w={TAG.w}
                h={TAG.h}
                top=""
                big={props.price}
                bottom={props.per}
                bigSize={208}
                color={p.blue}
                ink={p.ink}
              />
            }
            back={
              <TagFace
                w={TAG.w}
                h={TAG.h}
                top={props.weekPrefix}
                big={props.weekPrice}
                bottom={props.weekPer}
                bigSize={208}
                topSize={62}
                color={p.blue}
                ink={p.ink}
              />
            }
          />
          {/* String loop over the top edge of the hole */}
          <TagString
            x1={PEG.x}
            y1={PEG.y}
            x2={PEG.x}
            y2={TAG.top + g.holeY}
            color={p.blueMid}
            width={7}
          />
        </div>
      </Stage>
    </SceneBg>
  );
};
