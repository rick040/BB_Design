import { springTiming, TransitionSeries } from "@remotion/transitions";
import React from "react";
import { AbsoluteFill, Audio, staticFile, useVideoConfig } from "remotion";
import { CalendarScene } from "../achteraf-bf/scenes/CalendarScene";
import { ForwardScene } from "../achteraf-bf/scenes/ForwardScene";
import { SafeZones } from "../components/SafeZones";
import { blinds } from "../lib/blinds";
import { AdSafeZoneProvider } from "../lib/layout";
import { PaletteProvider } from "../lib/palette";
import { rollCut } from "../lib/rollCut";
import { CtaScene as OfferCta } from "../maand-gratis/scenes/CtaScene";
import "../theme";
import { GrowScene } from "../twaalf-52/scenes/GrowScene";
import { HookScene } from "../twaalf-52/scenes/HookScene";
import { LetterScene } from "../twaalf-52/scenes/LetterScene";
import { RewindScene } from "../twaalf-52/scenes/RewindScene";
import { type Gm1Props, type Gm2Props, gm1Frames, gm2Frames } from "./schema";

// GM1: K2 scenes 1-4, then the M1 offer ending.
export const Gm1Ad: React.FC<Gm1Props> = (props) => {
  const f = gm1Frames(props.timing);
  const { height } = useVideoConfig();
  const timing = springTiming({ config: { damping: 200 }, durationInFrames: f.transition, durationRestThreshold: 0.001 });
  const up = rollCut({ direction: "up", size: height, blur: 10 });
  const down = rollCut({ direction: "down", size: height, blur: 10 });
  return (
    <PaletteProvider colors={props.colors}>
      <AdSafeZoneProvider enabled={props.adSafeZone}>
        <AbsoluteFill style={{ background: props.colors.blue }}>
          <TransitionSeries>
            <TransitionSeries.Sequence durationInFrames={f.hook} name="1 · Vergeten">
              <HookScene props={props.hook} bill={props.bill} amounts={props.amounts} />
            </TransitionSeries.Sequence>
            <TransitionSeries.Transition presentation={up} timing={timing} />
            <TransitionSeries.Sequence durationInFrames={f.letter} name="2 · Aanmaning">
              <LetterScene props={props.letter} />
            </TransitionSeries.Sequence>
            <TransitionSeries.Transition presentation={up} timing={timing} />
            <TransitionSeries.Sequence durationInFrames={f.grow} name="3 · €12 wordt €52">
              <GrowScene props={props.grow} amounts={props.amounts} />
            </TransitionSeries.Sequence>
            <TransitionSeries.Transition presentation={down} timing={timing} />
            <TransitionSeries.Sequence durationInFrames={f.rewind} name="4 · Terugspoelen">
              <RewindScene props={props.rewind} bill={props.bill} amounts={props.amounts} />
            </TransitionSeries.Sequence>
            <TransitionSeries.Transition presentation={up} timing={timing} />
            <TransitionSeries.Sequence durationInFrames={f.cta} name="5 · Aanbod">
              <OfferCta props={props.cta} />
            </TransitionSeries.Sequence>
          </TransitionSeries>
          {props.music ? <Audio src={staticFile(props.music)} volume={props.musicVolume} /> : null}
          {props.showSafeZones ? <SafeZones /> : null}
        </AbsoluteFill>
      </AdSafeZoneProvider>
    </PaletteProvider>
  );
};

// GM2: K1 scenes (December bought, January to pay), then the M1 offer ending.
export const Gm2Ad: React.FC<Gm2Props> = (props) => {
  const f = gm2Frames(props.timing);
  const { width, height } = useVideoConfig();
  const timing = springTiming({ config: { damping: 200 }, durationInFrames: f.transition, durationRestThreshold: 0.001 });
  return (
    <PaletteProvider colors={props.colors}>
      <AdSafeZoneProvider enabled={props.adSafeZone}>
        <AbsoluteFill style={{ background: props.colors.blue }}>
          <TransitionSeries>
            <TransitionSeries.Sequence durationInFrames={f.calendar} name="1+2 · December, januari">
              <CalendarScene props={props.calendar} spreadAt={f.spreadAt} />
            </TransitionSeries.Sequence>
            <TransitionSeries.Transition presentation={blinds({ count: 9, axis: "rows", size: height })} timing={timing} />
            <TransitionSeries.Sequence durationInFrames={f.forward} name="3 · Doorsturen">
              <ForwardScene props={props.forward} calendar={props.calendar} />
            </TransitionSeries.Sequence>
            <TransitionSeries.Transition presentation={blinds({ count: 7, axis: "columns", size: width })} timing={timing} />
            <TransitionSeries.Sequence durationInFrames={f.cta} name="4 · Aanbod">
              <OfferCta props={props.cta} />
            </TransitionSeries.Sequence>
          </TransitionSeries>
          {props.music ? <Audio src={staticFile(props.music)} volume={props.musicVolume} /> : null}
          {props.showSafeZones ? <SafeZones /> : null}
        </AbsoluteFill>
      </AdSafeZoneProvider>
    </PaletteProvider>
  );
};
