Campagnecode: G3 · Campagne: bb_rustig_2701 (koud)

# BetaalBuddy · Instagram Reel-ad, campagne "Rustig op tijd", G3

## "Die mail laat je liever even dicht." (het wolkje)

**In één zin:** boven een mail die je liever niet opent hangt een klein regenwolkje; je stuurt hem door, Buddy blaast het wolkje weg, bedrag en datum springen in je agenda en bij het seintje komt er een zonnetje op.

| | |
|---|---|
| Formaat | 9:16 Reels 1080×1920 (`BB-G3Wolkje-Reel`) · 4:5 feed 1080×1350 (`BB-G3Wolkje-Feed`) |
| Lengte | 13,8 s (4 scènes, scène 1 heeft twee koppen; 30 fps, 414 frames), alles aan te passen in Remotion Studio |
| Laag | Koud, knop Meer informatie, utm_content `g3_wolkje` |
| Safe zone | `adSafeZone` aan (default): koppen, bedragen en knop tussen y=280 en y=1250 in 9:16 |
| Geluid | Werkt zonder geluid. Voice-over zegt alleen wat in beeld staat |
| Code | `src/wolkje/` · Studio-map `Rustig-G3-Wolkje` · hergebruikt `src/rustig/AgendaLockScreen.tsx` en het agenda-icoon uit `src/zo-werkt-het/` |

### Uniciteitstoets
Vergeleken met de CONCEPT-bestanden in deze branch en op de remote branches (gezocht op wolk, regen, onweer, zonnetje, envelop, doorsturen). Het dichtstbij liggen concept 89 (donkere AI-wolk boven een rekening), 62 (wegleggen werkt niet) en K2 (kale envelop als aanmaning).

| | Concept 89 (metronoom) | Concept 62 (boemerang) | K2 (twaalf wordt 52) | **G3** |
|---|---|---|---|---|
| Invalshoek | Geen AI: Buddy leest vaste velden | Wegleggen werkt niet, hij komt terug | Aanmaning en incassokosten | **Een mail die je liever niet opent; het gevoel herkennen zonder schaamte** |
| Visueel systeem | Metronoom, rekening met vier rijen, AI-wolk die gokt | Vluchtbanen, boemerang | Typografisch, oplopend bedrag | **Envelop-icoon met een regenwolkje, duim op Doorsturen, agenda-item, zonnetje** |
| Rol van Buddy | Rijdt op het slingergewicht, tikt velden af | Vangt de boemerang | Springt op de rekening | **Blaast het wolkje weg (bolle wangen, squash), haalt bedrag en datum eruit** |
| Einde | Slinger stil, "op de maat" | Omkering | Terugspoelen: het blijft €12 | **Zonnetje op het seintje en achter Buddy bij de knop** |
| Overgangen | Blauwe vloed, slinger, zijwaarts doorschuiven | Swing, spin-return | Rol-cut | **Wolkenschuif (nieuw, `src/wolkje/cloudDrift.tsx`)** |

Verschilt van 89 op 4 van 5 punten (alleen het donkere wolkje als beeldelement is verwant, met een andere rol), van 62 op 4 van 5 en van K2 op 5 van 5. Geen aanpassing van de metafoor nodig. De wolkenschuif is een wolkenbank van ronde puffen die zijwaarts door het hele beeld drijft en de nieuwe scène achter zijn bobbelige rand achterlaat; dat is iets anders dan de gedachtewolk van concept 12 (een ballon die vanuit één punt groeit) en staat niet in de lijst van §2.

---

## Storyboard (gemeten tijden, timeline.py)

### 1 · Hook: "Die mail laat je liever even dicht." (0,00 tot 3,00 s) · licht
- Frame 0: kop volledig, groot envelop-icoon (geen tekst, geen brief) met een blauw ongelezen-bolletje, erboven een klein donker wolkje (#111827) dat zacht regent.
- 1,33 s: de envelop zakt een klein stukje onder de regen; 1,93 s het wolkje zwelt één keer zacht op.

### 2 · "Stuur hem door." (3,00 tot 6,00 s) · licht, zelfde shot
- 2,73 s: knop "Doorsturen" ploept onder de envelop; 3,03 s kop wisselt.
- 3,47 s: een duim tikt op Doorsturen (ring om de tik).
- 3,80 s: de envelop vliegt rechtsboven weg; 4,00 s het wolkje drijft er traag achteraan, nog miezerend.
- 4,13 s: de knop wordt "✓ Doorgestuurd".

### 3 · "Buddy zet de datum klaar." (5,50 tot 9,50 s) · wolkenschuif naar blauw
- De envelop komt met het wolkje erboven rechtsboven weer binnen (5,50 tot 6,23 s).
- 6,23 s: Buddy ademt in (rekt, bolle wangen); 6,63 s hij blaast (plat en breed), drie windstreepjes gaan naar het wolkje, de regen stopt en het wolkje waait rechtsboven weg.
- 7,23 s: agenda-item "Rekening betalen" met agenda-icoon 28.
- 7,43 s: de klep van de envelop gaat open; 7,63 en 7,80 s "€86,40" en "28 jan" springen eruit (chips met gele rand).
- 8,10 tot 8,77 s: de chips vliegen in het agenda-item: "€86,40 · 28 jan". 8,83 s Buddy maakt een hupje.

### 4 · "Jij krijgt op tijd een seintje." (9,00 tot 11,80 s) · wolkenschuif (wit, van rechts), blauw
- Vergrendelscherm "donderdag 21 januari, 09:00". 9,33 s grote melding van je agenda: "Rekening · over 7 dagen", "Betaal €86,40 · 28 jan". 9,73 s korte, zachte zoem.
- 9,87 s: een klein geel zonnetje komt op op de hoek van de melding. Buddy kijkt ernaar.

### 5 · CTA (11,30 tot 13,80 s) · wolkenschuif (wit, van links), blauw
- 11,57 s woordmerk; 11,70 s het zonnetje komt op achter Buddy; 11,90 s knop "Zo werkt het"; 12,30 s subregel "Geen app · geen bankkoppeling".

**Coverframe:** frame 30 (1,0 s): kop, envelop en regenwolkje volledig in beeld (`renders/BB_G3_Wolkje_cover.png`).

**Afwijkingen van de brief**
- Lengte 13,8 s in plaats van 13 s: vier koppen die elk minstens 2 s volledig leesbaar zijn, plus een losse eindscène.
- De kop van scène 3 ("Buddy zet de datum klaar. Jij krijgt op tijd een seintje.") is in twee koppen gesplitst met elk een eigen scène, zodat geen kop drie of vier regels wordt.
- Het seintje met zonnetje is een eigen scène (vergrendelscherm met grote agenda-melding, zoals G10 en G2), in plaats van een moment binnen scène 3.
- Scène 1 en 2 zijn één doorlopend shot; de overgang van licht naar blauw is de wolkenschuif na het doorsturen.
- De envelop vliegt rechtsboven weg en komt in scène 3 van rechtsboven weer binnen, zodat Buddy niet door de envelop heen wordt gekruist.

<!-- copycheck:off -->
## Copyregels
- Geen prijs in beeld (alleen G4). Geen "30 dagen geld terug" in beeld; alleen in de Ads Manager-teksten.
- Geen rood: chips met gele rand (#FFCE31), zonnetje geel. Donker #111827 alleen voor het wolkje.
- De envelop is een kaal icoon: geen tekst, geen afzender, geen bedrag, niets wat op een aanmaning lijkt. Bedrag en datum verschijnen pas als chips na het doorsturen.
- Agenda-titel generiek: "Rekening betalen" / melding "Rekening · over 7 dagen". Geen merknamen.
- Seintje komt van "Agenda" met een generiek agenda-icoon (geen app). "over 7 dagen" is een voorbeeld van een zelfgekozen moment (prop `notify.line1`).
- Geen woord "schuld", geen aanspreken op financiële situatie. De kop beschrijft een herkenbaar gevoel ("Die mail laat je liever even dicht."), geen situatie.
- Data: 28 jan 2027 is een donderdag, dus het seintje een week eerder valt op donderdag 21 januari.
<!-- copycheck:on -->

## Voice-over (ElevenLabs, Multilingual v2, Speed 0,95, rustige stem)

```
<break time="0.2s" /> Die mail laat je liever even dicht. <break time="0.5s" /> Stuur hem door. <break time="1.8s" /> Buddy zet de datum klaar. <break time="1.5s" /> Jij krijgt op tijd een seintje. <break time="0.6s" /> Zo werkt het.
```

| Start (s) | Zin | Beeld (frame-exact) |
|---|---|---|
| 0,2 | Die mail laat je liever even dicht. | Kop, envelop en regenwolkje (frame 0) |
| 3,1 | Stuur hem door. | Kop 2 (3,03 s), tik op Doorsturen (3,47 s) |
| 6,0 | Buddy zet de datum klaar. | Kop 3 (vanaf 5,63 s), Buddy blaast (6,63 s), chips landen (8,77 s) |
| 9,3 | Jij krijgt op tijd een seintje. | Kop 4 (9,07 s), melding (9,33 s), zonnetje (9,87 s) |
| 11,9 | Zo werkt het. | Knop "Zo werkt het" (11,90 s) |

Doellengte mp3: ~12,8 s (24 woorden). Klopt hij niet: breaks korter of langer maken, of per zin genereren en op de cue-tijden zetten. Zet de mp3 in `public/` en de bestandsnaam in de prop `music` (`musicVolume` 1). Stem niet gegenereerd (ElevenLabs-credits zijn op).

## Ads Manager (bb_rustig_2701, koud)

| Veld | Tekst (uit de brief) |
|---|---|
| Primaire tekst | Sommige mails maak je liever even niet open. Snap ik. Stuur hem door naar je eigen Buddy-adres. Buddy haalt het bedrag en de betaaldatum eruit, zet ze in je agenda en geeft je op tijd een seintje. Dan hoef je er tot die tijd niet steeds aan te denken. |
| Kop | Die mail mag even dicht blijven |
| Beschrijving | Geen app. Geen bankkoppeling. |
| Knop | Meer informatie |
| URL | https://betaalbuddy.nl/rustig-op-tijd/?utm_source=meta&utm_medium=paid_social&utm_campaign=bb_rustig_2701&utm_content=g3_wolkje (tot de hoekpagina live is: `https://betaalbuddy.nl/start-met-betaalbuddy/` met dezelfde parameters) |

Klopt met beeld en productuitleg; geen voorstel tot wijziging. Let op: "Snap ik." is ik-vorm (Buddy of Rick als afzender); dat past bij de toon, maar staat verder nergens in de campagne.

## Caption (organisch)

```
Sommige mails laat je liever even dicht. Dat mag. ☁️

Stuur hem door naar je eigen Buddy-adres. Buddy haalt het bedrag en de betaaldatum eruit en zet ze in je agenda. Op het moment dat jij kiest, krijg je een seintje op je telefoon. ☀️

Betalen doe je zelf. Geen app. Geen bankkoppeling.

👉 Zo werkt het: link in bio

#betaalbuddy #rekeningen #geldzaken #rustigoptijd #budgetteren

Betaalbuddy is geen schuldhulp en betaalt niets voor je. Zorgen over geld? Bel gratis en anoniem met Geldfit: 0800-8115.
```

## Open controles
- **Seintje-momenten:** de changelog bevestigt "Jij kiest wanneer", niet welke keuzes er precies zijn. "over 7 dagen" staat als voorbeeld in beeld (en "Op het moment dat jij kiest" in de caption).
- **"Snap ik."** in de primaire tekst: ik-vorm, akkoord van Rick of dat zo blijft.
- **Hoekpagina** `/rustig-op-tijd/` bestaat nog niet.
- **Geldfit-regel** in de caption: akkoord van Rick staat nog open (changelog 29 nov). Het woord "gratis" in die regel slaat op Geldfit, niet op Buddy.
- **Duim** is een vlakke vorm in zachtblauw (geen huidskleur), bewust neutraal; even kijken of dat als duim leest.
- **Stem** niet gegenereerd (ElevenLabs-credits zijn op).
