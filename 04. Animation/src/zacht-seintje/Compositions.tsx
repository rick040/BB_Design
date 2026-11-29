import React from "react";
import { type CalculateMetadataFunction, Composition, Folder } from "remotion";
import {
  defaultZachtSeintjeProps,
  FPS,
  type ZachtSeintjeProps,
  zachtSeintjeSchema,
  zachtSeintjeTotal,
} from "./schema";
import { ZachtSeintjeAd } from "./ZachtSeintjeAd";

// Campagne "Rustig op tijd" · G9 "Zacht seintje" (koud). Reel 9:16 + Feed 4:5.

const metadata: CalculateMetadataFunction<ZachtSeintjeProps> = ({ props }) => ({
  durationInFrames: zachtSeintjeTotal(props.timing),
});

export const G9Compositions: React.FC = () => (
  <Folder name="Rustig-G9-ZachtSeintje">
    <Composition
      id="BB-G9ZachtSeintje-Reel"
      component={ZachtSeintjeAd}
      schema={zachtSeintjeSchema}
      defaultProps={defaultZachtSeintjeProps}
      calculateMetadata={metadata}
      durationInFrames={zachtSeintjeTotal(defaultZachtSeintjeProps.timing)}
      fps={FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="BB-G9ZachtSeintje-Feed"
      component={ZachtSeintjeAd}
      schema={zachtSeintjeSchema}
      defaultProps={defaultZachtSeintjeProps}
      calculateMetadata={metadata}
      durationInFrames={zachtSeintjeTotal(defaultZachtSeintjeProps.timing)}
      fps={FPS}
      width={1080}
      height={1350}
    />
  </Folder>
);
