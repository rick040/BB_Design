import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { SceneBg, Stage } from "../../components/Stage";
import { Headline, Subline } from "../../components/Text";
import { clamp, pop, springs } from "../../lib/anim";
import { usePalette } from "../../lib/palette";
import { fonts } from "../../theme";
import type { VolHoofdProps } from "../schema";
import { TabWindow, type TabSpec } from "../TabWindow";
import { billTabs } from "./HookScene";

// Timeline (frames, scene-local). The full strip stays up top, small;
// below it the dropped bill lies on the "floor" and quietly runs out of time.
export const VOL_T = {
  card: 10, // the dropped bill card settles
  due: 28, // due chip lights up
  dim: 48, // card greys out: forgotten
  subline: 40,
};

export const VolScene: React.FC<{
  props: VolHoofdProps["vol"];
  tabs: VolHoofdProps["tabs"];
  bill: VolHoofdProps["bill"];
}> = ({ props, tabs, bill }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = usePalette();

  const list = billTabs(tabs).filter((t) => !t.accent);
  const all: TabSpec[] = [...list, ...tabs.extra.map((label) => ({ label, weight: 1 }))];
  const card = pop(frame, fps, VOL_T.card, springs.bouncy);
  const due = pop(frame, fps, VOL_T.due, springs.pop);
  const dim = interpolate(frame, [VOL_T.dim, VOL_T.dim + 20], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });

  return (
    <SceneBg color={p.light}>
      <Headline text={props.headline} color={p.blue} delay={4} stagger={3} />
      <Stage offsetY={-40}>
        <TabWindow tabs={all} height={300} style={{ transform: "scale(0.86)", transformOrigin: "50% 0%" }} />
        <div
          style={{
            position: "absolute",
            left: 150,
            top: 420,
            width: 780,
            height: 230,
            borderRadius: 30,
            background: p.white,
            boxShadow: "0 24px 60px rgba(0, 20, 120, 0.16)",
            transform: `translateY(${(1 - card) * -120}px) rotate(${(1 - card) * 8 - 3}deg)`,
            opacity: Math.min(1, card * 2) * (1 - 0.45 * dim),
            filter: `grayscale(${dim})`,
            fontFamily: fonts.ui,
            color: p.ink,
            padding: "34px 40px",
            boxSizing: "border-box",
          }}
        >
          <div style={{ fontSize: 30, color: p.greyText }}>{bill.sender}</div>
          <div style={{ fontSize: 64, fontWeight: 600, letterSpacing: "-0.02em", marginTop: 6 }}>{bill.amount}</div>
          <div
            style={{
              position: "absolute",
              right: 36,
              bottom: 36,
              padding: "12px 22px",
              borderRadius: 40,
              background: p.red,
              fontSize: 28,
              fontWeight: 600,
              transform: `scale(${due})`,
              transformOrigin: "100% 100%",
            }}
          >
            {bill.due}
          </div>
        </div>
      </Stage>
      <Subline text={props.subline} color={p.blue} delay={VOL_T.subline} />
    </SceneBg>
  );
};
