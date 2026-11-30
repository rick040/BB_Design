Campagnecode: A1 · Campagne: bb_koud_2701

# BetaalBuddy · Instagram Reel-ad, campagne 2701, A1

## "Eén tabblad minder"

**In één zin:** je hoofd staat vol open tabbladen en net de rekening valt eruit; dat is niet slordig maar vol, dus stuur hem door, Buddy zet hem in je agenda en dat tabblad mag dicht.

| | |
|---|---|
| Formaat | 9:16 Reels 1080×1920 (`BB-A1VolHoofd-Reel`) · 4:5 feed 1080×1350 (`BB-A1VolHoofd-Feed`) |
| Lengte | 14,8 s (5 scènes, 30 fps), alles aan te passen in Remotion Studio |
| Laag | Koud, campagne bb_koud_2701, vijfde koude advertentie naast K2, K3, G1, G7. Optimalisatie Initiate checkout |
| Doelgroep | Mensen met een vol hoofd die dingen vergeten of uitstellen, onder wie mensen met ADHD. De ad noemt geen diagnose en geen geldsituatie (Meta-beleid persoonlijke kenmerken): hij gaat over gedrag, niet over wie je bent |
| Safe zone | `adSafeZone` aan: kop, kaarten en knop tussen y=280 en y=1250 in 9:16 |
| Geluid | Werkt zonder geluid. Voice-over is een extra laag |
| Code | `src/vol-hoofd/` · Studio-map `Campagne2701-A1-VolHoofd` · eigen overgangen in `src/vol-hoofd/tabWipes.tsx` |

Hergebruik-check: `git grep` op tabblad/tabbladen in alle 82 remote branches. Alleen C3 gebruikt registertabs als hoofdstukovergang ("tabbladtrek"); geen concept gebruikt een browser met tabbladen als beeld voor je hoofd.

### Hoe dit verschilt van de eerdere concepten

| | K2 | K3 | G1 | G7 | **A1** |
|---|---|---|---|---|---|
| Invalshoek | Aanmaning: €12 wordt €52 | Op jezelf wonen | Jij rijdt, Buddy kijkt vooruit | Verjaardagskalender | **Vol hoofd: niet slordig, gewoon vol** |
| Visueel systeem | Typografisch, rollend bedrag | Kaarten waaieren uit | Navigatie | Wandkalender | **Browservenster met tabbladen als je hoofd** |
| Rol van Buddy | Springt op de rekening | Vangt zeven kaarten | Kijkt vooruit | Schrijft op de kalender | **Vangt de rekening-tab, gooit hem in de agenda, klikt het tabblad dicht** |
| Einde | Terugspoelen | Orde | Rust | Waar je toch al kijkt | **Opluchting: één tabblad minder** |
| Slotbeeld (CTA) | Naast "€12,00 ✓" | Sleutel op zijn hoofd | Navi | Kalender | **Knop schuift in als nieuw tabblad, Buddy leunt er ontspannen tegenaan** |
| Overgangen | Rol-cut | Deuren, flip | Eigen | Ringflip | **Tab-open en tab-dicht (nieuw)** |

---

## Storyboard (gemeten tijden)

### 1 · Hook: "Twintig tabbladen open in je hoofd." (0,00 tot 3,80 s) · licht
- Frame 0: kop staat, browservenster met vier tabbladen (Boodschappen, Sanne jarig, Rekening Zorgverzekeraar in geel, Tandarts bellen).
- Vanaf 0,27 s komt er elke 0,2 s een tabblad bij (Mail Kim terug, Was ophangen, Sportschool, Pakketje ophalen …); de tabs worden steeds smaller, labels vallen weg.
- 2,33 s: de gele rekening-tab wordt eruit gedrukt en valt naar beneden. 2,67 s subregel "Eentje valt er altijd af."

### 2 · "Niet slordig. Gewoon vol." (3,40 tot 6,40 s) · tab-open, licht
- Het volle venster klein bovenin; de gevallen rekening ligt eronder als kaart: Zorgverzekeraar €128,95.
- 4,33 s chip "Vervalt vr 15 jan". 4,73 s subregel "Er past maar zoveel in één hoofd." 5,00 s de kaart wordt grijs: vergeten.

### 3 · "Stuur hem door. Buddy onthoudt." (6,00 tot 9,80 s) · tab-open, blauw
- 6,33 s balk "Doorsturen → jouwcode@in.betaalbuddy.nl" met de rekening-tab eronder.
- 6,73 s de tab vliegt naar Buddy, 7,27 s Buddy vangt hem, 7,67 s gooit hem op vr 15 in de agenda (januari 2027).
- 8,13 s de dag vult blauw: "Betalen €128,95". 8,60 s gele chip met belletje "Seintje: jij kiest wanneer".

### 4 · "Eén tabblad minder." (9,40 tot 12,60 s) · tab-dicht, licht
- Het venster met alle tabs, de rekening-tab breder en geel.
- 9,87 s Buddy springt omhoog, 10,47 s tikt op het kruisje: het tabblad sluit, de rest schuift aan.
- 10,93 s melding in het venster "Zorgverzekeraar staat in je agenda · vr 15 jan ✓". 11,20 s subregel "Jij hoeft het niet te onthouden."

### 5 · CTA (12,20 tot 14,80 s) · tab-open, blauw
- 12,47 s woordmerk, 12,80 s de knop "Start met Buddy" schuift van rechts in als een nieuw tabblad.
- 13,27 s Buddy leunt er met blije ogen tegenaan. 13,40 s subregel "Geen app · geen bankkoppeling".

---

<!-- copycheck:off -->
## Copyregels
- Geen diagnose (ADHD), geen "Heb jij…?", geen geldsituatie: de ad beschrijft gedrag (vol hoofd, vergeten).
- Seintje "op het moment dat jij kiest", geen 7 en 2 dagen. Geen prijs in beeld. Generieke afzender (Zorgverzekeraar).
- Geen rood: de rekening-tab en de chips zijn geel (`alert`).
<!-- copycheck:on -->

## Voice-over (ElevenLabs, Multilingual v2, Speed 1.0)

```
<break time="0.2s" /> Twintig tabbladen open in je hoofd. Eentje valt altijd af. Niet slordig. Gewoon vol. <break time="0.8s" /> Stuur hem door. <break time="0.1s" /> Buddy zet hem in je agenda. <break time="0.5s" /> Dat tabblad mag dicht. Jij hoeft niks te onthouden. Activeer Buddy.
```

| Start (s) | Zin | Beeld (frame-exact) |
|---|---|---|
| 0,2 | Twintig tabbladen open in je hoofd. | Kop staat, tabbladen stromen binnen |
| 2,5 | Eentje valt altijd af. | Rekening-tab valt eruit (2,33 s) |
| 4,0 | Niet slordig. Gewoon vol. | Scène 2: kop, rekening op de grond (3,53 s) |
| 6,3 | Stuur hem door. | Doorsturen-balk (6,33 s) |
| 7,3 | Buddy zet hem in je agenda. | Buddy vangt (7,27 s), datum vult (8,13 s) |
| 9,9 | Dat tabblad mag dicht. | Buddy springt (9,87 s), tikt kruisje (10,47 s) |
| 11,2 | Jij hoeft niks te onthouden. | Subregel (11,20 s) |
| 12,9 | Activeer Buddy. | Knop schuift in (12,80 s) |

Doellengte mp3 ~13,9 s (34 woorden). Beeldmomenten zijn gemeten; spreektijden zijn een schatting (zin 2 en 3 vallen ~0,2 tot 0,3 s na hun beeld). Stem niet gegenereerd.

## Caption (Reels)

```
Twintig tabbladen open in je hoofd, en net die rekening valt eraf. Niet slordig, gewoon vol. 🧠

📩 Stuur je rekening door naar je eigen Buddy-adres
📅 Buddy zet de betaaldatum in je agenda
🔔 Je krijgt een seintje, op het moment dat jij kiest
✅ Dat tabblad mag dicht

Geen app. Geen bankkoppeling. Buddy leest alleen wat jij doorstuurt.

👉 Start via de link in bio

#betaalbuddy #rekeningen #overzicht #volhoofd #geldzaken
```

## Ads Manager (bb_koud_2701)

| Veld | Tekst |
|---|---|
| Naam | `BB_A1_VolHoofd` |
| Video | `renders/BB_A1_VolHoofd_reel.mp4` (Stories, Reels) · `renders/BB_A1_VolHoofd_feed.mp4` (feeds) · omslag `renders/BB_A1_VolHoofd_cover.png` |
| Primaire tekst | Te veel tabbladen open in je hoofd? Stuur je rekening door. Buddy zet hem in je agenda, jij kiest het seintje. (110) |
| Kop | Eén tabblad minder in je hoofd (30) |
| Beschrijving | Geen app. Geen bankkoppeling. |
| Knop | Meer informatie |
| URL | https://betaalbuddy.nl/start-met-betaalbuddy/?utm_source=meta&utm_medium=paid_social&utm_campaign=bb_koud_2701&utm_content=a1_volhoofd |

## Aanpassen en exporteren
- Studio: `npx remotion studio`, map `Campagne2701-A1-VolHoofd`. Alle teksten, tabbladen, bedrag, datum, kleuren en scènelengtes staan in `src/vol-hoofd/schema.ts`.
- `npm run render:vol-hoofd`, `npm run render:vol-hoofd:feed`, `npm run still:vol-hoofd` (frame 50).

## Open controles
- Primaire tekst begint met een vraag over "je hoofd". Dat is gedrag, geen kenmerk, maar keurt Meta hem af: gebruik "Twintig tabbladen open. Eentje valt altijd af. Stuur je rekening door, Buddy zet hem in je agenda."
- Seintje-momenten bevestigen ("jij kiest wanneer").
- Voor organisch bereik onder mensen met ADHD: creators en coaches die zelf over ADHD praten mogen het woord wel gebruiken, in hun eigen post.
