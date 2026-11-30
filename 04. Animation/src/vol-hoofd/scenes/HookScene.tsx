import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { SceneBg, Stage } from "../../components/Stage";
import { Headline, Subline } from "../../components/Text";
import { clamp, pop, springs } from "../../lib/anim";
import { usePalette } from "../../lib/palette";
import type { VolHoofdProps } from "../schema";
import { Skeleton, type TabSpec, TabWindow } from "../TabWindow";

// Timeline (frames, scene-local).
export const HOOK_T = {
  firstExtra: 8, // new tabs keep opening from here
  extraStagger: 6, // one new tab every 6 frames
  drop: 70, // the bill tab is squeezed out and falls
  dropLen: 22,
  subline: 80, // "Eentje valt er altijd af."
};

export const billTabs = (tabs: VolHoofdProps["tabs"]): TabSpec[] => {
  const start = tabs.start.map((label) => ({ label, weight: 1 }) as TabSpec);
  start.splice(tabs.billIndex, 0, { label: tabs.bill, weight: 1, accent: true });
  start[0] = { ...start[0], active: true };
  return start;
};

export const HookScene: React.FC<{ props: VolHoofdProps["hook"]; tabs: VolHoofdProps["tabs"] }> = ({
  props,
  tabs,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = usePalette();

  const list = billTabs(tabs);
  const extra = tabs.extra.map((label, i) => {
    const w = pop(frame, fps, HOOK_T.firstExtra + i * HOOK_T.extraStagger, springs.smooth);
    return { label, weight: w } as TabSpec;
  });
  const billIdx = tabs.billIndex;
  const d = interpolate(frame, [HOOK_T.drop, HOOK_T.drop + HOOK_T.dropLen], [0, 1], {
    ...clamp,
    easing: Easing.in(Easing.quad),
  });
  // The gap closes as the tab falls.
  list[billIdx] = { ...list[billIdx], weight: 1 - interpolate(frame, [HOOK_T.drop, HOOK_T.drop + 10], [0, 1], clamp), drop: 0 };
  const all = [...list, ...extra];

  // The falling copy of the bill tab, drawn on its own so it keeps its size.
  const fallY = d * 760;
  const fallX = 260 + d * 60;
  const fallOpacity = interpolate(frame, [HOOK_T.drop + HOOK_T.dropLen - 6, HOOK_T.drop + HOOK_T.dropLen], [1, 0], clamp);

  return (
    <SceneBg color={p.light}>
      <Headline text={props.headline} color={p.blue} delay={-24} stagger={3} />
      <Stage offsetY={-30}>
        <TabWindow tabs={all}>
          <Skeleton rows={[620, 760, 540, 700, 480]} />
        </TabWindow>
        {frame >= HOOK_T.drop ? (
          <div
            style={{
              position: "absolute",
              left: fallX,
              top: 40 + 26 + fallY,
              width: 330,
              height: 70,
              borderRadius: "18px 18px 0 0",
              background: "#fff6d6",
              borderTop: `6px solid ${p.red}`,
              boxSizing: "border-box",
              display: "flex",
              alignItems: "center",
              padding: "0 18px",
              fontFamily: "'Geist', system-ui, sans-serif",
              fontSize: 26,
              fontWeight: 600,
              color: p.ink,
              whiteSpace: "nowrap",
              overflow: "hidden",
              transform: `rotate(${d * 24}deg)`,
              opacity: fallOpacity,
              boxShadow: "0 16px 40px rgba(0, 20, 120, 0.2)",
              zIndex: 10,
            }}
          >
            {tabs.bill}
          </div>
        ) : null}
      </Stage>
      <Subline text={props.subline} color={p.blue} delay={HOOK_T.subline} />
    </SceneBg>
  );
};
