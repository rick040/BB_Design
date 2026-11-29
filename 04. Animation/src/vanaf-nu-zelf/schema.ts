import { zColor } from "@remotion/zod-types";
import { z } from "zod";
import { brand } from "../theme";

// Campagne "Rustig op tijd" · G11 "Vanaf nu zelf" (koud)
// Every field below is editable in Remotion Studio (Props panel).
// Tip: "\n" in a headline or subtitle forces a line break.
// Noor is a made-up person: a flat shape seen from above, no face, no quote.

const mailSchema = z.object({
  sender: z.string(),
  subject: z.string(),
});

const rowSchema = z.object({
  day: z.string(),
  month: z.string(),
  title: z.string(),
});

export const vanafNuZelfSchema = z.object({
  // Paid-Reels safe zone (9:16): keeps text and the CTA between y≈280 and y≈1250.
  adSafeZone: z.boolean(),
  table: z.object({
    headline: z.string(),
    // Third-person subtitle under the headline (frame 0).
    subtitle: z.string(),
    // Label on the folder that closes.
    folderLabel: z.string(),
  }),
  self: z.object({
    headline: z.string(),
    inbox: z.string(),
    time: z.string(),
    mails: z.array(mailSchema).min(1).max(4),
  }),
  buddy: z.object({
    headline: z.string(),
    bubble: z.string(),
    agendaTitle: z.string(),
    month: z.string(),
    rows: z.array(rowSchema).min(1).max(3),
    // Line under each agenda item, next to the bell (moment of the seintje).
    reminder: z.string(),
    // The seintje itself, shown in the phone after the bells ring.
    notice: z.object({
      app: z.string(),
      time: z.string(),
      line1: z.string(),
      line2: z.string(),
      day: z.number().int().min(1).max(31),
    }),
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
    // Folder cover (the hero object).
    folder: zColor(),
    // Table top seen from above.
    table: zColor(),
  }),
  timing: z.object({
    // Scene 1+2 are one continuous shot on the table.
    table: z.number().min(5).max(10),
    // Seconds into the table shot when "Vanaf nu doet ze het zelf." starts.
    selfAt: z.number().min(2.4).max(4),
    buddy: z.number().min(4).max(8),
    cta: z.number().min(2.4).max(6),
    transition: z.number().min(0.5).max(1),
  }),
  music: z.string(),
  musicVolume: z.number().min(0).max(1),
  showSafeZones: z.boolean(),
});

export type VanafNuZelfProps = z.infer<typeof vanafNuZelfSchema>;

export const defaultVanafNuZelfProps: VanafNuZelfProps = {
  adSafeZone: true,
  table: {
    headline: "Het laatste\ngesprek.",
    subtitle: "Noor regelt haar rekeningen\nvanaf nu weer zelf.",
    folderLabel: "Afgerond",
  },
  self: {
    headline: "Vanaf nu doet\nze het zelf.",
    inbox: "Inbox",
    time: "nu",
    mails: [
      { sender: "Energie", subject: "Factuur januari" },
      { sender: "Huur", subject: "Huur februari" },
      { sender: "Zorgverzekeraar", subject: "Premie januari" },
    ],
  },
  buddy: {
    headline: "Zelf doen. Niet alles\nzelf onthouden.",
    bubble: "Ik onthoud\nde datums.",
    agendaTitle: "Agenda",
    month: "januari",
    rows: [
      { day: "12", month: "jan", title: "Energie" },
      { day: "20", month: "jan", title: "Zorgverzekeraar" },
      { day: "1", month: "feb", title: "Huur" },
    ],
    reminder: "1 week vooraf",
    notice: {
      app: "Agenda",
      time: "nu",
      line1: "Energie · over 7 dagen",
      line2: "Betaal vóór 12 jan",
      day: 12,
    },
  },
  cta: {
    button: "Start met Buddy",
    subline: "Jij betaalt. Buddy onthoudt wanneer.",
  },
  colors: {
    blue: brand.blue,
    light: brand.light,
    softBlue: brand.blueSoft,
    bodyOnBlue: brand.blueText,
    alert: brand.yellow,
    folder: brand.blueMid,
    table: "#e4eafa",
  },
  timing: {
    table: 7.5,
    selfAt: 3.0,
    buddy: 5.6,
    cta: 3.3,
    transition: 0.7,
  },
  music: "",
  musicVolume: 1,
  showSafeZones: false,
};

export const FPS = 30;

export const vanafNuZelfFrames = (t: VanafNuZelfProps["timing"]) => {
  const f = (s: number) => Math.round(s * FPS);
  return {
    table: f(t.table),
    selfAt: f(t.selfAt),
    buddy: f(t.buddy),
    cta: f(t.cta),
    transition: f(t.transition),
  };
};

export const vanafNuZelfTotal = (t: VanafNuZelfProps["timing"]) => {
  const s = vanafNuZelfFrames(t);
  return s.table + s.buddy + s.cta - 2 * s.transition;
};
