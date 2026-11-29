import { zColor } from "@remotion/zod-types";
import { z } from "zod";
import { brand } from "../theme";

// Campagne "Rustig op tijd" · C1 "Samen instellen, één kop koffie"
// (organisch en LinkedIn, voor budgetcoaches, maatjes en wijkteams).
// Every field below is editable in Remotion Studio (Props panel).
// Tip: "\n" in a headline, step or line forces a line break.

export const samenInstellenSchema = z.object({
  // Safe zone of paid Reels (9:16): keeps text and the CTA between y≈280 and
  // y≈1250. C1 is organic, but the safe zone stays on so the Reel also works
  // with Instagram's caption overlay.
  adSafeZone: z.boolean(),
  setup: z.object({
    headline: z.string(),
    // Small bar at the top of the phone: shows it is a web page, not an app.
    url: z.string(),
    header: z.string(),
    steps: z.array(z.string()).length(3),
  }),
  proef: z.object({
    headline: z.string(),
    inbox: z.string(),
    sender: z.string(),
    subject: z.string(),
    dueLabel: z.string(),
    dueShort: z.string(),
    forward: z.string(),
    sent: z.string(),
    // Agenda on the phone after forwarding.
    agendaDay: z.string(),
    agendaTitle: z.string(),
    // Day of the month on the agenda icon.
    dueDay: z.number().int().min(1).max(31),
  }),
  notify: z.object({
    date: z.string(),
    clock: z.string(),
    appName: z.string(),
    time: z.string(),
    line1: z.string(),
    line2: z.string(),
  }),
  cta: z.object({
    audience: z.string(),
    button: z.string(),
  }),
  coffee: z.object({
    coffee: zColor(),
    crema: zColor(),
    // Table on the light and on the blue scenes.
    table: zColor(),
    tableOnBlue: zColor(),
    // Coffee level when full and the drop per step (0..1 of the glass).
    full: z.number().min(0.5).max(1),
    perStep: z.number().min(0.1).max(0.33),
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
    // Scene 1+2: one continuous shot (table, cups, phone with the steps).
    setup: z.number().min(6).max(12),
    // Seconds into the setup shot when step 1 pops up, and the gap per step.
    firstStep: z.number().min(1).max(4),
    stepGap: z.number().min(1).max(2.5),
    proef: z.number().min(3).max(7),
    cta: z.number().min(2.4).max(6),
    // The "koffiepeil" transition (coffee level sinks through the frame).
    transition: z.number().min(0.3).max(1),
  }),
  music: z.string(),
  musicVolume: z.number().min(0).max(1),
  showSafeZones: z.boolean(),
});

export type SamenInstellenProps = z.infer<typeof samenInstellenSchema>;

export const defaultSamenInstellenProps: SamenInstellenProps = {
  adSafeZone: true,
  setup: {
    headline: "Samen instellen.\nEén kop koffie.",
    url: "betaalbuddy.nl",
    header: "Instellen",
    steps: ["Aanmelden", "Doorstuuradres\nopslaan", "Agenda op\nde telefoon"],
  },
  proef: {
    headline: "Daarna doet de\ninwoner het zelf.",
    inbox: "Inbox",
    sender: "Proefrekening",
    subject: "Even testen",
    dueLabel: "Vóór",
    dueShort: "vr 18 dec",
    forward: "Doorsturen",
    sent: "Doorgestuurd",
    agendaDay: "vrijdag 18 december",
    agendaTitle: "Proefrekening",
    dueDay: 18,
  },
  notify: {
    date: "vrijdag 11 december",
    clock: "09:41",
    appName: "Agenda",
    time: "nu",
    line1: "Proefrekening · over 7 dagen",
    line2: "Betalen vóór vr 18 dec",
  },
  cta: {
    audience: "Voor budgetcoaches,\nmaatjes en wijkteams",
    button: "Vraag een pilot aan",
  },
  coffee: {
    coffee: "#6b4630",
    crema: "#d8b48a",
    table: "#dbe3ff",
    tableOnBlue: "#0030d0",
    full: 0.9,
    perStep: 0.25,
  },
  colors: {
    blue: brand.blue,
    light: brand.light,
    softBlue: brand.blueSoft,
    bodyOnBlue: brand.blueText,
    alert: brand.yellow,
  },
  timing: {
    setup: 8.5,
    firstStep: 2.5,
    stepGap: 1.5,
    proef: 4.5,
    cta: 3.4,
    transition: 0.7,
  },
  music: "",
  musicVolume: 1,
  showSafeZones: false,
};

export const FPS = 30;

export const samenInstellenFrames = (t: SamenInstellenProps["timing"]) => {
  const f = (s: number) => Math.round(s * FPS);
  return {
    setup: f(t.setup),
    firstStep: f(t.firstStep),
    stepGap: f(t.stepGap),
    proef: f(t.proef),
    cta: f(t.cta),
    transition: f(t.transition),
  };
};

export const samenInstellenTotal = (t: SamenInstellenProps["timing"]) => {
  const s = samenInstellenFrames(t);
  return s.setup + s.proef + s.cta - 2 * s.transition;
};
