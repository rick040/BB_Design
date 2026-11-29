import { springTiming, TransitionSeries } from "@remotion/transitions";
import React from "react";
import { AbsoluteFill, Audio, staticFile, useVideoConfig } from "remotion";
import { SafeZones } from "../components/SafeZones";
import { AdSafeZoneProvider } from "../lib/layout";
import { PaletteProvider } from "../lib/palette";
import "../theme";
import { ringFlip } from "./ringFlip";
import { type VerjaardagProps, verjaardagFrames } from "./schema";
import { CtaScene } from "./scenes/CtaScene";
import { WallScene } from "./scenes/WallScene";
import { WriteScene } from "./scenes/WriteScene";

// Campagne "Rustig op tijd" · G7 "De verjaardagskalender" (koud)
export const VerjaardagAd: React.FC<VerjaardagProps> = (props) => {
  const f = verjaardagFrames(props.timing);
  const { height } = useVideoConfig();
  const timing = springTiming({ config: { damping: 200 }, durationInFrames: f.transition, durationRestThreshold: 0.001 });
  const flip = ringFlip({ height });

  return (
    <PaletteProvider colors={props.colors}>
      <AdSafeZoneProvider enabled={props.adSafeZone}>
        <AbsoluteFill style={{ background: props.colors.blue }}>
          <TransitionSeries>
            <TransitionSeries.Sequence durationInFrames={f.calendar} name="1+2 · Verjaardagskalender">
              <WallScene props={props.calendar} lookAt={f.lookAt} />
            </TransitionSeries.Sequence>
            {/* The whole frame flips up like a calendar page on its rings */}
            <TransitionSeries.Transition presentation={flip} timing={timing} />
            <TransitionSeries.Sequence durationInFrames={f.write} name="3 · Buddy schrijft, naar je agenda">
              <WriteScene calendar={props.calendar} write={props.write} agenda={props.agenda} />
            </TransitionSeries.Sequence>
            <TransitionSeries.Transition presentation={flip} timing={timing} />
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
