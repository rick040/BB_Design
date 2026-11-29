Campagnecode: C1 · Campagne: bb_rustig_2701 (organisch en LinkedIn)

# BetaalBuddy · animatie voor coaches en organisaties, campagne "Rustig op tijd", C1

## "Samen instellen. Eén kop koffie."

**In één zin:** voor budgetcoaches, maatjes en wijkteams: aan tafel zet je Buddy samen met een inwoner in drie stappen op zijn telefoon, en terwijl de stappen afgevinkt worden zakt de koffie in de kopjes; daarna komt een proefrekening als seintje in de eigen agenda en doet de inwoner het zelf.

| | |
|---|---|
| Formaat | 9:16 Reel 1080×1920 (`BB-C1SamenInstellen-Reel`) · 4:5 feed 1080×1350 (`BB-C1SamenInstellen-Feed`) · 1:1 LinkedIn 1080×1080 (`BB-C1SamenInstellen-Square`) |
| Lengte | 15,0 s (450 frames, 30 fps; 3 scènes, scène 1 en 2 uit de brief zijn één shot), alles aan te passen in Remotion Studio |
| Laag | Organisch en LinkedIn, geen advertentie. Materiaal voor mails, LinkedIn en de one-pager. Bestemming: `betaalbuddy.nl/organisaties/` (nog te maken) |
| Safe zone | `adSafeZone` aan (default), ook al is dit organisch: in 9:16 staan koppen, stappen, seintje en knop tussen y=280 en y=1250 |
| Geluid | Werkt zonder geluid. Voice-over zegt alleen wat in beeld staat |
| Code | `src/samen-instellen/` · Studio-map `Rustig-C1-SamenInstellen` · overgang `src/samen-instellen/koffiepeil.tsx` |

### Uniciteitstoets
Gezocht in alle CONCEPT-bestanden op alle branches (`git grep` op koffie, kopje, instellen, instelwizard): geen eerder concept met koffie of samen instellen. Wel verwant: G11 (wordt parallel gebouwd, ook een tafel met twee koffiekopjes), W1 en G10 (uitleg in drie stappen).

| | G11 (Vanaf nu zelf, brief) | W1 (Zo werkt het) | G10 (Vliegtuigje) | **C1** |
|---|---|---|---|---|
| Invalshoek | Noor na het traject: spannend om het weer zelf te doen | Uitleg voor de consument | Uitleg voor de consument, rustig | **De coach: een hulpmiddel dat je in één gesprek samen instelt** |
| Visueel systeem | Tafel van bovenaf, map "Afgerond", silhouet | Telefoon-UI met de echte flow | Rekening vouwt tot vliegtuigje | **Tafel van opzij, twee glazen kopjes waarin de koffie per stap zakt (de koffie is de klok), telefoon met een instelpagina en drie stappen die afgevinkt worden** |
| Rol van Buddy | Springt uit de map, vult de agenda | Kijkt mee naast de agenda | Vangt en vouwt open | **Bijrol: komt op het seintje staan en huppelt tussen de lege kopjes** |
| Einde | Start met Buddy | Start met Buddy + prijs | Vliegtuigje wordt de knop | **"Voor budgetcoaches, maatjes en wijkteams", knop "Vraag een pilot aan", twee lege kopjes** |
| Overgang | Map die openklapt | Sheet omhoog, slide | Vliegtuig-wipe, fade | **Koffiepeil (nieuw): een koffie-oppervlak met crème en belletjes zakt door het hele beeld; erboven verschijnt de volgende scène** |

Verschilt van G11 op 4 van 5 punten (alleen "koffie op tafel" is gedeeld, maar van opzij in plaats van van bovenaf, zonder map, met de dalende koffie als hoofdbeeld) en van W1 en G10 op 4 van 5 (drie stappen delen ze, maar hier zijn het instelstappen, geen gebruiksstappen). **Overgang:** koffiepeil staat niet in de lijst van §2 en ook niet bij G3 (wolkenschuif), G9 (golfkrimp), G4 (hangkaartje-flip) of G12 (seintje-uitklap). Het is geen "vloed" (die stijgt) en geen gewone wipe (die heeft een rechte rand): het golvende koffieoppervlak zakt van boven naar beneden, alsof het beeld een glas is dat leeggedronken wordt.

---

## Storyboard (gemeten tijden, timeline.py)

### 1+2 · "Samen instellen. Eén kop koffie." (0,00 tot 8,50 s) · licht, één shot
- Frame 0: kop volledig, tafel van opzij, links en rechts een vol glas koffie op een schoteltje met stoom, in het midden een telefoon met een webpagina (adresbalk "betaalbuddy.nl", titel "Instellen") en drie lege, gestippelde vakken.
- 2,50 s: stap 1 "Aanmelden" plopt in het eerste vak; 3,03 s het rondje met de 1 wordt een vinkje; 3,17 s de koffie in beide kopjes zakt een streepje (met een klein golfje).
- 4,00 s: stap 2 "Doorstuuradres opslaan"; 4,53 s vinkje; koffie zakt.
- 5,50 s: stap 3 "Agenda op de telefoon"; 6,03 s vinkje; koffie zakt tot een bodempje (6,77 s), de stoom is bijna weg.

### Overgang koffiepeil (7,80 tot 8,50 s)
- Het koffieoppervlak zakt door het hele beeld; erboven komt de blauwe scène.

### 3 · "Daarna doet de inwoner het zelf." (7,80 tot 12,30 s) · blauw
- Kop vanaf 7,93 s (volledig rond 8,8 s). Zelfde tafel, de kopjes zijn leeg.
- Op de telefoon een mail "Proefrekening · Even testen", "Vóór vr 18 dec". 8,47 s tik op Doorsturen, 8,73 s "✓ Doorgestuurd".
- 9,13 s de agenda schuift in: "vrijdag 18 december", 9,53 s blok "Proefrekening" met belletje.
- 9,87 s grote melding van de agenda over de telefoon: "Agenda · nu", "Proefrekening · over 7 dagen", "Betalen vóór vr 18 dec". 10,27 s Buddy komt achter de melding omhoog en kijkt ernaar; 10,33 s korte, zachte zoem.

### Overgang koffiepeil (11,60 tot 12,30 s)

### 4 · CTA (11,60 tot 15,00 s) · blauw
- 12,00 s woordmerk, 12,33 s regel "Voor budgetcoaches, maatjes en wijkteams", 12,73 s knop "Vraag een pilot aan". Op de tafel de twee lege kopjes; 12,87 s Buddy maakt er tussenin een klein sprongetje.

**Coverframe:** frame 150 (5,0 s) van de Reel: kop, twee stappen afgevinkt, koffie half (`renders/BB_C1_SamenInstellen_cover.png`).

**Afwijkingen van de brief**
- De tafel staat van opzij in plaats van van bovenaf: alleen zo is het dalende koffieniveau als klok te lezen, en het maakt C1 herkenbaar anders dan G11 (tafel van bovenaf).
- Glazen kopjes in plaats van gewone koffiekopjes, zodat je het niveau ziet zakken; kleine maatstreepjes op het glas markeren de drie stappen.
- Scène 1 en 2 zijn één shot; de kop "Samen instellen. Eén kop koffie." blijft staan tot de overgang (scène 2 had in de brief geen eigen kop).
- De stappen staan zonder "1." in de tekst; het nummer staat in het rondje dat een vinkje wordt.
- Scène 3 begint op 7,80 s (overgang tot 8,50 s) en de CTA op 11,60 s (tot 12,30 s) in plaats van op 8,0 en 12,0 s, door de overgang van 0,7 s.
- De koffie zakt in drie stappen tot een bodempje; de overgang is de laatste slok, in scène 3 zijn de kopjes leeg.
- Buddy staat niet in de brief; hij heeft een kleine bijrol (op het seintje, sprongetje in de CTA). Het seintje komt van "Agenda", niet van Buddy.
- Adresbalk "betaalbuddy.nl" op de telefoon, zodat het een webpagina is en geen app.
- De proefrekening heeft geen bedrag.
- De koffiepeil-overgang zit twee keer in de video (naar scène 3 en naar de CTA).
- Formaten: in 4:5 is het beeld groter getekend (schaal 0,9 in plaats van 0,78, er was hoogte over); in 1:1 schuift het beeld iets omlaag zodat de telefoon vrij blijft van de kop.

<!-- copycheck:off -->
## Copyregels
- Geen prijs, geen "30 dagen geld terug", geen tijdclaim in minuten. "Eén kop koffie" is beeldspraak, geen tijd.
- Geen activatiecodes in beeld (nog niet live). Geen namen of logo's van gemeenten of organisaties.
- Geen rood: accent in blauw, koffie in bruin en crème. Afzender "Proefrekening" is generiek; datums zijn voorbeelden.
- Seintje komt van "Agenda" met een generiek agenda-icoon (geen app). "over 7 dagen" is een voorbeeld van een zelfgekozen moment.
- Doelgroep is de professional; het woord "schuld" staat niet in beeld, de kijker wordt niet aangesproken op zijn financiële situatie.
<!-- copycheck:on -->

## Voice-over (ElevenLabs, Multilingual v2, Speed 0,95, rustige stem)

Niet gegenereerd (ElevenLabs-credits zijn op). De regel "Voor budgetcoaches, maatjes en wijkteams" wordt niet uitgesproken: hij komt pas op 12,33 s in beeld en dan past de zin er niet meer bij voor het einde; hij staat wel in beeld en in de teksten.

```
<break time="0.2s" /> Samen instellen. Eén kop koffie. <break time="0.3s" /> Aanmelden. <break time="0.8s" /> Doorstuuradres opslaan. <break time="0.3s" /> Agenda op de telefoon. <break time="1.8s" /> Daarna doet de inwoner het zelf. <break time="2.2s" /> Vraag een pilot aan.
```

| Start (s) | Zin | Beeld (frame-exact) |
|---|---|---|
| 0,2 | Samen instellen. Eén kop koffie. | Kop, kopjes vol, telefoon (frame 0) |
| 2,5 | Aanmelden. | Stap 1 plopt (2,50 s), vinkje 3,03 s |
| 4,0 | Doorstuuradres opslaan. | Stap 2 (4,00 s), vinkje 4,53 s |
| 5,5 | Agenda op de telefoon. | Stap 3 (5,50 s), vinkje 6,03 s |
| 8,6 | Daarna doet de inwoner het zelf. | Kop 2 (7,93 s, volledig ~8,8 s), doorsturen 8,47 s |
| 12,8 | Vraag een pilot aan. | Knop (12,73 s) |

Doellengte mp3: ~14,0 s (22 woorden). Klopt hij niet: breaks korter of langer maken, of per zin genereren en op de cue-tijden zetten. Zet de mp3 in `public/` en de bestandsnaam in de prop `music` (`musicVolume` 1).

## LinkedIn-tekst (letterlijk uit de brief)

```
Een tool voor nazorg werkt alleen als je hem samen met een inwoner kunt instellen. Bij Betaalbuddy duurt dat één kop koffie: aanmelden, doorstuuradres opslaan, agenda op de telefoon. Daarna stuurt de inwoner zijn rekeningen zelf door en krijgt hij een seintje in zijn eigen agenda. Geen bankkoppeling, niemand leest de mailbox. Ik zoek drie organisaties in regio Eindhoven voor een kleine pilot.
```

Klopt met beeld en productuitleg; geen voorstel tot wijziging. Gebruik bij voorkeur de Square-versie (`_1x1.mp4`).

## Caption (organisch, Instagram en Facebook)

```
Voor budgetcoaches, maatjes en wijkteams ☕

Betaalbuddy stel je samen met een inwoner in, in één gesprek:
1️⃣ Aanmelden
2️⃣ Doorstuuradres opslaan
3️⃣ Agenda op de telefoon

Daarna stuurt de inwoner zijn rekeningen zelf door. De betaaldatum komt in zijn eigen agenda, met een seintje op het moment dat hij kiest. Betalen doet hij zelf. Geen app, geen bankkoppeling, niemand leest de mailbox.

Werk je in nazorg of budgetcoaching? Vraag een pilot aan via de link in bio.

#betaalbuddy #nazorg #budgetcoach #wijkteam #rustigoptijd

Betaalbuddy is geen schuldhulp en betaalt niets voor je. Zorgen over geld? Bel gratis en anoniem met Geldfit: 0800-8115.
```

## Herbruikbaar voor C3 ("Samen instellen", 10 s)
- `scenes/SetupScene.tsx`: `SetupScene` (props `setup`, `coffee`, `firstStep`, `stepGap` in frames; voor 10 s bijvoorbeeld `firstStep` 20 en `stepGap` 30), plus `StepsScreen`, `SetupTable`, `coffeeAt` en `STEP_T`.
- `scenes/ProefScene.tsx`: `ProefScene` (proefrekening, agenda, seintje) en `PROEF_T`.
- `CoffeeCup.tsx` (glas met niveau, golfje, stoom), `TableStage.tsx` (`C1Stage`, `Table`, posities), `koffiepeil.tsx` (overgang).
- Let op voor 16:9: `useIsSquare()` geeft ook bij 1920×1080 true (verhouding < 1,15), dus daar schuift het beeld 52 stage-pixels omlaag; controleer de Wide-stills van C3 apart.

## Open controles
- **Instelstappen:** de brief noemt drie stappen; de echte instelwizard heeft er meer (startmail, adres en agendalink, doorsturen, agenda, proefmail). Rick: kloppen de drie labels?
- **Adresbalk** "betaalbuddy.nl" op de telefoon (prop `setup.url`): klopt dat de wizard daar draait, of liever weglaten?
- **Proefrekening:** bestaat de proefmail zo in de wizard (een testmail die als agenda-item en seintje terugkomt)? Naam "Proefrekening" en "Even testen" zijn voorbeelden.
- **Seintje-momenten:** "over 7 dagen" is een voorbeeld; de exacte keuzes zijn nog niet bevestigd.
- **Bestemming** `betaalbuddy.nl/organisaties/` bestaat nog niet.
- **Geldfit-regel** in de caption: akkoord van Rick staat nog open. "gratis" slaat op Geldfit.
- **Tekstgrootte 1:1:** de stappen zijn in de Square ongeveer 29 px hoog op 1080; op LinkedIn op een telefoon is dat klein maar leesbaar. Eventueel de stappen in 1:1 groter zetten.
- **G11:** wordt parallel gebouwd; check samen of de twee koffiebeelden naast elkaar niet te veel op elkaar lijken.
- **Stem** niet gegenereerd.
