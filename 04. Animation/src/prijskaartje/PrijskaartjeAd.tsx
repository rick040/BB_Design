import { linearTiming, TransitionSeries } from "@remotion/transitions";
import React from "react";
import { AbsoluteFill, Audio, staticFile, useVideoConfig } from "remotion";
import { SafeZones } from "../components/SafeZones";
import { AdSafeZoneProvider } from "../lib/layout";
import { PaletteProvider } from "../lib/palette";
import "../theme";
import { type PrijskaartjeProps, prijskaartjeFrames } from "./schema";
import { CtaScene } from "./scenes/CtaScene";
import { StickerScene } from "./scenes/StickerScene";
import { TagScene } from "./scenes/TagScene";
import { tagFlip } from "./tagFlip";

// Campagne "Rustig op tijd" · G4 "Gewoon duidelijk" (prijskaartje, warm)
export const PrijskaartjeAd: React.FC<PrijskaartjeProps> = (props) => {
  const f = prijskaartjeFrames(props.timing);
  const { width, height } = useVideoConfig();
  // The tag-flip eases its own phases, so the clock runs linearly.
  const timing = linearTiming({ durationInFrames: f.transition });
  const c = props.colors;

  return (
    <PaletteProvider colors={c}>
      <AdSafeZoneProvider enabled={props.adSafeZone}>
        <AbsoluteFill style={{ background: c.blue }}>
          <TransitionSeries>
            <TransitionSeries.Sequence durationInFrames={f.tag} name="1+2 · Prijskaartje draait om">
              <TagScene props={props.tag} flipAt={f.flipAt} />
            </TransitionSeries.Sequence>
            {/* The frame becomes a tag on a string and turns: its back is the blue scene */}
            <TransitionSeries.Transition
              presentation={tagFlip({ width, height, backdrop: c.softBlue, rim: "#ffffff", string: c.blue })}
              timing={timing}
            />
            <TransitionSeries.Sequence durationInFrames={f.stickers} name="3 · Buddy plakt drie stickers">
              <StickerScene props={props.stickers} tag={props.tag} colors={c} gap={f.stickerGap} />
            </TransitionSeries.Sequence>
            <TransitionSeries.Transition
              presentation={tagFlip({ width, height, backdrop: c.softBlue, rim: "#ffffff", string: "#ffffff" })}
              timing={timing}
            />
            <TransitionSeries.Sequence durationInFrames={f.cta} name="4 · CTA, kaartje aan de knop">
              <CtaScene props={props.cta} tag={props.tag} />
            </TransitionSeries.Sequence>
          </TransitionSeries>

          {props.music ? <Audio src={staticFile(props.music)} volume={props.musicVolume} /> : null}
          {props.showSafeZones ? <SafeZones /> : null}
        </AbsoluteFill>
      </AdSafeZoneProvider>
    </PaletteProvider>
  );
};
