import { z } from "zod";
import { achterafSchema, defaultAchterafProps } from "../achteraf-bf/schema";
import { defaultTwaalfProps, twaalfSchema } from "../twaalf-52/schema";

// Campagne 2612 · BB_MaandGratis_2612 · GM-ads (eerste maand gratis).
// GM1 en GM2 zijn aanbodversies van K2 en K1: dezelfde bewezen hook en
// uitleg, maar het einde is het aanbod uit M1 (Buddy met strik, knop
// "Start je gratis maand", voorwaarden eronder). Alles is bewerkbaar in
// Remotion Studio. Tip: "\n" forceert een regelafbreking.

const offerCta = z.object({
  button: z.string(),
  // Altijd de voorwaarden: prijs daarna, geen incasso, einddatum aanbod.
  subline: z.string(),
});

const defaultOffer = {
  button: "Start je gratis maand",
  subline: "Daarna €3,49 per maand. Geen incasso.\nAanmelden kan t/m 10 januari.",
};

// ---------- GM1 "Twaalf wordt tweeënvijftig" (aanbodversie van K2) ----------
export const gm1Schema = twaalfSchema.extend({
  cta: offerCta,
  timing: z.object({
    hook: z.number().min(1.6).max(6),
    letter: z.number().min(2).max(6),
    grow: z.number().min(2).max(6),
    rewind: z.number().min(2).max(6),
    cta: z.number().min(2.4).max(6),
    transition: z.number().min(0.2).max(1),
  }),
});
export type Gm1Props = z.infer<typeof gm1Schema>;

export const defaultGm1Props: Gm1Props = {
  ...defaultTwaalfProps,
  rewind: { headline: "Of: een seintje vooraf.", reminders: ["seintje vooraf"] },
  cta: defaultOffer,
  timing: { ...defaultTwaalfProps.timing, cta: 3.0 },
};

// ---------- GM2 "December gekocht, januari betalen" (aanbodversie van K1) ----------
export const gm2Schema = achterafSchema.extend({
  cta: offerCta,
  timing: z.object({
    calendar: z.number().min(4).max(10),
    spreadAt: z.number().min(1.5).max(4),
    forward: z.number().min(2.6).max(8),
    cta: z.number().min(2.4).max(6),
    transition: z.number().min(0.2).max(1),
  }),
});
export type Gm2Props = z.infer<typeof gm2Schema>;

export const defaultGm2Props: Gm2Props = {
  ...defaultAchterafProps,
  calendar: {
    ...defaultAchterafProps.calendar,
    headline: "Gekocht in december.",
    spreadHeadline: "Betalen in januari.",
    monthLabel: "december · januari",
    startDate: "2026-12-14",
    weeks: 6,
    buyDate: "2026-12-19",
    buyLabel: "Cadeaus",
    // Voorbeelddatums (geen statistiek): achteraf betalen valt in januari.
    payDates: ["2027-01-04", "2027-01-06", "2027-01-08", "2027-01-12", "2027-01-14", "2027-01-18", "2027-01-20"],
  },
  forward: {
    ...defaultAchterafProps.forward,
    headline: "Stuur de betaalmail door.",
    subline: "Buddy zet elke datum in je agenda.",
  },
  cta: defaultOffer,
  timing: { ...defaultAchterafProps.timing, cta: 3.0 },
};

export const FPS = 30;
const f = (s: number) => Math.round(s * FPS);

export const gm1Frames = (t: Gm1Props["timing"]) => ({
  hook: f(t.hook),
  letter: f(t.letter),
  grow: f(t.grow),
  rewind: f(t.rewind),
  cta: f(t.cta),
  transition: f(t.transition),
});
export const gm1Total = (t: Gm1Props["timing"]) => {
  const s = gm1Frames(t);
  return s.hook + s.letter + s.grow + s.rewind + s.cta - 4 * s.transition;
};

export const gm2Frames = (t: Gm2Props["timing"]) => ({
  calendar: f(t.calendar),
  spreadAt: f(t.spreadAt),
  forward: f(t.forward),
  cta: f(t.cta),
  transition: f(t.transition),
});
export const gm2Total = (t: Gm2Props["timing"]) => {
  const s = gm2Frames(t);
  return s.calendar + s.forward + s.cta - 2 * s.transition;
};

// ---------- GM4 "Gratis zonder addertje" (static, Us vs. Them) ----------
export const gm4Schema = z.object({
  adSafeZone: z.boolean(),
  headline: z.string(),
  left: z.object({ title: z.string(), items: z.array(z.string()).min(2).max(4) }),
  right: z.object({ title: z.string(), items: z.array(z.string()).min(2).max(4) }),
  subline: z.string(),
  colors: gm1Schema.shape.colors,
  showSafeZones: z.boolean(),
});
export type Gm4Props = z.infer<typeof gm4Schema>;

export const defaultGm4Props: Gm4Props = {
  adSafeZone: true,
  headline: "Een maand gratis.\nGeen addertje.",
  left: { title: "Gratis proberen,\nmeestal", items: ["Kaart invullen", "Vergeten op te zeggen", "Toch betalen"] },
  right: { title: "Bij Buddy", items: ["Geen incasso", "Factuur na een maand", "Niet betalen?\nDan stopt het"] },
  subline: "Daarna €3,49 per maand.\nAanmelden kan t/m 10 januari.",
  colors: defaultGm1Props.colors,
  showSafeZones: false,
};
export const GM4_FRAMES = 40;
