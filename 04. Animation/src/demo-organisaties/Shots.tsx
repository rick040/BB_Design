import React from "react";
import { interpolate, Sequence, useCurrentFrame } from "remotion";
import { BridgeScene } from "../de-brug";
import { TurnScene } from "../draaiknop/scenes/TurnScene";
import { defaultDraaiknopProps } from "../draaiknop/schema";
import { clamp } from "../lib/anim";
import { usePalette } from "../lib/palette";
import { ProefScene } from "../samen-instellen/scenes/ProefScene";
import { SetupScene } from "../samen-instellen/scenes/SetupScene";
import { CatchScene } from "../vliegtuigje/scenes/CatchScene";
import { NotifyScene } from "../vliegtuigje/scenes/NotifyScene";
import { PhoneScene } from "../vliegtuigje/scenes/PhoneScene";
import type { Box, DemoLayout } from "./layout";
import type { DemoProps } from "./schema";
import { PilotScene } from "./scenes/PilotScene";
import { PrivacyScene } from "./scenes/PrivacyScene";
import type { DemoTimeline, Shot, ShotKind } from "./timeline";
import { cropFor, TALL, VirtualCanvas } from "./VirtualCanvas";

// The frame on the right (16:9) or in the middle (9:16) in which the reused
// scenes play. Each shot is drawn on a virtual screen (see VirtualCanvas):
// the C2 bridge on a 16:9 screen, the stage scenes on a tall screen, cropped
// around their 1080 × 900 stage. Inside a chapter, shots crossfade.

/** The C2 bridge in its 16:9 layout (whole bridge, agenda card on the right). */
const BRIDGE_SCREEN = { w: 1920, h: 1260 };

/** Crop height (stage px) and centre per shot and format. */
const CROPS: Record<ShotKind, { wide: [number, number, number]; tall: [number, number, number] }> = {
  // [height, cx, cy]
  bridge: { wide: [0, 0, 0], tall: [0, 0, 0] },
  phone: { wide: [1010, 540, 500], tall: [960, 540, 470] },
  catch: { wide: [960, 540, 450], tall: [930, 540, 450] },
  turn: { wide: [960, 540, 440], tall: [930, 540, 440] },
  notify: { wide: [960, 540, 450], tall: [930, 540, 440] },
  privacy: { wide: [880, 540, 445], tall: [900, 540, 445] },
  setup: { wide: [960, 540, 450], tall: [930, 540, 450] },
  proef: { wide: [960, 540, 450], tall: [930, 540, 450] },
  pilot: { wide: [960, 540, 470], tall: [930, 540, 470] },
};

const ShotContent: React.FC<{ shot: Shot; props: DemoProps; tl: DemoTimeline }> = ({ shot, props, tl }) => {
  const g10 = props.g10;
  const c1 = props.c1;
  switch (shot.kind) {
    case "bridge":
      return <BridgeScene durationInFrames={shot.dur} copy={props.bridge} showHeadlines={false} />;
    case "phone":
      return (
        <PhoneScene
          bill={g10.bill}
          mail={{ ...g10.mail, headline: "" }}
          forward={{ ...g10.forward, headline: "" }}
          forwardAt={tl.forwardAt}
        />
      );
    case "catch":
      return <CatchScene props={{ ...g10.agenda, headline: "" }} bill={g10.bill} />;
    case "turn":
      return (
        <TurnScene
          props={{
            ...defaultDraaiknopProps,
            hook: { headline: "" },
            dial: props.g2.dial,
            agenda: props.g2.agenda,
          }}
        />
      );
    case "notify":
      return <NotifyScene props={{ ...g10.notify, headline: "" }} bill={g10.bill} />;
    case "privacy":
      return <PrivacyScene privacy={props.privacy} />;
    case "setup":
      return (
        <SetupScene
          setup={{ ...c1.setup, headline: "" }}
          coffee={c1.coffee}
          firstStep={tl.firstStep}
          stepGap={tl.stepGap}
        />
      );
    case "proef":
      return <ProefScene proef={{ ...c1.proef, headline: "" }} notify={c1.notify} coffee={c1.coffee} />;
    case "pilot":
      return <PilotScene pilot={props.pilot} />;
  }
};

const ShotView: React.FC<{ shot: Shot; props: DemoProps; tl: DemoTimeline; box: Box; wide: boolean }> = ({
  shot,
  props,
  tl,
  box,
  wide,
}) => {
  const frame = useCurrentFrame();
  const local = frame - shot.from;
  const opacity = shot.fadeIn ? interpolate(local, [0, tl.xf], [0, 1], clamp) : 1;
  let vw = TALL.w;
  let vh = TALL.h;
  let crop: Box;
  if (shot.kind === "bridge") {
    vw = BRIDGE_SCREEN.w;
    vh = BRIDGE_SCREEN.h;
    crop = { x: 0, y: 0, w: vw, h: vh };
  } else {
    const [h, cx, cy] = CROPS[shot.kind][wide ? "wide" : "tall"];
    crop = cropFor(box, h, cx, cy);
  }
  return (
    <Sequence from={shot.from} durationInFrames={shot.dur} layout="none" name={`${shot.chapter + 1} · ${shot.kind}`}>
      <div style={{ position: "absolute", inset: 0, opacity }}>
        <VirtualCanvas box={box} vw={vw} vh={vh} crop={crop} durationInFrames={shot.dur}>
          <ShotContent shot={shot} props={props} tl={tl} />
        </VirtualCanvas>
      </div>
    </Sequence>
  );
};

export const Shots: React.FC<{ props: DemoProps; tl: DemoTimeline; L: DemoLayout }> = ({ props, tl, L }) => {
  const p = usePalette();
  const { box } = L;
  return (
    <div
      style={{
        position: "absolute",
        left: box.x,
        top: box.y,
        width: box.w,
        height: box.h,
        borderRadius: L.boxRadius,
        overflow: "hidden",
        background: p.light,
        boxShadow: "0 0 0 3px #e3e9ff, 0 24px 70px rgba(1, 40, 160, 0.12)",
        // Keeps the rounded clip on transformed children in Chrome.
        isolation: "isolate",
      }}
    >
      {tl.shots.map((s, i) => (
        <ShotView key={i} shot={s} props={props} tl={tl} box={box} wide={L.wide} />
      ))}
    </div>
  );
};
