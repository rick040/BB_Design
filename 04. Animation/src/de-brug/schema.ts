import { zColor } from "@remotion/zod-types";
import { z } from "zod";
import { brand } from "../theme";

// Campagne "Rustig op tijd" · C2 "De brug" (organisch, LinkedIn en presentatie)
// Every field below is editable in Remotion Studio (Props panel).
// Tip: "\n" in a headline or subline forces a line break.

export const chipSchema = z.object({
  // Short name of the bill, e.g. "Huur".
  label: z.string(),
  // Day and month of the due date, shown on the chip and in the agenda row.
  day: z.string(),
  month: z.string(),
});

export const bridgeCopySchema = z.object({
  // Scene 1+2 (light): bridge with a gap, the figure hesitates.
  headline: z.string(),
  leftLabel: z.string(),
  rightLabel: z.string(),
  chips: z.array(chipSchema).length(3),
  // Scene 3 (blue): Buddy is the plank, chips land as seintjes.
  headline2: z.string(),
  subline2: z.string(),
  agendaTitle: z.string(),
  // Small text under each agenda row: the self-chosen seintje moment.
  notice: z.string(),
});

export const deBrugSchema = z.object({
  // Paid-Reels safe zone (9:16): keeps text and the CTA between y≈280 and y≈1250.
  adSafeZone: z.boolean(),
  bridge: bridgeCopySchema,
  cta: z.object({
    line: z.string(),
    button: z.string(),
  }),
  colors: z.object({
    blue: zColor(),
    light: zColor(),
    softBlue: zColor(),
    bodyOnBlue: zColor(),
    // Accent colour (yellow in this campaign: no red).
    alert: zColor(),
    // The walking figure (flat shape, no face).
    figure: zColor(),
  }),
  timing: z.object({
    // Scene 1 to 3 are one continuous camera move along the bridge.
    bridge: z.number().min(7).max(16),
    cta: z.number().min(2).max(6),
    transition: z.number().min(0.3).max(1),
  }),
  music: z.string(),
  musicVolume: z.number().min(0).max(1),
  showSafeZones: z.boolean(),
});

export type DeBrugProps = z.infer<typeof deBrugSchema>;
export type BridgeCopy = z.infer<typeof bridgeCopySchema>;

export const defaultBridgeCopy: BridgeCopy = {
  headline: "Na het traject\nbegint het zelf doen.",
  leftLabel: "Traject",
  rightLabel: "Weer zelf",
  chips: [
    { label: "Huur", day: "1", month: "jan" },
    { label: "Energie", day: "12", month: "jan" },
    { label: "Zorgverzekeraar", day: "20", month: "jan" },
  ],
  headline2: "Seintjes in de\neigen agenda.",
  subline2: "Zonder bank, zonder meelezen.",
  agendaTitle: "Agenda",
  notice: "seintje 7 dagen vooraf",
};

export const defaultDeBrugProps: DeBrugProps = {
  adSafeZone: true,
  bridge: defaultBridgeCopy,
  cta: {
    line: "Nazorg die doorloopt",
    button: "Vraag een pilot aan",
  },
  colors: {
    blue: brand.blue,
    light: brand.light,
    softBlue: brand.blueSoft,
    bodyOnBlue: brand.blueText,
    alert: brand.yellow,
    figure: "#1b2a6e",
  },
  timing: {
    bridge: 11.4,
    cta: 3.1,
    transition: 0.5,
  },
  music: "",
  musicVolume: 1,
  showSafeZones: false,
};

export const FPS = 30;

export const deBrugFrames = (t: DeBrugProps["timing"]) => {
  const f = (s: number) => Math.round(s * FPS);
  return {
    bridge: f(t.bridge),
    cta: f(t.cta),
    transition: f(t.transition),
  };
};

export const deBrugTotal = (t: DeBrugProps["timing"]) => {
  const s = deBrugFrames(t);
  return s.bridge + s.cta - s.transition;
};
