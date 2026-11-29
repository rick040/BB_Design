import { zColor } from "@remotion/zod-types";
import { z } from "zod";
import { brand } from "../theme";

// Campagne "Rustig op tijd" · G7 "De verjaardagskalender" (koud)
// Every field below is editable in Remotion Studio (Props panel).
// Tip: "\n" in a headline or subline forces a line break.

const entry = z.object({
  day: z.number().int().min(1).max(31),
  name: z.string(),
  // Draw a little cake next to the name (birthdays).
  cake: z.boolean(),
});

export const verjaardagSchema = z.object({
  // Paid-Reels safe zone (9:16): keeps text and the CTA between y≈280 and y≈1250.
  adSafeZone: z.boolean(),
  calendar: z.object({
    headline: z.string(),
    lookHeadline: z.string(),
    // Page you see first, and the page after the ring flip.
    firstMonth: z.string(),
    firstEntries: z.array(entry),
    nextMonth: z.string(),
    nextEntries: z.array(entry),
  }),
  write: z.object({
    headline: z.string(),
    // What Buddy writes on the page with his marker (bills, no amounts).
    bills: z.array(z.object({ day: z.number().int().min(1).max(31), name: z.string() })).min(1).max(3),
  }),
  agenda: z.object({
    title: z.string(),
    // Rows in the phone agenda after the morph. kind: bill (bell) or birthday (cake).
    rows: z.array(z.object({ date: z.string(), title: z.string(), kind: z.enum(["bill", "birthday"]) })),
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
    // Scene 1+2 are one shot on the tiled wall; lookAt = second headline + page flip.
    calendar: z.number().min(4).max(10),
    lookAt: z.number().min(2).max(5),
    write: z.number().min(3.5).max(8),
    cta: z.number().min(2).max(6),
    transition: z.number().min(0.3).max(1),
  }),
  music: z.string(),
  musicVolume: z.number().min(0).max(1),
  showSafeZones: z.boolean(),
});

export type VerjaardagProps = z.infer<typeof verjaardagSchema>;

export const defaultVerjaardagProps: VerjaardagProps = {
  adSafeZone: true,
  calendar: {
    headline: "Verjaardagen\nvergeet je nooit.",
    lookHeadline: "Ze hangen waar je\nelke dag kijkt.",
    firstMonth: "december",
    firstEntries: [
      { day: 12, name: "Oma 80", cake: true },
      { day: 20, name: "Sem", cake: true },
      { day: 27, name: "Lisa", cake: false },
    ],
    nextMonth: "januari",
    nextEntries: [
      { day: 8, name: "Noah", cake: true },
      { day: 23, name: "Tante Els", cake: true },
    ],
  },
  write: {
    headline: "Buddy zet je rekeningen\nwaar je toch al kijkt:\nin je agenda.",
    bills: [
      { day: 1, name: "Huur" },
      { day: 14, name: "Energie" },
    ],
  },
  agenda: {
    title: "januari",
    rows: [
      { date: "vr 1", title: "Huur", kind: "bill" },
      { date: "vr 8", title: "Noah jarig", kind: "birthday" },
      { date: "do 14", title: "Energie", kind: "bill" },
      { date: "za 23", title: "Tante Els jarig", kind: "birthday" },
    ],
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
    calendar: 6.2,
    lookAt: 3.0,
    write: 4.8,
    cta: 2.8,
    transition: 0.5,
  },
  music: "",
  musicVolume: 1,
  showSafeZones: false,
};

export const FPS = 30;

export const verjaardagFrames = (t: VerjaardagProps["timing"]) => {
  const f = (s: number) => Math.round(s * FPS);
  return {
    calendar: f(t.calendar),
    lookAt: f(t.lookAt),
    write: f(t.write),
    cta: f(t.cta),
    transition: f(t.transition),
  };
};

export const verjaardagTotal = (t: VerjaardagProps["timing"]) => {
  const s = verjaardagFrames(t);
  return s.calendar + s.write + s.cta - 2 * s.transition;
};

/** Calendar page on the 1080 × 900 stage. */
export const PAGE = { x: 230, y: 70, w: 620, h: 800 };
