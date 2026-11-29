Campagnecode: G8 · Campagne: bb_rustig_2701 (koud)

# BetaalBuddy · Instagram Reel-ad, campagne "Rustig op tijd", G8

## "Leg ze neer. Buddy houdt ze vast." (jongleren)

**In één zin:** twee vlakke handen jongleren met vijf ballen vol betaaldata; er komt er net één bij, het ritme hapert en de gele bal gaat te hoog; de camera duikt de bal in, Buddy springt op en vangt hem op zijn kop, de handen gooien hem de rest één voor één toe, Buddy legt ze op datum in een rek, het rek blijkt een agenda met een belletje per datum en de handen zijn vrij en zwaaien.

| | |
|---|---|
| Formaat | 9:16 Reels 1080×1920 (`BB-G8Jongleren-Reel`) · 4:5 feed 1080×1350 (`BB-G8Jongleren-Feed`) |
| Lengte | 13,6 s (408 frames, 3 scènes waarvan scène 1 twee koppen heeft; 30 fps), alles aan te passen in Remotion Studio |
| Laag | Koud, knop Meer informatie, utm_content `g8_jongleren` |
| Safe zone | `adSafeZone` aan (default): koppen, datums, agenda en knop tussen y=280 en y=1250 in 9:16 |
| Geluid | Werkt zonder geluid. Voice-over zegt alleen wat in beeld staat |
| Code | `src/jongleren/` · Studio-map `Rustig-G8-Jongleren` · eigen overgang `src/jongleren/ballZoom.tsx` |

### Uniciteitstoets
Gezocht in de CONCEPT-bestanden van deze branch en van alle 82 remote branches op jongleren, circus, ballen, vangen, hoofd vol, mental load, vallende datums en bal-zoom. Het dichtstbij liggen 51 "Alles draait. Niks valt." (draaiende bordjes, circusact), 12 "Laat je hoofd maar leeg" (mental load, Buddy vangt vallende datums) en K3 (Buddy vangt zeven kaarten na elkaar). Een jongleur is in twee eerdere runs afgevallen (te dicht op 12 en 29), maar nooit gebouwd.

| | Concept 51 (bordjes) | Concept 12 (hoofd leeg) | K3 (huurcontract) | **G8** |
|---|---|---|---|---|
| Invalshoek | Alles hooghouden, één valt en wordt aanmaning | Mental load: je hoofd als kalender | Op jezelf: zeven nieuwe rekeningen | **Onthouden lukt, tot er net één bij komt; geen faalmoment** |
| Visueel systeem | Draaiende bordjes op stokken, scherven | Hoofd dat morpht tot kalender | Kaarten waaieren uit tot tegels in een maand | **Vlakke handen in een echt jongleerpatroon (cascade), ballen met grote datums, een smal rek dat een agenda blijkt** |
| Rol van Buddy | Geeft het bordje een zet | Vangt vallende datums | Vangt kaarten en gooit ze op hun datum | **Vangt de ballen op zijn kop, één voor één, en legt ze op datum in het rek (niet gooien)** |
| Einde | Evenwicht | Rust | Een volle maand | **Handen vrij: ze zwaaien, het rek is een agenda met een belletje per datum** |
| Overgang | Omkiepen, draaien | Morph | Deuren, flip, fade | **Bal-zoom (nieuw), twee keer** |

Verschilt van 51 op 5 van 5 punten, van 12 op 4 van 5 (alleen de mental-load-hoek lijkt) en van K3 op 4 van 5 (alleen "vangt meerdere na elkaar" lijkt; hier op zijn kop en neerleggen in plaats van gooien). Geen aanpassing van de metafoor nodig.

**Overgang bal-zoom:** de camera duikt de gele bal in; de oude scène zoomt in op de bal en schuift hem naar het midden, de bal wordt een rond venster waaruit de nieuwe scène groeit, en de gele rand van de bal vliegt langs de randen. Staat niet in de lijst van §2 en niet in G3 (wolkenschuif) of G9 (golfkrimp); het is geen iris (daar onthult een groeiende cirkel een stilstaande scène, hier zoomt de nieuwe scène zelf mee uit de bal) en geen loep of focus pull.

---

## Storyboard (gemeten tijden, `timeline.py`)

### 1 · Hook: "Alle datums in je hoofd houden." (0,00 tot 2,30 s) · licht
- Frame 0: kop staat er helemaal; twee vlakke handen (zachtblauw, mouwen die uit beeld lopen) jongleren al met vijf ballen: 12, 3, 20, 28, 8. Grote cijfers, rechtop, op witte, zachtblauwe en turquoise ballen.
- Cover = frame 20 (0,67 s): kop plus het volle patroon.

### 2 · "Tot er net één bij komt." (2,07 tot 5,80 s) · licht, zelfde shot
- 2,07 tot 2,30 s: de eerste kop vervaagt, de tweede ploppt in (2,23 s).
- 2,60 s: een zesde, gele bal "15" komt van rechtsboven in beeld; 3,13 s de rechterhand vangt hem.
- 3,20 s: het ritme hapert: de handen versnellen, worpen worden ongelijk hoog, alles trilt licht.
- 3,40 s: de gele bal gaat te hoog; 4,27 tot 4,73 s alles vertraagt en staat stil; 4,40 s de gele bal hangt bovenin en wiebelt. Er valt niets.

### 3 · "Leg ze neer. Buddy houdt ze vast." (5,00 tot 11,80 s) · bal-zoom naar blauw
- 5,00 tot 5,80 s: bal-zoom de gele bal in; uit de bal groeit de blauwe scène. Kop vanaf 5,53 s.
- 5,40 s: de gele bal valt; Buddy springt van onderen in beeld en vangt hem precies op tijd op zijn kop (6,00 s), en legt hem in het rek op zijn plek (6,13 tot 6,47 s).
- 6,47 tot 8,13 s: de handen gooien Buddy de andere vier ballen toe, één per 0,33 s. Elke bal landt op zijn kop (squash) en Buddy legt hem op datum in het rek: 3, 8, 12, 15, 20, 28.
- 6,87 s: subregel "Seintje op het moment dat jij kiest."
- 8,00 s: de handen zijn leeg, gaan open en zwaaien.
- 8,67 tot 9,27 s: het rek wordt een agenda: witte kaart "Februari" met agenda-icoon, per bal een regel (Telefoon, Water, Zorg, Energie, Internet, Huur) en een belletje per datum (9,27 tot 9,77 s).

### 4 · CTA (11,00 tot 13,60 s) · bal-zoom, blauw
- 11,00 tot 11,80 s: bal-zoom de gele bal "15" in de agenda in.
- Woordmerk (11,40 s), knop "Zo werkt het" (11,80 s), subregel "Geen app · geen bankkoppeling" (12,20 s). Buddy hopt een keer; de twee lege handen zwaaien vanuit de onderhoeken.

**Afwijkingen van de brief**
- Lengte 13,6 s in plaats van 12 s: drie koppen die elk minstens 2 s volledig leesbaar zijn, plus zes ballen die Buddy één voor één neerlegt en een agenda die lang genoeg staat om te lezen.
- Scène 2 heeft een eigen kop ("Tot er net één bij komt.", uit de Ads Manager-tekst), zodat het haperen zonder geluid te volgen is; de brief had daar geen kop.
- Vijf ballen bij de start (12, 3, 20, 28 en 8) en de zesde is "15"; de brief noemde 12, 20, 28 en 3 als voorbeeld.
- Buddy vangt de ballen op zijn kop (hij heeft geen armen) en de handen gooien ze hem toe; zo is het vangen eigen en niet het gooien op datum uit K3 en 62.
- Het "weekrek" is een smal rek met zes plekken, op datumvolgorde; het wordt een maandoverzicht (februari) omdat de datums over de hele maand vallen.
- De bal-zoom zit er twee keer in (naar scène 3 en naar de CTA), net als de vliegtuig-wipe in G10.

<!-- copycheck:off -->
## Copyregels
- Geen prijs in beeld (alleen G4). Geen "30 dagen geld terug" in beeld; staat ook niet in de Ads Manager-teksten van deze brief.
- Geen rood: de extra bal en de rand van de bal-zoom zijn geel (`colors.alert`). Gecontroleerd op elk zesde frame van de MP4: geen roodachtige pixels.
- Handen als vlakke vormen zonder huidskleur, mouwen in blueDim, manchet wit.
- Labels in de agenda zijn generiek (Telefoon, Water, Zorg, Energie, Internet, Huur); geen merknamen of logo's. Datums en maand zijn voorbeelden (props `balls`, `extra`, `rack.month`).
- Het belletje per datum staat voor het seintje van je eigen agenda; geen app, geen mail-seintje. "Op het moment dat jij kiest" belooft geen vaste keuzes.
- Geen faalmoment: er valt geen bal op de grond. Geen woord "schuld", geen aanspreken op financiële situatie; "Alle datums in je hoofd houden." gaat over onthouden, niet over geldzorgen.
<!-- copycheck:on -->

## Voice-over (ElevenLabs, Multilingual v2, Speed 0,95, rustige stem)

Stem niet gegenereerd (ElevenLabs-credits zijn op). Paste-blok:

```
<break time="0.2s" /> Alle datums in je hoofd houden. <break time="0.3s" /> Tot er net één bij komt. <break time="1.5s" /> Leg ze neer. Buddy houdt ze vast. <break time="0.9s" /> Met een seintje op het moment dat jij kiest. <break time="0.9s" /> Zo werkt het.
```

| Start (s) | Zin | Beeld (frame-exact) |
|---|---|---|
| 0,2 | Alle datums in je hoofd houden. | Kop 1 en de jonglerende handen (frame 0) |
| 2,4 | Tot er net één bij komt. | Kop 2 (2,23 s), gele bal komt binnen (2,60 s) |
| 5,6 | Leg ze neer. Buddy houdt ze vast. | Kop 3 (5,53 s), Buddy vangt de gele bal (6,00 s) |
| 8,7 | Met een seintje op het moment dat jij kiest. | Subregel (6,87 s), rek wordt agenda (8,67 s), belletjes (9,27 s) |
| 11,8 | Zo werkt het. | Knop "Zo werkt het" (11,80 s) |

Doellengte mp3: ongeveer 12,8 s (27 woorden). Klopt hij niet: breaks korter of langer maken, of per zin genereren en op de cue-tijden zetten. Zet de mp3 in `public/` en de bestandsnaam in de prop `music` (`musicVolume` 1).

## Ads Manager (bb_rustig_2701, koud)

| Veld | Tekst (uit de brief) |
|---|---|
| Primaire tekst | Alle betaaldata in je hoofd houden lukt, tot er net één bij komt. Stuur je rekeningen door naar Buddy en ze staan in je agenda, met een seintje wanneer jij wilt. Dan heb je je handen weer vrij. |
| Kop | Leg ze neer. Buddy houdt ze vast. |
| Beschrijving | Geen app. Geen bankkoppeling. |
| Knop | Meer informatie |
| URL | https://betaalbuddy.nl/rustig-op-tijd/?utm_source=meta&utm_medium=paid_social&utm_campaign=bb_rustig_2701&utm_content=g8_jongleren (tot de hoekpagina live is: `https://betaalbuddy.nl/start-met-betaalbuddy/` met dezelfde parameters) |

Klopt met beeld en changelog; geen voorstel tot wijziging.

## Caption (organisch)

```
Alle betaaldata onthouden lukt prima. Tot er net één bij komt. 🤹

📩 Stuur je rekening door naar je eigen Buddy-adres
📅 Buddy zet de betaaldatum in je agenda
🔔 Je krijgt een seintje op je telefoon, op het moment dat jij kiest

Betalen doe je zelf. Geen app. Geen bankkoppeling. Dan heb je je handen weer vrij.

👉 Kijk hoe het werkt via de link in bio

#betaalbuddy #rekeningen #geldzaken #rustigoptijd #overzicht

Betaalbuddy is geen schuldhulp en betaalt niets voor je. Zorgen over geld? Bel gratis en anoniem met Geldfit: 0800-8115.
```

## Open controles
- **Seintje-momenten:** de changelog bevestigt "Jij kiest wanneer", niet welke keuzes er precies zijn. In beeld staat alleen "op het moment dat jij kiest" plus een belletje per datum; geen exacte keuze.
- **Hoekpagina** `/rustig-op-tijd/` bestaat nog niet.
- **Geldfit-regel** in de caption: akkoord van Rick staat nog open (changelog 29 nov). Het woord "gratis" in die regel slaat op Geldfit, niet op Buddy.
- **Lengte** 13,6 s tegen 12 s in de brief (zie afwijkingen): akkoord van Rick of inkorten via `timing` (bijvoorbeeld `rack` naar 6,2 s; de agenda staat dan korter in beeld).
- **Stem** niet gegenereerd (ElevenLabs-credits zijn op); de cue-tijden zijn berekend, niet gemeten op een mp3.
- **Studio** is niet geopend; de composities zijn gecontroleerd met `tsc`, stills en de MP4-renders.
