import React from "react";
import { type CalculateMetadataFunction, Composition, Folder } from "remotion";
import { NaviAd } from "./NaviAd";
import { defaultNaviProps, FPS, type NaviProps, naviSchema, naviTotal } from "./schema";

// Campagne "Rustig op tijd" · G1 "Jij rijdt, Buddy kijkt vooruit" (koud).
const naviMetadata: CalculateMetadataFunction<NaviProps> = ({ props }) => ({
  durationInFrames: naviTotal(props.timing),
});

export const G1Compositions: React.FC = () => (
  <Folder name="Rustig-G1-Navi">
    <Composition
      id="BB-G1Navi-Reel"
      component={NaviAd}
      schema={naviSchema}
      defaultProps={defaultNaviProps}
      calculateMetadata={naviMetadata}
      durationInFrames={naviTotal(defaultNaviProps.timing)}
      fps={FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="BB-G1Navi-Feed"
      component={NaviAd}
      schema={naviSchema}
      defaultProps={defaultNaviProps}
      calculateMetadata={naviMetadata}
      durationInFrames={naviTotal(defaultNaviProps.timing)}
      fps={FPS}
      width={1080}
      height={1350}
    />
  </Folder>
);
