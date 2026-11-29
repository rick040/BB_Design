import React from "react";
import { type CalculateMetadataFunction, Composition, Folder } from "remotion";
import { SamenInstellenAd } from "./SamenInstellenAd";
import {
  defaultSamenInstellenProps,
  FPS,
  type SamenInstellenProps,
  samenInstellenSchema,
  samenInstellenTotal,
} from "./schema";

// Campagne "Rustig op tijd" · C1 "Samen instellen, één kop koffie"
// (organisch en LinkedIn): Reel 9:16, Feed 4:5 en Square 1:1 voor LinkedIn.
const samenInstellenMetadata: CalculateMetadataFunction<SamenInstellenProps> = ({ props }) => ({
  durationInFrames: samenInstellenTotal(props.timing),
});

const SIZES = [
  { id: "BB-C1SamenInstellen-Reel", width: 1080, height: 1920 },
  { id: "BB-C1SamenInstellen-Feed", width: 1080, height: 1350 },
  { id: "BB-C1SamenInstellen-Square", width: 1080, height: 1080 },
] as const;

export const C1Compositions: React.FC = () => (
  <Folder name="Rustig-C1-SamenInstellen">
    {SIZES.map((s) => (
      <Composition
        key={s.id}
        id={s.id}
        component={SamenInstellenAd}
        schema={samenInstellenSchema}
        defaultProps={defaultSamenInstellenProps}
        calculateMetadata={samenInstellenMetadata}
        durationInFrames={samenInstellenTotal(defaultSamenInstellenProps.timing)}
        fps={FPS}
        width={s.width}
        height={s.height}
      />
    ))}
  </Folder>
);
