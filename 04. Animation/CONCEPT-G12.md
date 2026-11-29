Campagnecode: G12 · Campagne: bb_rustig_2701 (koud)

# BetaalBuddy · Instagram Reel-ad, campagne "Rustig op tijd", G12

## "Zie hem op tijd aankomen." (domino)

**In één zin:** een rij dominostenen (Rekening, Herinnering, Aanmaning, Extra kosten, Stress) begint te vallen; dan valt er een seintje van je agenda in beeld, Buddy springt in het gat en vangt de eerste steen op, en als jij betaalt staat hij weer recht.

| | |
|---|---|
| Formaat | 9:16 Reels 1080×1920 (`BB-G12Domino-Reel`) · 4:5 feed 1080×1350 (`BB-G12Domino-Feed`) |
| Lengte | 11,9 s (357 frames, 30 fps; 2 shots, elk met twee storyboardscènes), alles aan te passen in Remotion Studio |
| Laag | Koud, knop Meer informatie, utm_content `g12_domino` |
| Safe zone | `adSafeZone` aan (default): koppen, chip en knop tussen y=280 en y=1250 in 9:16 |
| Geluid | Werkt zonder geluid. Voice-over zegt alleen wat in beeld staat |
| Code | `src/domino/` · Studio-map `Rustig-G12-Domino` · overgang `src/domino/seintjeUitklap.tsx` |

### Uniciteitstoets
Vergeleken met de CONCEPT-bestanden op alle 81 remote branches en met `CONCEPTEN.md`. Raakvlakken gevonden met: 82 "domino" (alleen bekend uit de tabel in CONCEPT-90, geen eigen bestand gepusht), K2 "Twaalf wordt tweeënvijftig" (terugspoelen), 124 "sneeuwbal" (spoelt terug; niet gepusht, alleen bekend uit de opdracht), 7 "wiebeltoren" en 33 "sneeuwbal" (klein begin, groot gevolg; bekend uit 51 en 55).

| | 82 domino | K2 Twaalf wordt 52 | 124 sneeuwbal | **G12** |
|---|---|---|---|---|
| Invalshoek | Herinnering komt nooit gelegen | Rekensom: €12 kan €52 worden | Klein begin, groot gevolg | **Eén blijvende rekening zet een keten in gang; met een seintje zie je hem aankomen (geen bedragen)** |
| Visueel systeem | Vallende stenen | Typografisch: één bedrag rolt op | Sneeuwbal | **Rij dominostenen die steeds groter worden, woord op elke steen; licht naar blauw** |
| Rol van Buddy | Geeft een duwtje | Springt op de rekening, chip seintje vooraf | onbekend | **Springt in het gat na de eerste steen en vangt hem op; jij betaalt, dan staat de steen weer recht** |
| Einde | Stenen drukken de knop in | Terugspoelen: het blijft €12 | Terugspoelen | **Geen terugspoelen: de rij blijft staan en krimpt tot een rijtje onder woordmerk en knop, Buddy naast "Rekening"** |
| Overgang | topple, slab | rol-cut omhoog, rol-cut omlaag | onbekend | **Seintje-uitklap (nieuw): een agenda-melding valt bovenin het beeld, zoemt en klapt uit tot de blauwe scène** |

Verschilt van 82 op 4 van 5 punten (alleen het beeld van dominostenen is gelijk) en van K2 op 5 van 5.
**Aanpassing ten opzichte van de brief:** "alles spoelt terug" is vervangen door "het seintje valt in beeld en Buddy vangt de steen op", omdat terugspoelen al in K2 en 124 zit en G12 anders met K2 maar op 2 van 5 punten zou verschillen (zelfde einde en een te verwante rol voor het seintje).

---

## Storyboard (gemeten tijden, timeline.py)

### 1 · Hook: "Eén rekening kan veel omgooien." (0,00 tot 2,40 s) · licht
- Frame 0: kop staat er volledig. Vijf blauwe dominostenen op een vloerlijn, elk iets groter dan de vorige: Rekening, Herinnering, Aanmaning, Extra kosten, Stress (woord loopt omhoog over de steen, twee stippen boven een streep). De eerste steen wiebelt al, met twee bewegingsstreepjes ernaast; het wiebelen wordt steeds iets groter.

### 2 · De eerste valt (2,40 tot 4,40 s) · licht, zelfde shot
- 2,40 s: "Rekening" kantelt in slow motion om, met een gestippelde boog achter zijn bovenkant.
- 3,73 s: hij raakt "Herinnering", die begint te kantelen (tot 7 graden). Niets valt op de grond.

### 3 · "Zie hem op tijd aankomen." (4,40 tot 8,80 s) · seintje-uitklap naar blauw
- 4,40 tot 4,80 s: een melding "Seintje · over 7 dagen" met een generiek agenda-icoon valt bovenin het beeld en zoemt kort; 4,80 tot 5,20 s hij klapt uit tot de blauwe scène.
- Kop 2 vanaf 4,80 s, volledig vanaf ~5,7 s.
- Buddy valt in het gat na de eerste steen en landt (5,20 s); "Rekening" leunt op hem (5,40 s), Buddy zakt iets in onder het gewicht.
- 5,67 s: chip "Seintje · over 7 dagen" boven Buddy, met een puntje naar hem toe.
- 6,13 s: subregel "Betalen doe je zelf."
- 6,87 s: tik op de steen, gele pill "✓ Betaald" verschijnt op "Rekening"; 7,00 s de steen veert weer rechtop, Buddy komt overeind en maakt een klein sprongetje (7,67 s).

### 4 · CTA (8,80 tot 11,90 s) · zelfde blauwe shot
- 8,80 s: kop, chip, pill en subregel faden weg; de rij met Buddy krimpt naar onderen.
- 9,27 s woordmerk, 9,67 s knop "Zo werkt het" (pijl schuift in en tikt), 10,07 s "Geen app · geen bankkoppeling". Buddy knippert (10,73 s).

Coverframe: 125 (4,17 s): kop volledig, "Rekening" leunt op "Herinnering" (`renders/BB_G12_Domino_cover.png`).

**Afwijkingen van de brief**
- Geen terugspoelen: het seintje valt in beeld en Buddy vangt de steen op (zie uniciteitstoets).
- Overgang seintje-uitklap in plaats van terugspoelen; die staat nog niet in de lijst van gebruikte overgangen.
- Extra beat "✓ Betaald" plus subregel "Betalen doe je zelf.": zo blijft de steen staan doordat jij betaalt, niet doordat Buddy iets voorkomt.
- Scène 3 en 4 zijn één doorlopend blauw shot (de rij krimpt onder de CTA), zodat er geen tweede overgang nodig is; scène 1 en 2 zijn ook één shot.
- Lengte 11,9 s in plaats van 12 s; scène 3 begint op 4,40 s (overgang tot 5,20 s) in plaats van 5,0 s, en de CTA op 8,80 s in plaats van 9,5 s, zodat de knop 2,2 s in beeld staat.
- Het woord op de steen loopt omhoog (gedraaid), omdat vijf woorden naast elkaar anders te klein worden.

<!-- copycheck:off -->
## Copyregels
- Geen bedragen op de stenen, geen prijs in beeld, geen "30 dagen geld terug" in beeld (alleen in de Ads Manager-teksten, en die noemen het hier niet).
- Geen rood: stenen blauw of wit, accent geel (pill "Betaald", tik-ring). "Aanmaning" staat neutraal op een steen, er is geen nagemaakte aanmaning of brief.
- Niet beloven dat Buddy kosten of aanmaningen voorkomt: Buddy geeft het seintje en vangt alleen de val op tot jij betaalt; "Betalen doe je zelf." staat in beeld.
- Seintje komt van de agenda (generiek agenda-icoon, geen app, geen merknaam). "over 7 dagen" is een voorbeeld van een zelfgekozen moment (props `catch.seintjeWhen`, `catch.iconDay`).
- Geen woord "schuld", niemand wordt aangesproken op zijn financiële situatie.
<!-- copycheck:on -->

## Voice-over (ElevenLabs, Multilingual v2, Speed 0,95, rustige stem)

```
<break time="0.2s" /> Eén rekening kan veel omgooien. <break time="2.5s" /> Zie hem op tijd aankomen. <break time="0.2s" /> Seintje, over zeven dagen. Betalen doe je zelf. <break time="0.7s" /> Zo werkt het.
```

| Start (s) | Zin | Beeld (frame-exact) |
|---|---|---|
| 0,2 | Eén rekening kan veel omgooien. | Kop 1 en wiebelende steen (frame 0) |
| 4,8 | Zie hem op tijd aankomen. | Melding valt in (4,40 s), kop 2 vanaf 4,80 s |
| 6,5 | Seintje, over zeven dagen. | Chip (5,67 s), "Betaald" (6,87 s) |
| 7,9 | Betalen doe je zelf. | Subregel (6,13 s), steen staat weer recht (7,00 s) |
| 9,7 | Zo werkt het. | Knop (9,67 s) |

Doellengte mp3: ~10,6 s (21 woorden). Klopt hij niet: breaks korter of langer maken, of per zin genereren en op de cue-tijden zetten. Zet de mp3 in `public/` en de bestandsnaam in de prop `music` (`musicVolume` 1). Stem niet gegenereerd (ElevenLabs-credits zijn op).

## Ads Manager (bb_rustig_2701, koud)

| Veld | Tekst (uit de brief) |
|---|---|
| Primaire tekst | Eén rekening die blijft liggen, kan veel in gang zetten. Stuur je rekening door naar Buddy en je krijgt op tijd een seintje in je agenda, zo vroeg als jij wilt. Betalen doe je zelf, maar je ziet hem wel aankomen. |
| Kop | Zie hem op tijd aankomen |
| Beschrijving | Geen app. Geen bankkoppeling. |
| Knop | Meer informatie |
| URL | https://betaalbuddy.nl/rustig-op-tijd/?utm_source=meta&utm_medium=paid_social&utm_campaign=bb_rustig_2701&utm_content=g12_domino (tot de hoekpagina live is: `/start-met-betaalbuddy/` met dezelfde parameters) |

Klopt met beeld en changelog; geen voorstel tot wijziging.

## Caption (organisch)

```
Eén rekening die blijft liggen, en voor je het weet komt de rest erachteraan.

Zo zie je hem op tijd aankomen:
1️⃣ Stuur de rekening door naar je eigen Buddy-adres
2️⃣ Buddy zet de betaaldatum in je agenda
3️⃣ Je krijgt een seintje op je telefoon, zo vroeg als jij wilt

Betalen doe je zelf. Geen app. Geen bankkoppeling.

👉 Zo werkt het: link in bio

#betaalbuddy #rekeningen #geldzaken #rustigoptijd #budgetteren

Betaalbuddy is geen schuldhulp en betaalt niets voor je. Zorgen over geld? Bel gratis en anoniem met Geldfit: 0800-8115.
```

## Open controles
- **Seintje-momenten:** de changelog bevestigt "Jij kiest wanneer", niet welke keuzes er precies zijn. "over 7 dagen" staat als voorbeeld in beeld en in de voice-over.
- **"Betaald" in beeld:** dat tik jij (je betaalt zelf); Buddy kan niet zien of je betaald hebt. Even laten checken of dat zo gelezen wordt en niet als een functie van Buddy.
- **"Aanmaning" en "Extra kosten" op de stenen:** neutraal en zonder bedrag, conform brief; Meta-review afwachten.
- **Concept 82 en 124:** niet in git, vergeleken op de samenvatting in CONCEPT-90 en de opdracht. Graag nalopen in de changelog.
- **Overgangen batch B:** G1, G3 en G9 worden tegelijk gebouwd (route-zoom, wolk, geluidsgolf volgens de briefs); seintje-uitklap overlapt daar niet mee, maar check de definitieve lijst.
- **Hoekpagina** `/rustig-op-tijd/` bestaat nog niet.
- **Geldfit-regel** in de caption: akkoord van Rick staat nog open (changelog 29 nov). Het woord "gratis" in die regel slaat op Geldfit, niet op Buddy.
- **Stem** niet gegenereerd.
