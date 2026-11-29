import { zColor } from "@remotion/zod-types";
import { z } from "zod";
import { brand } from "../theme";

// Campagne "Rustig op tijd" · G5 "Je portemonnee blijft dicht" (koud)
// Every field below is editable in Remotion Studio (Props panel).
// Tip: "\n" in a headline or subline forces a line break.

export const portemonneeSchema = z.object({
  // Paid-Reels safe zone (9:16): keeps text and the CTA between y≈280 and y≈1250.
  adSafeZone: z.boolean(),
  wallet: z.object({
    headline: z.string(),
    knockHeadline: z.string(),
  }),
  mail: z.object({
    headline: z.string(),
    from: z.string(),
    subject: z.string(),
    amount: z.string(),
    due: z.string(),
    // Agenda item where the date lands.
    eventTitle: z.string(),
    eventLine: z.string(),
    dueDay: z.number().int().min(1).max(31),
    gone: z.string(),
  }),
  cta: z.object({
    button: z.string(),
    subline: z.string(),
  }),
  colors: z.object({
    blue: zColor(),
    light: zColor(),
    softBlue: zColor(),
    bodyOnBlue: zColor(),
    // Accent colour (yellow in this campaign: no red).
    alert: zColor(),
  }),
  timing: z.object({
    // Scene 1+2 are one shot; knockAt = second headline, Buddy walks in.
    wallet: z.number().min(4).max(9),
    knockAt: z.number().min(2).max(4),
    mail: z.number().min(3).max(7),
    cta: z.number().min(2).max(6),
    transition: z.number().min(0.3).max(1),
  }),
  music: z.string(),
  musicVolume: z.number().min(0).max(1),
  showSafeZones: z.boolean(),
});

export type PortemonneeProps = z.infer<typeof portemonneeSchema>;

export const defaultPortemonneeProps: PortemonneeProps = {
  adSafeZone: true,
  wallet: {
    headline: "Je portemonnee\nblijft dicht.",
    knockHeadline: "Buddy hoeft\ner niet in.",
  },
  mail: {
    headline: "Alleen de rekening\ndie jij doorstuurt.",
    from: "Energieleverancier",
    subject: "Je factuur van januari",
    amount: "€86,40",
    due: "do 28 jan",
    eventTitle: "Betaal Energieleverancier",
    eventLine: "€86,40 · do 28 jan",
    dueDay: 28,
    gone: "Mail weggegooid",
  },
  cta: {
    button: "Zo werkt het",
    subline: "Geen app · geen bankkoppeling",
  },
  colors: {
    blue: brand.blue,
    light: brand.light,
    softBlue: brand.blueSoft,
    bodyOnBlue: brand.blueText,
    alert: brand.yellow,
  },
  timing: {
    wallet: 5.9,
    knockAt: 2.6,
    mail: 4.4,
    cta: 2.8,
    transition: 0.5,
  },
  music: "",
  musicVolume: 1,
  showSafeZones: false,
};

export const FPS = 30;

export const portemonneeFrames = (t: PortemonneeProps["timing"]) => {
  const f = (s: number) => Math.round(s * FPS);
  return {
    wallet: f(t.wallet),
    knockAt: f(t.knockAt),
    mail: f(t.mail),
    cta: f(t.cta),
    transition: f(t.transition),
  };
};

export const portemonneeTotal = (t: PortemonneeProps["timing"]) => {
  const s = portemonneeFrames(t);
  return s.wallet + s.mail + s.cta - 2 * s.transition;
};
