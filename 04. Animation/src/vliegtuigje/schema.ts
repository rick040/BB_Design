import { zColor } from "@remotion/zod-types";
import { z } from "zod";
import { brand } from "../theme";

// Campagne "Rustig op tijd" · G10 "Papieren vliegtuigje" (warm: zo werkt het)
// Every field below is editable in Remotion Studio (Props panel).
// Tip: "\n" in a headline or subline forces a line break.

export const vliegtuigjeSchema = z.object({
  // Paid-Reels safe zone (9:16): keeps text and the CTA between y≈280 and y≈1250.
  adSafeZone: z.boolean(),
  bill: z.object({
    sender: z.string(),
    subject: z.string(),
    amount: z.string(),
    amountLabel: z.string(),
    dueLabel: z.string(),
    dueShort: z.string(),
    // Day of the month of the due date (agenda cell and icon).
    dueDay: z.number().int().min(1).max(31),
  }),
  mail: z.object({
    headline: z.string(),
    inbox: z.string(),
    forward: z.string(),
  }),
  forward: z.object({
    headline: z.string(),
    toLabel: z.string(),
    address: z.string(),
  }),
  agenda: z.object({
    headline: z.string(),
    month: z.string(),
    weekdays: z.array(z.string()).length(7),
    // Day number of the Monday of the week shown.
    weekStart: z.number().int().min(1).max(31),
    eventTitle: z.string(),
  }),
  notify: z.object({
    headline: z.string(),
    date: z.string(),
    clock: z.string(),
    appName: z.string(),
    time: z.string(),
    line1: z.string(),
    line2: z.string(),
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
    // Scene 1+2 are one continuous shot on the phone.
    phone: z.number().min(4).max(10),
    // Seconds into the phone shot when "1. Doorsturen…" starts.
    forwardAt: z.number().min(2).max(4),
    agenda: z.number().min(3).max(8),
    notify: z.number().min(2.4).max(6),
    cta: z.number().min(2).max(6),
    transition: z.number().min(0.3).max(1),
  }),
  music: z.string(),
  musicVolume: z.number().min(0).max(1),
  showSafeZones: z.boolean(),
});

export type VliegtuigjeProps = z.infer<typeof vliegtuigjeSchema>;

export const defaultVliegtuigjeProps: VliegtuigjeProps = {
  adSafeZone: true,
  bill: {
    sender: "Zorgverzekeraar",
    subject: "Factuur",
    amount: "€132,50",
    amountLabel: "Te betalen",
    dueLabel: "Vóór",
    dueShort: "vr 18 dec",
    dueDay: 18,
  },
  mail: {
    headline: "Rekening\nper mail?",
    inbox: "Inbox",
    forward: "Doorsturen",
  },
  forward: {
    headline: "1. Doorsturen naar\nje Buddy-adres.",
    toLabel: "Aan:",
    address: "jouwcode@in.betaalbuddy.nl",
  },
  agenda: {
    headline: "2. Staat in\nje agenda.",
    month: "december",
    weekdays: ["ma", "di", "wo", "do", "vr", "za", "zo"],
    weekStart: 14,
    eventTitle: "Zorgverzekeraar",
  },
  notify: {
    headline: "3. Seintje wanneer\njij wilt.",
    date: "vrijdag 11 december",
    clock: "09:41",
    appName: "Agenda",
    time: "nu",
    line1: "Zorgverzekeraar · over 7 dagen",
    line2: "Betaal €132,50 · vr 18 dec",
  },
  cta: {
    button: "Start met Buddy",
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
    phone: 6.4,
    forwardAt: 2.6,
    agenda: 4.2,
    notify: 2.9,
    cta: 2.9,
    transition: 0.4,
  },
  music: "",
  musicVolume: 1,
  showSafeZones: false,
};

export const FPS = 30;

export const vliegtuigjeFrames = (t: VliegtuigjeProps["timing"]) => {
  const f = (s: number) => Math.round(s * FPS);
  return {
    phone: f(t.phone),
    forwardAt: f(t.forwardAt),
    agenda: f(t.agenda),
    notify: f(t.notify),
    cta: f(t.cta),
    transition: f(t.transition),
  };
};

export const vliegtuigjeTotal = (t: VliegtuigjeProps["timing"]) => {
  const s = vliegtuigjeFrames(t);
  return s.phone + s.agenda + s.notify + s.cta - 3 * s.transition;
};

/** Phone size and place on the 1080 × 900 stage. */
export const PHONE = { x: 290, y: 0, w: 500, h: 1000 };
