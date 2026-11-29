import { zColor } from "@remotion/zod-types";
import { z } from "zod";
import { brand } from "../theme";

// Campagne "Rustig op tijd" · G9 "Zacht seintje" (koud)
// Every field below is editable in Remotion Studio (Props panel).
// Tip: "\n" in a headline or subline forces a line break.

export const zachtSeintjeSchema = z.object({
  // Paid-Reels safe zone (9:16): keeps text and the CTA between y≈280 and y≈1250.
  adSafeZone: z.boolean(),
  ring: z.object({
    // Scene 1+2: the big bell rings, harder, then everything freezes.
    headline: z.string(),
  }),
  whisper: z.object({
    headline: z.string(),
    subline: z.string(),
  }),
  notify: z.object({
    date: z.string(),
    clock: z.string(),
    appName: z.string(),
    time: z.string(),
    line1: z.string(),
    line2: z.string(),
    // Day of the month on the agenda icon (the due date).
    day: z.number().int().min(1).max(31),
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
    // Accent colour: the bell (yellow in this campaign: no red).
    alert: zColor(),
  }),
  timing: z.object({
    // Scene 1+2 are one shot: ringing, ringing harder, freeze.
    ring: z.number().min(4).max(8),
    // Seconds into the ring shot when the bell rings harder (scene 2).
    harderAt: z.number().min(1.5).max(4),
    // Seconds into the ring shot when everything freezes.
    freezeAt: z.number().min(2.5).max(6),
    // Scene 3+4 are one shot: Buddy's small bell, the seintje, then the CTA.
    calm: z.number().min(5).max(10),
    // Seconds into the calm shot when the CTA (wordmark + button) takes over.
    ctaAt: z.number().min(3.5).max(7),
    // The shrinking sound wave between the two shots.
    transition: z.number().min(0.5).max(1.2),
  }),
  music: z.string(),
  musicVolume: z.number().min(0).max(1),
  showSafeZones: z.boolean(),
});

export type ZachtSeintjeProps = z.infer<typeof zachtSeintjeSchema>;

export const defaultZachtSeintjeProps: ZachtSeintjeProps = {
  adSafeZone: true,
  ring: {
    headline: "Sommige herinneringen\nschreeuwen.",
  },
  whisper: {
    headline: "Buddy fluistert.\nOp tijd.",
    subline: "Een week vooraf, twee weken,\nof wanneer jij wilt.",
  },
  notify: {
    date: "maandag 25 januari",
    clock: "09:41",
    appName: "Agenda",
    time: "nu",
    line1: "Huur · over 7 dagen",
    line2: "Betalen vóór ma 1 feb",
    day: 1,
  },
  cta: {
    button: "Zo werkt het",
    subline: "Een seintje van je eigen agenda",
  },
  colors: {
    blue: brand.blue,
    light: brand.light,
    softBlue: brand.blueSoft,
    bodyOnBlue: brand.blueText,
    alert: brand.yellow,
  },
  timing: {
    ring: 5.4,
    harderAt: 2.5,
    freezeAt: 4.0,
    calm: 7.6,
    ctaAt: 4.6,
    transition: 0.8,
  },
  music: "",
  musicVolume: 1,
  showSafeZones: false,
};

export const FPS = 30;

export const zachtSeintjeFrames = (t: ZachtSeintjeProps["timing"]) => {
  const f = (s: number) => Math.round(s * FPS);
  return {
    ring: f(t.ring),
    harderAt: f(t.harderAt),
    freezeAt: f(t.freezeAt),
    calm: f(t.calm),
    ctaAt: f(t.ctaAt),
    transition: f(t.transition),
  };
};

export const zachtSeintjeTotal = (t: ZachtSeintjeProps["timing"]) => {
  const s = zachtSeintjeFrames(t);
  return s.ring + s.calm - s.transition;
};
