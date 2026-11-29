import { linearTiming, TransitionSeries } from "@remotion/transitions";
import React from "react";
import { AbsoluteFill, Audio, Easing, staticFile, useVideoConfig } from "remotion";
import { SafeZones } from "../components/SafeZones";
import { AdSafeZoneProvider } from "../lib/layout";
import { PaletteProvider } from "../lib/palette";
import "../theme";
import { type PlantjeProps, plantjeFrames } from "./schema";
import { CtaScene } from "./scenes/CtaScene";
import { GrowScene } from "./scenes/GrowScene";
import { ShotScene } from "./scenes/ShotScene";
import { windowLight } from "./windowLight";

// Campagne "Rustig op tijd" · G6 "Het plantje" (organisch, ook koud te testen)
export const PlantjeAd: React.FC<PlantjeProps> = (props) => {
  const f = plantjeFrames(props.timing);
  const { width, height } = useVideoConfig();
  // Linear timing with a soft in-out: the light should fill the frame calmly.
  const timing = linearTiming({ durationInFrames: f.transition, easing: Easing.inOut(Easing.sin) });
  const c = props.colors;
  const plant = { leaf: c.leaf, leafDark: c.leafDark, soil: c.soil, accent: c.alert };

  return (
    <PaletteProvider colors={c}>
      <AdSafeZoneProvider enabled={props.adSafeZone}>
        <AbsoluteFill style={{ background: c.blue }}>
          <TransitionSeries>
            <TransitionSeries.Sequence durationInFrames={f.shot} name="1+2 · Stekje, de maanden gaan voorbij">
              <ShotScene
                hook={props.hook}
                calendar={props.calendar}
                firstMonthAt={f.firstMonthAt}
                monthEvery={f.monthEvery}
                {...plant}
              />
            </TransitionSeries.Sequence>
            {/* Sunlight through a window with four panes fills the frame */}
            <TransitionSeries.Transition presentation={windowLight({ width, height, rim: c.alert })} timing={timing} />
            <TransitionSeries.Sequence durationInFrames={f.grow} name="3 · Buddy geeft water">
              <GrowScene props={props.grow} calendar={props.calendar} {...plant} />
            </TransitionSeries.Sequence>
            <TransitionSeries.Transition
              presentation={windowLight({ width, height, fromRight: true, rim: c.softBlue })}
              timing={timing}
            />
            <TransitionSeries.Sequence durationInFrames={f.cta} name="4 · CTA">
              <CtaScene props={props.cta} {...plant} />
            </TransitionSeries.Sequence>
          </TransitionSeries>

          {props.music ? <Audio src={staticFile(props.music)} volume={props.musicVolume} /> : null}
          {props.showSafeZones ? <SafeZones /> : null}
        </AbsoluteFill>
      </AdSafeZoneProvider>
    </PaletteProvider>
  );
};
