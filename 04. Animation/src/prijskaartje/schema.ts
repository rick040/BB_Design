import { zColor } from "@remotion/zod-types";
import { z } from "zod";
import { brand } from "../theme";

// Campagne "Rustig op tijd" · G4 "Gewoon duidelijk" (prijskaartje, warm)
// Every field below is editable in Remotion Studio (Props panel).
// Tip: "\n" in a headline forces a line break.
// This is the only video of the campaign with the price in view.

export const prijskaartjeSchema = z.object({
  // Paid-Reels safe zone (9:16): keeps text and the CTA between y≈280 and y≈1250.
  adSafeZone: z.boolean(),
  tag: z.object({
    // Scene 1+2: the tag dangles, then turns around.
    headline: z.string(),
    // Front of the tag.
    price: z.string(),
    per: z.string(),
    // Back of the tag (weekly price; computed: 3,49 × 12 / 52 ≈ 0,81).
    weekPrefix: z.string(),
    weekPrice: z.string(),
    weekPer: z.string(),
  }),
  stickers: z.object({
    headline: z.string(),
    // One sticker per second, Buddy slaps them on the tag.
    items: z.array(z.string()).length(3),
    // Small line under the price on the big tag.
    weekLine: z.string(),
  }),
  cta: z.object({
    button: z.string(),
  }),
  colors: z.object({
    blue: zColor(),
    light: zColor(),
    softBlue: zColor(),
    bodyOnBlue: zColor(),
    // Accent colour (yellow in this campaign: no red).
    alert: zColor(),
    // Sticker colours (top to bottom).
    sticker1: zColor(),
    sticker2: zColor(),
    sticker3: zColor(),
  }),
  timing: z.object({
    // Scene 1+2 are one shot: the tag dangles, then turns around.
    tag: z.number().min(4).max(9),
    // Seconds into the tag shot when the tag turns to the weekly price.
    flipAt: z.number().min(1.5).max(4),
    stickers: z.number().min(4).max(8),
    // Seconds between two stickers.
    stickerGap: z.number().min(0.6).max(1.6),
    cta: z.number().min(2).max(6),
    // Tag-flip transition (the scene becomes a tag and turns on its string).
    transition: z.number().min(0.5).max(1.4),
  }),
  music: z.string(),
  musicVolume: z.number().min(0).max(1),
  showSafeZones: z.boolean(),
});

export type PrijskaartjeProps = z.infer<typeof prijskaartjeSchema>;

export const defaultPrijskaartjeProps: PrijskaartjeProps = {
  adSafeZone: true,
  tag: {
    headline: "Wat kost Buddy?",
    price: "€3,49",
    per: "per maand",
    weekPrefix: "zo'n",
    weekPrice: "€0,81",
    weekPer: "per week",
  },
  stickers: {
    headline: "Gewoon duidelijk.",
    items: ["Geen automatische incasso", "Opzeggen met één mail", "Geen bankkoppeling"],
    weekLine: "zo'n €0,81 per week",
  },
  cta: {
    button: "Start met Buddy",
  },
  colors: {
    blue: brand.blue,
    light: brand.light,
    softBlue: brand.blueSoft,
    bodyOnBlue: brand.blueText,
    alert: brand.yellow,
    sticker1: brand.yellow,
    sticker2: "#d6e0ff",
    sticker3: "#c9f1f3",
  },
  timing: {
    tag: 6.4,
    flipAt: 2.6,
    stickers: 6.0,
    stickerGap: 0.95,
    cta: 3.2,
    transition: 0.9,
  },
  music: "",
  musicVolume: 1,
  showSafeZones: false,
};

export const FPS = 30;

export const prijskaartjeFrames = (t: PrijskaartjeProps["timing"]) => {
  const f = (s: number) => Math.round(s * FPS);
  return {
    tag: f(t.tag),
    flipAt: f(t.flipAt),
    stickers: f(t.stickers),
    stickerGap: f(t.stickerGap),
    cta: f(t.cta),
    transition: f(t.transition),
  };
};

export const prijskaartjeTotal = (t: PrijskaartjeProps["timing"]) => {
  const s = prijskaartjeFrames(t);
  return s.tag + s.stickers + s.cta - 2 * s.transition;
};
