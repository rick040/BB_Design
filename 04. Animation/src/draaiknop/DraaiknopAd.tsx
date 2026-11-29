import { springTiming, TransitionSeries } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { SafeZones } from "../components/SafeZones";
import { AdSafeZoneProvider } from "../lib/layout";
import { PaletteProvider } from "../lib/palette";
import "../theme";
import { knurlIris } from "./knurlIris";
import { type DraaiknopProps, draaiknopFrames, KNOB } from "./schema";
import { CtaScene } from "./scenes/CtaScene";
import { HookScene } from "./scenes/HookScene";
import { NotifyScene } from "./scenes/NotifyScene";
import { TurnScene } from "./scenes/TurnScene";

// Campagne "Rustig op tijd" · G2 "Zo vroeg als jij wilt" (warm)
export const DraaiknopAd: React.FC<DraaiknopProps> = (props) => {
  const f = draaiknopFrames(props.timing);
  const timing = springTiming({
    config: { damping: 200 },
    durationInFrames: f.transition,
    durationRestThreshold: 0.001,
  });
  const knurl = knurlIris({ stageX: KNOB.x, stageY: KNOB.y });

  return (
    <PaletteProvider colors={props.colors}>
      <AdSafeZoneProvider enabled={props.adSafeZone}>
        <AbsoluteFill style={{ background: props.colors.blue }}>
          <TransitionSeries>
            <TransitionSeries.Sequence durationInFrames={f.hook} name="1 · Hoe vroeg?">
              <HookScene props={props} />
            </TransitionSeries.Sequence>
            {/* Opens from the knob, ribbed and turning */}
            <TransitionSeries.Transition presentation={knurl} timing={timing} />
            <TransitionSeries.Sequence durationInFrames={f.turn} name="2 · Buddy draait">
              <TurnScene props={props} />
            </TransitionSeries.Sequence>
            <TransitionSeries.Transition presentation={knurl} timing={timing} />
            <TransitionSeries.Sequence durationInFrames={f.notify} name="3 · Seintje">
              <NotifyScene props={props.notify} dueDay={props.agenda.dueDay} />
            </TransitionSeries.Sequence>
            <TransitionSeries.Transition presentation={slide({ direction: "from-bottom" })} timing={timing} />
            <TransitionSeries.Sequence durationInFrames={f.cta} name="4 · CTA">
              <CtaScene props={props.cta} />
            </TransitionSeries.Sequence>
          </TransitionSeries>

          {props.music ? <Audio src={staticFile(props.music)} volume={props.musicVolume} /> : null}
          {props.showSafeZones ? <SafeZones /> : null}
        </AbsoluteFill>
      </AdSafeZoneProvider>
    </PaletteProvider>
  );
};
