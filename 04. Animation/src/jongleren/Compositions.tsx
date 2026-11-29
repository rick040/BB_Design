import React from "react";
import { type CalculateMetadataFunction, Composition, Folder } from "remotion";
import { JonglerenAd } from "./JonglerenAd";
import { defaultJonglerenProps, FPS, type JonglerenProps, jonglerenSchema, jonglerenTotal } from "./schema";

// Campagne "Rustig op tijd" · G8 "Jongleren" (koud). Reel 9:16 + Feed 4:5.

const metadata: CalculateMetadataFunction<JonglerenProps> = ({ props }) => ({
  durationInFrames: jonglerenTotal(props.timing),
});

export const G8Compositions: React.FC = () => (
  <Folder name="Rustig-G8-Jongleren">
    <Composition
      id="BB-G8Jongleren-Reel"
      component={JonglerenAd}
      schema={jonglerenSchema}
      defaultProps={defaultJonglerenProps}
      calculateMetadata={metadata}
      durationInFrames={jonglerenTotal(defaultJonglerenProps.timing)}
      fps={FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="BB-G8Jongleren-Feed"
      component={JonglerenAd}
      schema={jonglerenSchema}
      defaultProps={defaultJonglerenProps}
      calculateMetadata={metadata}
      durationInFrames={jonglerenTotal(defaultJonglerenProps.timing)}
      fps={FPS}
      width={1080}
      height={1350}
    />
  </Folder>
);
