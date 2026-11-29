import { linearTiming, TransitionSeries } from "@remotion/transitions";
import React from "react";
import { AbsoluteFill, Audio, Easing, staticFile, useVideoConfig } from "remotion";
import { SafeZones } from "../components/SafeZones";
import { AdSafeZoneProvider } from "../lib/layout";
import { PaletteProvider } from "../lib/palette";
import "../theme";
import { BridgeScene } from "./BridgeScene";
import { plankDrop } from "./plankDrop";
import { type DeBrugProps, deBrugFrames } from "./schema";
import { CtaScene } from "./scenes/CtaScene";

// Campagne "Rustig op tijd" · C2 "De brug" (organisch, LinkedIn en presentatie)
export const DeBrugAd: React.FC<DeBrugProps> = (props) => {
  const f = deBrugFrames(props.timing);
  const { width, height } = useVideoConfig();
  const c = props.colors;
  const timing = linearTiming({ durationInFrames: f.transition, easing: Easing.inOut(Easing.sin) });

  return (
    <PaletteProvider colors={c}>
      <AdSafeZoneProvider enabled={props.adSafeZone}>
        <AbsoluteFill style={{ background: c.light }}>
          <TransitionSeries>
            <TransitionSeries.Sequence durationInFrames={f.bridge} name="1 tot 3 · De brug (één camerabeweging)">
              <BridgeScene durationInFrames={f.bridge} copy={props.bridge} figureColor={c.figure} />
            </TransitionSeries.Sequence>
            {/* The end card is laid down plank by plank */}
            <TransitionSeries.Transition presentation={plankDrop({ width, height, seam: c.softBlue })} timing={timing} />
            <TransitionSeries.Sequence durationInFrames={f.cta} name="4 · Nazorg die doorloopt + CTA">
              <CtaScene props={props.cta} figure={c.figure} />
            </TransitionSeries.Sequence>
          </TransitionSeries>

          {props.music ? <Audio src={staticFile(props.music)} volume={props.musicVolume} /> : null}
          {props.showSafeZones ? <SafeZones /> : null}
        </AbsoluteFill>
      </AdSafeZoneProvider>
    </PaletteProvider>
  );
};
