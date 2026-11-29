import { linearTiming, TransitionSeries } from "@remotion/transitions";
import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { SafeZones } from "../components/SafeZones";
import { AdSafeZoneProvider } from "../lib/layout";
import { PaletteProvider } from "../lib/palette";
import "../theme";
import { folderFlap } from "./folderFlap";
import { type VanafNuZelfProps, vanafNuZelfFrames } from "./schema";
import { BuddyScene } from "./scenes/BuddyScene";
import { CtaScene } from "./scenes/CtaScene";
import { folderColors, TableScene } from "./scenes/TableScene";

// Campagne "Rustig op tijd" · G11 "Vanaf nu zelf" (koud)
export const VanafNuZelfAd: React.FC<VanafNuZelfProps> = (props) => {
  const f = vanafNuZelfFrames(props.timing);
  // The folder transition eases its own phases, so the clock runs linearly.
  const timing = linearTiming({ durationInFrames: f.transition });
  const c = props.colors;
  const fc = folderColors(c.folder, c.blue);

  return (
    <PaletteProvider colors={c}>
      <AdSafeZoneProvider enabled={props.adSafeZone}>
        <AbsoluteFill style={{ background: c.blue }}>
          <TransitionSeries>
            <TransitionSeries.Sequence durationInFrames={f.table} name="1+2 · Laatste gesprek, vanaf nu zelf">
              <TableScene table={props.table} self={props.self} colors={c} selfAt={f.selfAt} />
            </TransitionSeries.Sequence>
            {/* Map-openklap: the cover swings open, the inside becomes the blue scene */}
            <TransitionSeries.Transition
              presentation={folderFlap({ mode: "open", colors: fc, label: props.table.folderLabel })}
              timing={timing}
            />
            <TransitionSeries.Sequence durationInFrames={f.buddy} name="3 · Buddy springt uit de map, agenda">
              <BuddyScene props={props.buddy} colors={c} />
            </TransitionSeries.Sequence>
            {/* Map-dichtklap: the scene shrinks into the folder, the cover closes */}
            <TransitionSeries.Transition
              presentation={folderFlap({ mode: "close", colors: fc, label: null })}
              timing={timing}
            />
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
