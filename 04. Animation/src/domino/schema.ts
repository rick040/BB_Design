import { zColor } from "@remotion/zod-types";
import { z } from "zod";
import { brand } from "../theme";

// Campagne "Rustig op tijd" · G12 "Domino" (koud)
// Every field below is editable in Remotion Studio (Props panel).
// Tip: "\n" in a headline or subline forces a line break.

export const dominoSchema = z.object({
  // Paid-Reels safe zone (9:16): keeps text and the CTA between y≈280 and y≈1250.
  adSafeZone: z.boolean(),
  // Five domino stones, left to right. No amounts on the stones.
  stones: z.array(z.string()).length(5),
  fall: z.object({
    headline: z.string(),
  }),
  catch: z.object({
    headline: z.string(),
    subline: z.string(),
    // Banner of the transition and the chip above Buddy.
    seintjeTitle: z.string(),
    seintjeWhen: z.string(),
    // Day number on the generic agenda icon.
    iconDay: z.string(),
    paid: z.string(),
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
    // Accent / urgency colour (yellow in this campaign: no red).
    alert: zColor(),
  }),
  timing: z.object({
    // Scene 1+2: one shot, the first stone wobbles and falls in slow motion.
    fall: z.number().min(4).max(8),
    // Seconds into the fall shot when the slow-motion fall starts.
    fallAt: z.number().min(1.5).max(4),
    // Scene 3+4: one blue shot, Buddy catches the stone, then the CTA.
    catch: z.number().min(5).max(10),
    // Seconds into the blue shot when the CTA starts.
    ctaAt: z.number().min(3.5).max(6),
    transition: z.number().min(0.5).max(1.2),
  }),
  music: z.string(),
  musicVolume: z.number().min(0).max(1),
  showSafeZones: z.boolean(),
});

export type DominoProps = z.infer<typeof dominoSchema>;

export const defaultDominoProps: DominoProps = {
  adSafeZone: true,
  stones: ["Rekening", "Herinnering", "Aanmaning", "Extra kosten", "Stress"],
  fall: {
    headline: "Eén rekening kan\nveel omgooien.",
  },
  catch: {
    headline: "Zie hem op tijd\naankomen.",
    subline: "Betalen doe je zelf.",
    seintjeTitle: "Seintje",
    seintjeWhen: "over 7 dagen",
    iconDay: "21",
    paid: "Betaald",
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
    fall: 5.2,
    fallAt: 2.4,
    catch: 7.5,
    ctaAt: 4.4,
    transition: 0.8,
  },
  music: "",
  musicVolume: 1,
  showSafeZones: false,
};

export const FPS = 30;

export const dominoFrames = (t: DominoProps["timing"]) => {
  const f = (s: number) => Math.round(s * FPS);
  return {
    fall: f(t.fall),
    fallAt: f(t.fallAt),
    catch: f(t.catch),
    ctaAt: f(t.ctaAt),
    transition: f(t.transition),
  };
};

export const dominoTotal = (t: DominoProps["timing"]) => {
  const s = dominoFrames(t);
  return s.fall + s.catch - s.transition;
};
