import { linearTiming, TransitionSeries } from "@remotion/transitions";
import React from "react";
import { AbsoluteFill, Audio, Easing, staticFile, useVideoConfig } from "remotion";
import { SafeZones } from "../components/SafeZones";
import { AdSafeZoneProvider } from "../lib/layout";
import { PaletteProvider } from "../lib/palette";
import "../theme";
import { koffiepeil } from "./koffiepeil";
import { type SamenInstellenProps, samenInstellenFrames } from "./schema";
import { CtaScene } from "./scenes/CtaScene";
import { ProefScene } from "./scenes/ProefScene";
import { SetupScene } from "./scenes/SetupScene";

// Campagne "Rustig op tijd" · C1 "Samen instellen, één kop koffie"
// (organisch en LinkedIn; Reel 9:16, Feed 4:5, Square 1:1).
export const SamenInstellenAd: React.FC<SamenInstellenProps> = (props) => {
  const f = samenInstellenFrames(props.timing);
  const { width, height } = useVideoConfig();
  // Even pace, so the sinking coffee surface is visible all the way down.
  const timing = linearTiming({ durationInFrames: f.transition, easing: Easing.inOut(Easing.sin) });
  const c = props.colors;
  const k = props.coffee;

  return (
    <PaletteProvider colors={c}>
      <AdSafeZoneProvider enabled={props.adSafeZone}>
        <AbsoluteFill style={{ background: c.blue }}>
          <TransitionSeries>
            <TransitionSeries.Sequence durationInFrames={f.setup} name="1+2 · Tafel, koffie, drie stappen">
              <SetupScene setup={props.setup} coffee={k} firstStep={f.firstStep} stepGap={f.stepGap} />
            </TransitionSeries.Sequence>
            {/* The coffee level sinks through the whole frame */}
            <TransitionSeries.Transition
              presentation={koffiepeil({ width, height, coffee: k.coffee, crema: k.crema })}
              timing={timing}
            />
            <TransitionSeries.Sequence durationInFrames={f.proef} name="3 · Proefrekening, agenda, seintje">
              <ProefScene proef={props.proef} notify={props.notify} coffee={k} />
            </TransitionSeries.Sequence>
            <TransitionSeries.Transition
              presentation={koffiepeil({ width, height, coffee: k.coffee, crema: k.crema })}
              timing={timing}
            />
            <TransitionSeries.Sequence durationInFrames={f.cta} name="4 · CTA">
              <CtaScene cta={props.cta} coffee={k} />
            </TransitionSeries.Sequence>
          </TransitionSeries>

          {props.music ? <Audio src={staticFile(props.music)} volume={props.musicVolume} /> : null}
          {props.showSafeZones ? <SafeZones /> : null}
        </AbsoluteFill>
      </AdSafeZoneProvider>
    </PaletteProvider>
  );
};
