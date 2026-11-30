import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Buddy, BUDDY_RATIO } from "../../components/Buddy";
import { Checkmark } from "../../components/Checkmark";
import { SceneBg, Stage } from "../../components/Stage";
import { Headline, Subline } from "../../components/Text";
import { blinkScale, clamp, pop, springs } from "../../lib/anim";
import { usePalette } from "../../lib/palette";
import { fonts } from "../../theme";
import type { VolHoofdProps } from "../schema";
import { layoutTabs, Skeleton, type TabSpec, TabWindow, WIN } from "../TabWindow";
import { billTabs } from "./HookScene";

// Timeline (frames, scene-local). Buddy jumps up and closes the bill tab:
// it is safe in the agenda, so it can leave your head.
export const MINDER_T = {
  hop: 14, // Buddy jumps up to the tab
  tap: 32, // taps the ×
  close: 32, // tab closes, the rest slides together
  toast: 46, // "Staat in je agenda ✓"
  subline: 54,
  blink: 76,
  hopLen: 18,
  fallLen: 16,
};

const BUDDY = 110;
const REST = 760;
const BILL_WEIGHT = 3;

export const MinderScene: React.FC<{
  props: VolHoofdProps["minder"];
  tabs: VolHoofdProps["tabs"];
  bill: VolHoofdProps["bill"];
}> = ({ props, tabs, bill }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = usePalette();

  const close = interpolate(frame, [MINDER_T.close, MINDER_T.close + 12], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const list: TabSpec[] = billTabs(tabs).map((t) => (t.accent ? { ...t, weight: BILL_WEIGHT * (1 - close) } : t));
  const all: TabSpec[] = [...list, ...tabs.extra.map((label) => ({ label, weight: 1 }))];

  // Where the bill tab's × sits before it closes (window coords → stage).
  const stripX = 120;
  const pos = layoutTabs(
    all.map((t) => (t.accent ? { ...t, weight: BILL_WEIGHT } : t)),
    WIN.w - stripX - 24,
  );
  const bi = tabs.billIndex;
  const xX = WIN.x + stripX + pos[bi].x + pos[bi].w - 30;
  const xY = WIN.y + WIN.barH - WIN.tabH / 2;

  const up = interpolate(frame, [MINDER_T.hop, MINDER_T.hop + MINDER_T.hopLen], [0, 1], { ...clamp, easing: Easing.out(Easing.quad) });
  const down = interpolate(frame, [MINDER_T.tap, MINDER_T.tap + MINDER_T.fallLen], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  const peakFeet = xY + BUDDY * BUDDY_RATIO * 0.15;
  const feet = frame < MINDER_T.tap ? REST + (peakFeet - REST) * up : peakFeet + (REST - peakFeet) * down;
  const land = MINDER_T.tap + MINDER_T.fallLen;
  const squash =
    interpolate(frame, [MINDER_T.hop - 5, MINDER_T.hop, MINDER_T.hop + 4], [1, 0.82, 1.08], clamp) *
    (frame >= land ? interpolate(frame, [land, land + 3, land + 9], [1, 0.8, 1], clamp) : 1);
  const toast = pop(frame, fps, MINDER_T.toast, springs.pop);
  const check = interpolate(frame, [MINDER_T.toast + 6, MINDER_T.toast + 20], [0, 1], clamp);
  const happy = frame > land + 4 ? 0.2 : 1;

  return (
    <SceneBg color={p.light}>
      <Headline text={props.headline} color={p.blue} delay={-3} stagger={3} />
      <Stage offsetY={-30}>
        <TabWindow tabs={all}>
          <Skeleton rows={[620, 760, 540]} />
          <div
            style={{
              position: "absolute",
              left: 60,
              right: 60,
              top: 230,
              height: 120,
              borderRadius: 26,
              background: p.light,
              border: `2px solid ${p.grey}`,
              display: "flex",
              alignItems: "center",
              gap: 22,
              padding: "0 30px",
              boxSizing: "border-box",
              fontFamily: fonts.ui,
              fontSize: 32,
              color: p.ink,
              opacity: Math.min(1, toast * 1.5),
              transform: `translateY(${(1 - toast) * 30}px)`,
            }}
          >
            <div
              style={{
                width: 64,
                height: 64,
                borderRadius: "50%",
                background: p.blue,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flex: "0 0 auto",
              }}
            >
              <Checkmark size={40} color={p.white} progress={check} strokeWidth={14} />
            </div>
            <span>
              <b style={{ fontWeight: 600 }}>{bill.sender}</b> staat in je agenda · {bill.due.replace(/^Vervalt\s*/i, "")}
            </span>
          </div>
        </TabWindow>
        <Buddy
          size={BUDDY}
          body={p.blueMascot}
          eye={p.white}
          blink={Math.min(happy, blinkScale(frame, [MINDER_T.blink]))}
          look={frame < MINDER_T.tap ? { x: 0, y: -0.9 } : { x: 0.6, y: 0.2 }}
          squash={squash}
          style={{ position: "absolute", left: xX - BUDDY / 2, top: feet - BUDDY * BUDDY_RATIO, zIndex: 20 }}
        />
      </Stage>
      <Subline text={props.subline} color={p.blue} delay={MINDER_T.subline} />
    </SceneBg>
  );
};
