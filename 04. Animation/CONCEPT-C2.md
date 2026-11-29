Campagnecode: C2 · Campagne: bb_rustig_2701 (organisch, LinkedIn en presentatie)

# BetaalBuddy · animatie voor organisaties, campagne "Rustig op tijd", C2

## "De brug" (nazorg die doorloopt)

**In één zin:** voor beleid en nazorg: een brug van "Traject" naar "Weer zelf" heeft een gat in het midden; een figuurtje loopt erheen en aarzelt terwijl rekeningen voorbijwaaien, Buddy springt in het gat en wordt de plank, vanuit hem kleurt het beeld blauw, het figuurtje loopt over hem heen en de rekeningen landen als seintjes in de eigen agenda.

| | |
|---|---|
| Formaat | 9:16 Reel 1080×1920 (`BB-C2DeBrug-Reel`) · 4:5 feed 1080×1350 (`BB-C2DeBrug-Feed`) · 16:9 presentatie 1920×1080 (`BB-C2DeBrug-Wide`) |
| Lengte | 14,0 s (420 frames, 30 fps): één doorlopende camerabeweging over de brug (11,4 s) plus eindkaart (3,1 s), overgang 0,5 s. Alles aan te passen in Remotion Studio |
| Laag | Organisch: LinkedIn, mail en presentatie. Geen advertentie, geen Ads Manager-teksten. Voorstel `utm_content=c2_brug` |
| Safe zone | `adSafeZone` aan (default): koppen, agenda en knop tussen y=270 en y=1250 in 9:16 (zo kan de Reel ook als advertentie) |
| Geluid | Werkt zonder geluid. Voice-over zegt alleen wat in beeld staat |
| Cover | `renders/BB_C2_DeBrug_cover.png`: Reel frame 142 (4,73 s): kop, drie rekening-chips in de wind, figuurtje aan de rand van het gat |
| Renders | `renders/BB_C2_DeBrug_reel.mp4`, `_feed.mp4`, `_16x9.mp4` (h264, yuv420p, bt709, 420 frames, 14,0 s; gecontroleerd met ffprobe) |
| Code | `src/de-brug/` · Studio-map `Rustig-C2-DeBrug` · herbruikbare brugscène `BridgeScene` (zie onder) |

### Uniciteitstoets
Gezocht in alle CONCEPT-bestanden op deze branch en op de 81 andere remote branches op brug, oversteken, gat, plank, rivier en kloof. Geen enkel concept gebruikt een brug of oversteek; "planken" komt alleen voor als onderdeel van een bouwpakket (concept 103). Het dichtst bij liggen G12 (Buddy springt in een gat) en G11 (het traject is afgerond).

| | G12 Domino | G11 Vanaf nu zelf (brief) | G1 Navi | **C2** |
|---|---|---|---|---|
| Invalshoek | Eén rekening gooit veel om (consument) | Noor doet het weer zelf (consument) | Zelf rijden, niet verrast worden | **Beleid en nazorg: het gat na het traject** |
| Visueel systeem | Rij dominostenen, terugspoelen | Tafel met map "Afgerond", telefoon | Navigatiescherm, auto | **Brug in zijaanzicht over een rivier, camera loopt mee, rekening-chips in de wind, agenda-kaart** |
| Rol van Buddy | Springt in het gat en vangt de eerste steen | Springt uit de map, vult de agenda | Bijrijder die wijst | **Ligt plat in het gat als plank (squash), figuurtje loopt over hem heen** |
| Einde | Steen staat weer recht | Woordmerk, CTA | "Op tijd." als bestemming | **Eén doorlopend brugdek met Buddy en het figuurtje, "Nazorg die doorloopt"** |
| Overgangen | Terugspoelen | Map die openklapt | Route-zoom | **Kleur-uitloop vanuit Buddy (binnen één camerabeweging) en planken leggen (nieuw, `src/de-brug/plankDrop.tsx`)** |

Verschilt van G12 op 4 van 5 punten (Buddy in een gat is verwant, maar hij vangt hier niets: hij is de brug), van G11 op 4 van 5 (zelfde moment na het traject, andere doelgroep en beelden) en van G1 op 5 van 5. Geen aanpassing van de metafoor nodig. Overgangen: geen enkele uit de lijst van §2 of uit G1, G3, G4, G9, G12. Licht naar blauw is geen losse overgang maar gebeurt in de camerabeweging: vanuit Buddy loopt het blauw met een golvende rand naar rechts en daarna naar links over het beeld. De eindkaart wordt plank voor plank neergelegd (verticale stroken die van boven vallen en met een klein veertje landen, van links naar rechts; geen jaloezie, kam of cellen).

---

## Storyboard (gemeten tijden, timeline.py)

### 1 · "Na het traject begint het zelf doen." (0,00 tot 3,50 s) · licht · één camerabeweging begint
- Frame 0: kop volledig, de hele brug in beeld: linkeroever met bord "Traject", rechteroever met bord "Weer zelf", in het midden een gat met gebroken plankranden. Het figuurtje (vlakke vorm, geen gezicht) staat op de linkeroever. Zon en twee wolkjes.
- 0,67 s: de camera zoomt in en loopt mee; het figuurtje loopt de brug op.
- 3,07 s, 3,53 s, 4,00 s: rekening-chips waaien van links het beeld in ("Huur · 1 jan", "Energie · 12 jan", "Zorgverzekeraar · 20 jan") en blijven fladderen in de wind.

### 2 · Aarzelen bij het gat (3,50 tot 5,67 s) · licht · zelfde shot
- 3,50 s: het figuurtje staat aan de rand van het gat; 3,87 s een klein stapje terug, leunt achterover en kijkt daarna voorover het gat in.
- 4,87 s: Buddy springt rechtsboven het beeld in.
- 5,00 s: kop 1 vervaagt.

### 3 · "Seintjes in de eigen agenda." (5,67 tot 11,40 s) · blauw · zelfde shot
- 5,67 s: Buddy landt in het gat en wordt plat als een plank (squash). Vanuit hem loopt het blauw naar rechts (tot 6,13 s) en daarna naar links (6,13 tot 6,93 s).
- 6,20 tot 8,93 s: het figuurtje loopt over Buddy heen (Buddy zakt een fractie in) naar de overkant; de camera loopt mee. Buddy kijkt hem na.
- 6,80 s: kop "Seintjes in de / eigen agenda." (volledig vanaf ~7,4 s).
- 7,47 s: agenda-kaart. 8,13 s, 8,47 s, 8,80 s: de chips vliegen erin en worden rijen: datum, naam, belletje en "seintje 7 dagen vooraf".
- 9,00 s: onderregel in de kaart, met slotje: "Zonder bank, zonder meelezen."
- 9,40 tot 11,07 s: de camera trekt iets terug: Buddy als plank en het figuurtje op "Weer zelf" samen in beeld. Buddy knippert (10,00 s).

### 4 · CTA (10,90 tot 14,00 s) · planken leggen · blauw
- 11,17 s woordmerk; 11,57 s "Nazorg die doorloopt"; 11,97 s knop "Vraag een pilot aan".
- Een doorlopend brugdek tekent zich over de hele breedte; Buddy en het figuurtje staan er samen op. 12,70 s Buddy hupt.

**Afwijkingen van de brief**
- Frame 0 toont eerst de hele brug (totaalshot) en zoomt dan in; daarna loopt de camera mee. Zo staan beide oevers en het gat al op frame 0 in beeld.
- De kop van scène 3 is gesplitst: "Seintjes in de eigen agenda." als kop, "Zonder bank, zonder meelezen." als onderregel in de agenda-kaart. Als één kop werd hij vier regels in 9:16, en een losse onderregel viel in 9:16 over de lichte oever.
- Het blauw begint op 5,67 s (brief 6,0 s): het komt vanuit Buddy op het moment dat hij landt.
- De rekening-chips tonen naam en datum, geen bedrag.
- In de agenda staat "seintje 7 dagen vooraf" als voorbeeld van een zelfgekozen moment (prop `bridge.notice`).
- De eindscène heeft naast woordmerk, regel en knop een doorlopend brugdek met Buddy en het figuurtje.

<!-- copycheck:off -->
## Copyregels
- Geen prijs, geen "30 dagen geld terug", geen "gratis" in beeld. Geen rood: accent (zon, belletjes) in geel.
- "Traject" en "Nazorg" mogen hier in beeld (C-video voor professionals). Geen cijfers over terugval in beeld.
- Geen namen of logo's van gemeenten of organisaties. Afzenders generiek (Huur, Energie, Zorgverzekeraar).
- Seintje komt uit de eigen agenda; "7 dagen vooraf" is een voorbeeld. Niet beloven dat Buddy betaalt of iets voorkomt: Buddy is de plank, de inwoner loopt zelf.
- Het figuurtje is een vlakke vorm zonder gezicht. Geen gedachtestreepjes.
<!-- copycheck:on -->

## Voice-over (ElevenLabs, Multilingual v2, Speed 0,95, rustige stem)

```
<break time="0.2s" /> Na het traject begint het zelf doen. <break time="0.8s" /> Van traject, naar weer zelf. <break time="1.6s" /> Seintjes in de eigen agenda. <break time="0.4s" /> Zonder bank, zonder meelezen. <break time="0.3s" /> Nazorg die doorloopt. <break time="0.2s" /> Vraag een pilot aan.
```

| Start (s) | Zin | Beeld (frame-exact) |
|---|---|---|
| 0,2 | Na het traject begint het zelf doen. | Kop 1 en de hele brug (frame 0) |
| 3,4 | Van traject, naar weer zelf. | Figuurtje bij het gat (3,50 s), chips waaien (3,07 tot 4,00 s); borden "Traject" en "Weer zelf" |
| 6,9 | Seintjes in de eigen agenda. | Kop 2 (6,80 s), agenda (7,47 s), rijen (8,13 tot 8,80 s) |
| 9,0 | Zonder bank, zonder meelezen. | Onderregel in de kaart (9,00 s) |
| 11,4 | Nazorg die doorloopt. | Regel (11,57 s) |
| 12,6 | Vraag een pilot aan. | Knop (11,97 s), Buddy hupt (12,70 s) |

Doellengte mp3: ~14,0 s (28 woorden). Klopt hij niet: breaks korter of langer maken, of per zin genereren en op de cue-tijden zetten. Zet de mp3 in `public/` en de bestandsnaam in de prop `music` (`musicVolume` 1). Stem niet gegenereerd.

## LinkedIn-tekst (letterlijk uit de brief)

```
Na een schuldhulptraject staat iemand ineens weer alleen voor alle rekeningen. Betaalbuddy is een klein hulpmiddel voor die stap: rekening doorsturen, betaaldatum in de eigen agenda, seintje op een zelfgekozen moment. Zonder bankkoppeling en zonder dat iemand in de mailbox kijkt. Werk jij in nazorg of budgetcoaching in regio Eindhoven? Ik hoor graag 20 minuten hoe jullie dit zien.
```

Noot: cijfers over terugval na een traject alleen in de LinkedIn-tekst en alleen met een link naar de bron; nooit in beeld. Deze tekst bevat geen cijfers. Klopt met beeld en changelog; geen voorstel tot wijziging.

## Caption (organisch, Instagram of LinkedIn-video)

```
Na het traject begint het zelf doen. Juist dan valt de begeleiding weg.

Betaalbuddy is een klein hulpmiddel voor die stap:
1️⃣ Rekening doorsturen naar het eigen Buddy-adres
2️⃣ De betaaldatum staat in de eigen agenda
3️⃣ Een seintje op de telefoon, op een zelfgekozen moment

Geen bankkoppeling. Niemand leest de mailbox. Betalen doet de inwoner zelf.

Werk je in nazorg of budgetcoaching? Vraag een pilot aan via betaalbuddy.nl/organisaties

#nazorg #budgetcoaching #betaalbuddy #rustigoptijd

Betaalbuddy is geen schuldhulp en betaalt niets voor je. Zorgen over geld? Bel gratis en anoniem met Geldfit: 0800-8115.
```

## Herbruikbaar voor C3: `BridgeScene`
- Import: `import { BridgeScene } from "../de-brug";` (ook `BRIDGE_BASE_FRAMES`, `BRIDGE_T`, `bridgeLayout`, `defaultBridgeCopy`).
- Props: `durationInFrames` (verplicht, alle beats schalen mee; ontworpen op 342 frames, werkt ook in 240 frames = 8 s), `copy?: BridgeCopy` (koppen, borden, chips, agenda), `figureColor?`, `showHeadlines?` (default true; zet uit als C3 eigen ondertitels toont), `showAgenda?` (default true; uit = alleen brug, figuurtje en Buddy).
- Tekent in schermruimte via `useVideoConfig()`: 9:16, 4:5 en 16:9 (brug over de volle breedte). Heeft een `PaletteProvider` (en voor 9:16 eventueel `AdSafeZoneProvider`) nodig.
- Voorbeeld: `<Sequence durationInFrames={240}><BridgeScene durationInFrames={240} showHeadlines={false} /></Sequence>`.

## Open controles
- **Copycheck** (check_copy.py op schema en dit bestand): 5 treffers, alle beoordeeld: drie zijn ontkenningen in de copyregels, twee zijn "gratis" in de vaste Geldfit-regel en de noot daarover. In beeld geen treffers.
- **Seintje-momenten:** "seintje 7 dagen vooraf" is een voorbeeld; welke keuzes er precies zijn is nog niet bevestigd.
- **Bestemmingspagina** `betaalbuddy.nl/organisaties/` bestaat nog niet. UTM-voorstel voor organisch: `?utm_source=linkedin&utm_medium=organic&utm_campaign=bb_rustig_2701&utm_content=c2_brug`.
- **Bronlink** voor eventuele cijfers over terugval in een LinkedIn-post: nog niet gekozen.
- **Geldfit-regel** in de caption: akkoord van Rick staat nog open (changelog 29 nov). "gratis" en "schuldhulp" in die regel zijn verwacht.
- **"Na een schuldhulptraject"** in de LinkedIn-tekst: komt letterlijk uit de brief en spreekt de professional aan, niet de inwoner; niet in beeld.
- **Stem** niet gegenereerd (ElevenLabs-credits zijn op).
