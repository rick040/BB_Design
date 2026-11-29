import { linearTiming, TransitionSeries } from "@remotion/transitions";
import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { SafeZones } from "../components/SafeZones";
import { AdSafeZoneProvider } from "../lib/layout";
import { PaletteProvider } from "../lib/palette";
import "../theme";
import { ballZoom } from "./ballZoom";
import { type JonglerenProps, jonglerenFrames } from "./schema";
import { CtaScene } from "./scenes/CtaScene";
import { BALL, EXTRA_TOP, JuggleScene } from "./scenes/JuggleScene";
import { extraSlot, RackScene } from "./scenes/RackScene";

// Campagne "Rustig op tijd" · G8 "Jongleren" (koud)
export const JonglerenAd: React.FC<JonglerenProps> = (props) => {
  const f = jonglerenFrames(props.timing);
  // The zoom eases itself (see ballZoom.tsx), so the timing is linear.
  const timing = linearTiming({ durationInFrames: f.transition });
  const c = props.colors;
  const slot = extraSlot(props.balls, props.extra);

  return (
    <PaletteProvider colors={c}>
      <AdSafeZoneProvider enabled={props.adSafeZone}>
        <AbsoluteFill style={{ background: c.blue }}>
          <TransitionSeries>
            <TransitionSeries.Sequence durationInFrames={f.juggle} name="1+2 · Jongleren, één bal te veel">
              <JuggleScene
                props={props.juggle}
                balls={props.balls}
                extra={props.extra}
                extraAt={f.extraAt}
                teal={c.teal}
                hand={c.hand}
                accent={c.alert}
              />
            </TransitionSeries.Sequence>
            {/* The camera dives into the yellow ball that hangs at the top */}
            <TransitionSeries.Transition
              presentation={ballZoom({ stageX: EXTRA_TOP.x, stageY: EXTRA_TOP.y, radius: BALL / 2, rim: c.alert, bg: c.blue })}
              timing={timing}
            />
            <TransitionSeries.Sequence durationInFrames={f.rack} name="3 · Buddy vangt, legt ze in het rek">
              <RackScene
                props={props.rack}
                balls={props.balls}
                extra={props.extra}
                teal={c.teal}
                hand={c.hand}
                accent={c.alert}
              />
            </TransitionSeries.Sequence>
            {/* ...and once more into the yellow ball, now in the agenda */}
            <TransitionSeries.Transition
              presentation={ballZoom({ stageX: slot.x, stageY: slot.y, radius: slot.r, rim: c.alert, bg: c.blue })}
              timing={timing}
            />
            <TransitionSeries.Sequence durationInFrames={f.cta} name="4 · CTA">
              <CtaScene props={props.cta} hand={c.hand} />
            </TransitionSeries.Sequence>
          </TransitionSeries>

          {props.music ? <Audio src={staticFile(props.music)} volume={props.musicVolume} /> : null}
          {props.showSafeZones ? <SafeZones /> : null}
        </AbsoluteFill>
      </AdSafeZoneProvider>
    </PaletteProvider>
  );
};
