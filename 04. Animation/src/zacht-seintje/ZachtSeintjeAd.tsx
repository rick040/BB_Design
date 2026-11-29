import { linearTiming, TransitionSeries } from "@remotion/transitions";
import React from "react";
import { AbsoluteFill, Audio, Easing, staticFile } from "remotion";
import { SafeZones } from "../components/SafeZones";
import { AdSafeZoneProvider } from "../lib/layout";
import { PaletteProvider } from "../lib/palette";
import "../theme";
import { type ZachtSeintjeProps, zachtSeintjeFrames } from "./schema";
import { RingScene } from "./scenes/RingScene";
import { SMALL_BELL, WhisperScene } from "./scenes/WhisperScene";
import { waveShrink } from "./waveShrink";

// Campagne "Rustig op tijd" · G9 "Zacht seintje" (koud)
export const ZachtSeintjeAd: React.FC<ZachtSeintjeProps> = (props) => {
  const f = zachtSeintjeFrames(props.timing);
  // Even pace (no spring): the wave must be readable while it shrinks.
  const timing = linearTiming({
    durationInFrames: f.transition,
    easing: Easing.inOut(Easing.quad),
  });
  const c = props.colors;

  return (
    <PaletteProvider colors={c}>
      <AdSafeZoneProvider enabled={props.adSafeZone}>
        <AbsoluteFill style={{ background: c.blue }}>
          <TransitionSeries>
            <TransitionSeries.Sequence durationInFrames={f.ring} name="1+2 · De grote bel schreeuwt, bevriest">
              <RingScene props={props.ring} harderAt={f.harderAt} freezeAt={f.freezeAt} />
            </TransitionSeries.Sequence>
            {/* The sound wave calms down and shrinks into Buddy's small bell */}
            <TransitionSeries.Transition
              presentation={waveShrink({ stageX: SMALL_BELL.x, stageY: SMALL_BELL.y })}
              timing={timing}
            />
            <TransitionSeries.Sequence durationInFrames={f.calm} name="3+4 · Buddy fluistert, seintje, CTA">
              <WhisperScene whisper={props.whisper} notify={props.notify} cta={props.cta} ctaAt={f.ctaAt} />
            </TransitionSeries.Sequence>
          </TransitionSeries>

          {props.music ? <Audio src={staticFile(props.music)} volume={props.musicVolume} /> : null}
          {props.showSafeZones ? <SafeZones /> : null}
        </AbsoluteFill>
      </AdSafeZoneProvider>
    </PaletteProvider>
  );
};
