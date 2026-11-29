import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { SafeZones } from "../components/SafeZones";
import { Wordmark } from "../components/Wordmark";
import { AdSafeZoneProvider } from "../lib/layout";
import { PaletteProvider } from "../lib/palette";
import "../theme";
import { ChapterPanel } from "./ChapterPanel";
import { useDemoLayout } from "./layout";
import type { DemoProps } from "./schema";
import { Shots } from "./Shots";
import { Subtitles } from "./Subtitles";
import { demoTimeline } from "./timeline";

// Campagne "Rustig op tijd" · C3 "Demo voor organisaties" (mail en one-pager).
// 16:9 is the main format; 9:16 for a phone. Layers, bottom to top: light
// background, the picture frame with the reused scenes, the blue chapter
// panel (side bar / band, and the chapter cards), subtitles.
export const DemoAd: React.FC<DemoProps> = (props) => {
  const tl = demoTimeline(props.timing);
  const L = useDemoLayout(props.adSafeZone);
  const c = props.colors;

  return (
    <PaletteProvider colors={c}>
      <AdSafeZoneProvider enabled={props.adSafeZone}>
        <AbsoluteFill style={{ background: c.light, overflow: "hidden" }}>
          <Shots props={props} tl={tl} L={L} />
          {!L.wide ? (
            // 9:16: quiet wordmark in the part Instagram covers (not important).
            <div style={{ position: "absolute", left: 0, right: 0, top: 1700, display: "flex", justifyContent: "center", opacity: 0.6 }}>
              <Wordmark size={64} betaal={c.softBlue} buddy={c.blue} />
            </div>
          ) : null}
          <ChapterPanel props={props} tl={tl} L={L} />
          <Subtitles cues={props.subtitles} L={L} ink={c.subtitleInk} />

          {props.music ? <Audio src={staticFile(props.music)} volume={props.musicVolume} /> : null}
          {props.showSafeZones ? <SafeZones /> : null}
        </AbsoluteFill>
      </AdSafeZoneProvider>
    </PaletteProvider>
  );
};
