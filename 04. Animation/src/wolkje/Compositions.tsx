import React from "react";
import { type CalculateMetadataFunction, Composition, Folder } from "remotion";
import { WolkjeAd } from "./WolkjeAd";
import { defaultWolkjeProps, FPS, type WolkjeProps, wolkjeSchema, wolkjeTotal } from "./schema";

// Campagne "Rustig op tijd" · G3 "Het wolkje" (koud). Reel 9:16 + Feed 4:5.
const wolkjeMetadata: CalculateMetadataFunction<WolkjeProps> = ({ props }) => ({
  durationInFrames: wolkjeTotal(props.timing),
});

export const G3Compositions: React.FC = () => (
  <Folder name="Rustig-G3-Wolkje">
    <Composition
      id="BB-G3Wolkje-Reel"
      component={WolkjeAd}
      schema={wolkjeSchema}
      defaultProps={defaultWolkjeProps}
      calculateMetadata={wolkjeMetadata}
      durationInFrames={wolkjeTotal(defaultWolkjeProps.timing)}
      fps={FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="BB-G3Wolkje-Feed"
      component={WolkjeAd}
      schema={wolkjeSchema}
      defaultProps={defaultWolkjeProps}
      calculateMetadata={wolkjeMetadata}
      durationInFrames={wolkjeTotal(defaultWolkjeProps.timing)}
      fps={FPS}
      width={1080}
      height={1350}
    />
  </Folder>
);
