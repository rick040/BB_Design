import { zColor } from "@remotion/zod-types";
import { z } from "zod";
import { bridgeCopySchema, defaultBridgeCopy } from "../de-brug/schema";
import { defaultDraaiknopProps, draaiknopSchema } from "../draaiknop/schema";
import { defaultSamenInstellenProps, samenInstellenSchema } from "../samen-instellen/schema";
import { brand } from "../theme";
import { defaultVliegtuigjeProps, vliegtuigjeSchema } from "../vliegtuigje/schema";

// Campagne "Rustig op tijd" · C3 "Demo voor organisaties" (mail en one-pager).
// Five chapters, each opens with a chapter card ("tabbladtrek": the blue side
// panel with register tabs slides out over the picture and back). Reused
// scenes from C2 (bridge), G10 (forward, agenda, seintje), G2 (dial) and C1
// (setting up together) play in a frame next to the panel. Subtitles are
// always on and timed on the voice-over script (see CONCEPT-C3.md).
// Every field below is editable in Remotion Studio (Props panel).
// Tip: "\n" in a title, line or subtitle forces a line break.

const chapterSchema = z.object({
  // Chapter title on the card and in the side panel.
  title: z.string(),
  // Short line under the title on the card.
  cardLine: z.string(),
  // Key points in the side panel (16:9 only), each appears at `at` seconds
  // after the chapter's picture starts.
  points: z.array(z.object({ text: z.string(), at: z.number().min(0).max(20) })).max(3),
});

export const subtitleCueSchema = z.object({
  // Seconds from the start of the video.
  start: z.number().min(0),
  end: z.number().min(0),
  // Max two lines; "\n" forces the break.
  text: z.string(),
});

export const demoSchema = z.object({
  // Paid-Reels safe zone (9:16): subtitles and all text above y=1250.
  adSafeZone: z.boolean(),
  // Small line top left on every chapter card.
  kicker: z.string(),
  // Text before the chapter number on the card, e.g. "Hoofdstuk".
  chapterWord: z.string(),
  chapters: z.array(chapterSchema).length(5),

  // Chapter 1: the bridge from C2 in short.
  bridge: bridgeCopySchema,
  // Chapter 2: scenes from G10 (forward, agenda, seintje) and G2 (dial).
  g10: z.object({
    bill: vliegtuigjeSchema.shape.bill,
    mail: vliegtuigjeSchema.shape.mail,
    forward: vliegtuigjeSchema.shape.forward,
    agenda: vliegtuigjeSchema.shape.agenda,
    notify: vliegtuigjeSchema.shape.notify,
  }),
  g2: z.object({
    dial: draaiknopSchema.shape.dial,
    agenda: draaiknopSchema.shape.agenda,
  }),
  // Chapter 3: privacy, three rows.
  privacy: z.object({
    rows: z.array(z.object({ title: z.string(), line: z.string() })).length(3),
  }),
  // Chapter 4: scenes from C1 (set up together, test bill).
  c1: z.object({
    setup: samenInstellenSchema.shape.setup,
    proef: samenInstellenSchema.shape.proef,
    notify: samenInstellenSchema.shape.notify,
    coffee: samenInstellenSchema.shape.coffee,
  }),
  // Chapter 5: the pilot.
  pilot: z.object({
    line: z.string(),
    tiles: z.array(z.object({ value: z.string(), label: z.string() })).length(3),
  }),
  // End card.
  end: z.object({
    audience: z.string(),
    button: z.string(),
    // Contact line: name · mail · phone. Placeholder until Rick fills it in.
    contact: z.string(),
  }),

  // Burned-in subtitles (always on), timed on the voice-over script.
  subtitles: z.array(subtitleCueSchema),

  colors: z.object({
    blue: zColor(),
    light: zColor(),
    softBlue: zColor(),
    bodyOnBlue: zColor(),
    // Accent colour (yellow in this campaign: no red).
    alert: zColor(),
    // Ink of the subtitles.
    subtitleInk: zColor(),
  }),
  timing: z.object({
    // Chapter card: panel slides out / back (s) and stays fully out (s).
    panel: z.number().min(0.4).max(1),
    cardHold: z.number().min(2).max(4),
    // First card (frame 0) stays a bit longer: it also carries the kicker.
    firstHold: z.number().min(2).max(4),
    // Crossfade between shots inside a chapter.
    crossfade: z.number().min(0.2).max(0.6),
    bridge: z.number().min(6).max(11),
    phone: z.number().min(4).max(7),
    // Seconds into the phone shot when the forward tap starts.
    forwardAt: z.number().min(0.6).max(3),
    catch: z.number().min(3.6).max(6),
    turn: z.number().min(3.4).max(6),
    notify: z.number().min(2.4).max(5),
    privacy: z.number().min(6).max(12),
    setup: z.number().min(4).max(8),
    // Seconds into the setup shot of step 1, and the gap per step.
    firstStep: z.number().min(0.4).max(2),
    stepGap: z.number().min(0.8).max(2),
    proef: z.number().min(3.6).max(6),
    pilot: z.number().min(4).max(9),
    end: z.number().min(3).max(6),
  }),
  music: z.string(),
  musicVolume: z.number().min(0).max(1),
  showSafeZones: z.boolean(),
});

export type DemoProps = z.infer<typeof demoSchema>;
export type SubtitleCue = z.infer<typeof subtitleCueSchema>;

export const defaultDemoProps: DemoProps = {
  adSafeZone: true,
  kicker: "Betaalbuddy voor organisaties",
  chapterWord: "Hoofdstuk",
  chapters: [
    {
      title: "Het gat na\nhet traject",
      cardLine: "Daarna doet iemand het weer zelf",
      points: [
        { text: "Traject klaar, rekeningen weer zelf", at: 0.6 },
        { text: "Seintjes in de eigen agenda", at: 4.9 },
      ],
    },
    {
      title: "Zo werkt het",
      cardLine: "Doorsturen, agenda, seintje",
      points: [
        { text: "Rekening doorsturen", at: 0.3 },
        { text: "Datum in de eigen agenda", at: 5.0 },
        { text: "Seintje op een zelfgekozen moment", at: 8.5 },
      ],
    },
    {
      title: "Privacy",
      cardLine: "Wat Buddy wel en niet ziet",
      points: [{ text: "Bank en mailbox blijven dicht", at: 0.3 }],
    },
    {
      title: "Samen\ninstellen",
      cardLine: "In één gesprek, aan tafel",
      points: [
        { text: "Eén gesprek aan tafel", at: 0.3 },
        { text: "Testen met een proefrekening", at: 4.8 },
        { text: "Daarna doet de inwoner het zelf", at: 7.5 },
      ],
    },
    {
      title: "Pilot",
      cardLine: "Klein beginnen, samen kijken",
      points: [{ text: "Klein beginnen", at: 0.3 }],
    },
  ],
  bridge: defaultBridgeCopy,
  g10: {
    bill: defaultVliegtuigjeProps.bill,
    mail: { ...defaultVliegtuigjeProps.mail, headline: "" },
    forward: { ...defaultVliegtuigjeProps.forward, headline: "" },
    agenda: { ...defaultVliegtuigjeProps.agenda, headline: "" },
    notify: { ...defaultVliegtuigjeProps.notify, headline: "" },
  },
  g2: {
    // From "2 dagen" to "2 weken" and back to "1 week": the seintje in the
    // next shot says "over 7 dagen".
    dial: { ...defaultDraaiknopProps.dial, startIndex: 0, stops: [2, 1] },
    agenda: defaultDraaiknopProps.agenda,
  },
  privacy: {
    rows: [
      { title: "Geen bankkoppeling", line: "Buddy kan niet bij de bankrekening." },
      { title: "Geen toegang tot de mailbox", line: "Buddy ziet alleen wat de inwoner doorstuurt." },
      { title: "Mail na het uitlezen weg", line: "Bedrag en datum gaan naar de agenda.\nDe mail wordt weggegooid." },
    ],
  },
  c1: {
    setup: { ...defaultSamenInstellenProps.setup, headline: "" },
    proef: { ...defaultSamenInstellenProps.proef, headline: "" },
    notify: defaultSamenInstellenProps.notify,
    coffee: defaultSamenInstellenProps.coffee,
  },
  pilot: {
    line: "Start met 10 inwoners, 2 maanden.\nDaarna samen evalueren.",
    tiles: [
      { value: "10", label: "inwoners" },
      { value: "2", label: "maanden" },
      { value: "", label: "samen\nevalueren" },
    ],
  },
  end: {
    audience: "Voor gemeenten, budgetcoaches\nen nazorgorganisaties",
    button: "Vraag een pilot aan",
    contact: "Naam · mail · telefoon",
  },
  subtitles: [
    { start: 0.2, end: 2.4, text: "Betaalbuddy voor organisaties." },
    { start: 2.5, end: 4.2, text: "Eén: het gat na het traject." },
    { start: 4.3, end: 6.0, text: "Na het traject doet iemand\nhet weer zelf." },
    { start: 6.1, end: 7.1, text: "Daar zit een gat." },
    { start: 7.3, end: 9.0, text: "Buddy helpt over dat gat heen," },
    { start: 9.0, end: 10.9, text: "met seintjes in de eigen agenda." },
    { start: 11.2, end: 12.9, text: "Twee: zo werkt het." },
    { start: 13.3, end: 17.6, text: "De inwoner stuurt een rekening per mail door\nnaar zijn eigen Buddy-adres." },
    { start: 17.8, end: 21.3, text: "Buddy leest bedrag en datum,\nen zet ze in de agenda." },
    { start: 21.6, end: 24.6, text: "Wanneer het seintje komt,\nkiest de inwoner zelf." },
    { start: 25.0, end: 28.5, text: "Het seintje komt uit de agenda.\nBetalen doet hij zelf." },
    { start: 28.7, end: 30.4, text: "Drie: privacy." },
    { start: 30.9, end: 33.0, text: "Buddy koppelt niet met de bank." },
    { start: 33.3, end: 35.7, text: "Hij ziet alleen wat de inwoner doorstuurt." },
    { start: 35.9, end: 38.2, text: "Na het uitlezen gooit Buddy de mail weg." },
    { start: 38.5, end: 40.3, text: "Vier: samen instellen." },
    { start: 40.8, end: 44.8, text: "Aanmelden, doorstuuradres opslaan,\nagenda op de telefoon." },
    { start: 45.0, end: 47.8, text: "Met een proefrekening zie je\nmeteen of het werkt." },
    { start: 47.9, end: 49.6, text: "Daarna doet de inwoner het zelf." },
    { start: 49.8, end: 51.5, text: "Vijf: een pilot." },
    { start: 51.8, end: 56.3, text: "Start met tien inwoners, twee maanden.\nDaarna evalueren we samen." },
    { start: 56.6, end: 59.4, text: "Vraag een pilot aan." },
  ],
  colors: {
    blue: brand.blue,
    light: brand.light,
    softBlue: brand.blueSoft,
    bodyOnBlue: brand.blueText,
    alert: brand.yellow,
    subtitleInk: brand.ink,
  },
  timing: {
    panel: 0.5,
    cardHold: 2.1,
    firstHold: 3.6,
    crossfade: 0.33,
    bridge: 7.4,
    phone: 4.6,
    forwardAt: 0.9,
    catch: 4.2,
    turn: 3.9,
    notify: 3.6,
    privacy: 7.8,
    setup: 4.8,
    firstStep: 0.8,
    stepGap: 1.1,
    proef: 4.6,
    pilot: 4.8,
    end: 3.3,
  },
  music: "",
  musicVolume: 1,
  showSafeZones: false,
};

export const FPS = 30;
