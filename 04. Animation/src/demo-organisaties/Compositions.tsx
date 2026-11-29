import React from "react";
import { type CalculateMetadataFunction, Composition, Folder } from "remotion";
import { DemoAd } from "./DemoAd";
import { type DemoProps, defaultDemoProps, demoSchema, FPS } from "./schema";
import { demoTotal } from "./timeline";

// Campagne "Rustig op tijd" · C3 "Demo voor organisaties" (mail en one-pager).
// Wide 16:9 is the main format; Reel 9:16 for a phone.
const demoMetadata: CalculateMetadataFunction<DemoProps> = ({ props }) => ({
  durationInFrames: demoTotal(props.timing),
});

const FORMATS = [
  { id: "BB-C3Demo-Wide", width: 1920, height: 1080 },
  { id: "BB-C3Demo-Reel", width: 1080, height: 1920 },
] as const;

export const C3Compositions: React.FC = () => (
  <Folder name="Rustig-C3-Demo">
    {FORMATS.map((fm) => (
      <Composition
        key={fm.id}
        id={fm.id}
        component={DemoAd}
        schema={demoSchema}
        defaultProps={defaultDemoProps}
        calculateMetadata={demoMetadata}
        durationInFrames={demoTotal(defaultDemoProps.timing)}
        fps={FPS}
        width={fm.width}
        height={fm.height}
      />
    ))}
  </Folder>
);
