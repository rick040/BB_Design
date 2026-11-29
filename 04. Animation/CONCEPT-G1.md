Campagnecode: G1 · Campagne: bb_rustig_2701 (koud)

# BetaalBuddy · Instagram Reel-ad, campagne "Rustig op tijd", G1

## "Jij rijdt, Buddy kijkt vooruit" (navigatie)

**In één zin:** voor wie het zelf wil doen maar niet verrast wil worden: een navigatiescherm waarop de afslagen betaaldata zijn ("Over 7 dagen · Energie"), de camera duikt door de bocht de auto in, waar Buddy als bijrijder naar het seintje op je telefoon wijst, en jij rijdt zelf door tot "Op tijd.".

| | |
|---|---|
| Formaat | 9:16 Reels 1080×1920 (`BB-G1Navi-Reel`) · 4:5 feed 1080×1350 (`BB-G1Navi-Feed`) |
| Lengte | 12,0 s (360 frames, 30 fps; 3 scènes, scène 1 heeft twee koppen), alles aan te passen in Remotion Studio |
| Laag | Koud, knop Meer informatie, utm_content `g1_navi` |
| Safe zone | `adSafeZone` aan (default): koppen, bedragen en knop tussen y=280 en y=1250 in 9:16 |
| Geluid | Werkt zonder geluid. Voice-over zegt alleen wat in beeld staat |
| Code | `src/navi-seintje/` · Studio-map `Rustig-G1-Navi` · overgang `src/navi-seintje/routeZoom.tsx` |

### Uniciteitstoets
Vergeleken met de 78 CONCEPT-bestanden op de remote branches (gezocht op navigatie, bijrijder, afslag, rijden, route, bestemming). Eén concept zit dichtbij: **39 "Jij rijdt. Buddy navigeert."** (branch `claude/amazing-goldberg-oqrto3`). Daarnaast G10 uit deze campagne (zelfde seintje-onderdeel).

| | Concept 39 (navigatie) | G10 (vliegtuigje) | **G1** |
|---|---|---|---|
| Invalshoek | Afgeleid: je mist de afslag, route via een aanmaning | Uitleg in drie stappen | **Zelf doen, niet verrast worden: vooruitkijken, geen faalmoment** |
| Visueel systeem | Stratenkaart met pins, rode omweg, nav tilt in 3D | Telefoon-UI, papieren vliegtuig, agendaweek | **Navigatiescherm met datum-afslagen en wegbordjes, daarna het interieur van de auto (stuur, voorruit, telefoonhouder)** |
| Rol van Buddy | Is de positiepijl en rijdt de route | Vangt en vouwt open | **Bijrijder: kijkt vooruit en wijst; jij rijdt** |
| Einde | Rolverdeling als tagline, Buddy parkeert | Vliegtuigje landt als knop | **Uitkomst "Op tijd." als bereikte bestemming, pin krijgt een vinkje** |
| Overgangen | Nav tilt | Vliegtuig-wipe, fade | **Route-zoom door de bocht (nieuw)** |

Verschilt van 39 op 4 van 5 punten (alleen het navigatiethema van het visuele systeem overlapt, en het scherm is hier generiek en zonder pins of omweg) en van G10 op 5 van 5. Geen aanpassing van metafoor nodig. De route-zoom staat niet in de lijst van gebruikte overgangen: het oude beeld duikt de bocht in (zoom en kanteling naar de bocht toe) terwijl het nieuwe beeld opengaat binnen een gebogen wegband door die bocht, met wegrand en stippellijn, die breder wordt tot hij het beeld vult.

---

## Storyboard (gemeten tijden, `timeline.py`)

### 1 · Hook: "Jij rijdt." (0,00 tot 2,50 s) · licht
- Frame 0: kop "Jij rijdt." en een vlak navigatiescherm (geen merk): weg in vogelvlucht met blauwe route, positiepijl die al rijdt, balk bovenin met afslagpijl **"Over 14 dagen · Huur"**. De kaart schuift de hele scène door onder de pijl.

### 2 · "Buddy kijkt vooruit." (2,50 tot 6,00 s) · licht, zelfde shot
- 2,50 s: kopwissel. 2,77 s: Buddy wipt op de hoek van het scherm en kijkt mee vooruit.
- 2,97 s: bordje langs de weg **"Energie 12 jan"** klapt uit.
- 3,43 tot 3,77 s: de balk klapt om naar **"Over 7 dagen · Energie"** (afslagpijl draait mee).
- 4,03 s: tweede bordje verder vooruit: **"Zorgverzekeraar 20 jan"**. Buddy's ogen volgen bordje, balk, bordje.

### 3 · "Een seintje op het moment dat jij kiest." (5,40 tot 9,80 s) · route-zoom naar blauw
- 5,40 tot 6,00 s: route-zoom door de bocht vlak voor de positiepijl, de auto in.
- In de auto: voorruit met de weg, stuur links (beweegt licht: jij rijdt), telefoon in de houder (vergrendelscherm dinsdag 5 januari, 08:30), Buddy op de bijrijdersstoel.
- 5,87 s: kop. 6,07 s: grote melding van je agenda: **"Energie · over 7 dagen"**, "Betaal €74,20 · di 12 jan". 6,40 s: telefoon zoemt kort en zacht.
- 6,53 s: Buddy leunt naar de telefoon en wijst.
- 7,13 s: subregel **"Een week, twee weken, of zelf kiezen."**

### 4 · "Op tijd." + CTA (9,20 tot 12,00 s) · route-zoom, blauw
- 9,20 tot 9,80 s: route-zoom door de bocht van de weg in de voorruit.
- De positiepijl rijdt het laatste stuk route naar de bestemmingspin. 9,67 s: kop **"Op tijd."**; 9,93 s: de pin krijgt een vinkje, Buddy hupt (laag).
- 10,07 s: woordmerk. 10,33 s: knop **"Start met Buddy"**. 10,67 s: subregel "Geen app · geen bankkoppeling".

**Coverframe:** frame 150 (5,00 s): kop "Buddy kijkt vooruit.", balk "Over 7 dagen · Energie", beide bordjes en Buddy (`renders/BB_G1_Navi_cover.png`).

**Afwijkingen van de brief**
- Scène 1 en 2 zijn één doorlopend shot met een kopwissel op 2,50 s; er zit geen overgang tussen, zodat de kaart blijft rijden.
- De balk "telt af" als omklap van "Over 14 dagen · Huur" naar "Over 7 dagen · Energie" op het moment dat het bordje Energie verschijnt (de eerstvolgende afslag verandert); een teller van 14 naar 7 met een andere naam erbij zou niet kloppen.
- De bordjes verschijnen vóór je langs de weg en schuiven naar je toe, beide rechts van de weg; je rijdt er niet voorbij, want Buddy kijkt vooruit.
- In scène 2 zit Buddy op de hoek van het navigatiescherm (de brief noemt hem daar niet, de kop wel).
- Buddy krijgt in scène 3 een klein armpje om te wijzen; zonder arm was "Buddy wijst, jij rijdt" niet te zien.
- De melding heeft een tweede regel met bedrag en datum ("Betaal €74,20 · di 12 jan"), voorbeeldwaarden.
- Scènegrenzen schuiven door de overlappende overgangen van 0,6 s: scène 3 loopt van 5,40 tot 9,80 s en de eindscène van 9,20 tot 12,00 s (brief: 6,0 tot 10,0 en 10,0 tot 12,0). Totaal precies 12,0 s; elke kop staat minstens 2,3 s volledig in beeld.
- De kop van scène 3 staat iets kleiner (`sizeFactor` 0,86) zodat hij in twee regels past.
- Eindscène heeft een subregel "Geen app · geen bankkoppeling" onder de knop.

<!-- copycheck:off -->
## Copyregels
- Geen prijs in beeld (alleen G4). "€3,49 per maand" staat alleen in de beschrijving van Ads Manager, zoals de brief zegt. Geen "30 dagen geld terug" in beeld.
- Geen rood: de urgentiekleur is niet nodig in deze video; alles in blauw en wit. Geen verloop, geen foto's.
- Navigatiescherm en bordjes zijn generiek: geen kaartdienst, geen app, geen logo. Afzenders generiek: Huur, Energie, Zorgverzekeraar. Bedrag €74,20 is een voorbeeld.
- Seintje komt van "Agenda" met een generiek agenda-icoon (geen app). "over 7 dagen" en "Een week, twee weken, of zelf kiezen." zijn voorbeelden van een zelfgekozen moment (props `seintje.line1` en `seintje.subline`).
- Buddy wijst, jij rijdt: het stuur is van jou; nergens "Buddy regelt het" of "Buddy betaalt". Geen woord "schuld", geen aanspreken op financiële situatie.
<!-- copycheck:on -->

## Voice-over (ElevenLabs, Multilingual v2, Speed 0,95, rustige stem)

```
<break time="0.2s" /> Jij rijdt. <break time="1.5s" /> Buddy kijkt vooruit. Over zeven dagen: energie. <break time="0.5s" /> Een seintje op het moment dat jij kiest. Een week, twee weken, of zelf kiezen. <break time="0.3s" /> Op tijd. <break time="0.3s" /> Start met Buddy.
```

| Start (s) | Zin | Beeld (frame-exact) |
|---|---|---|
| 0,2 | Jij rijdt. | Kop en navigatiescherm met "Over 14 dagen · Huur" (frame 0) |
| 2,6 | Buddy kijkt vooruit. | Kop 2 (2,50 s), Buddy wipt op (2,77 s), bordje Energie (2,97 s) |
| 3,9 | Over zeven dagen: energie. | Balk klapt om naar "Over 7 dagen · Energie" (3,43 tot 3,77 s) |
| 5,9 | Een seintje op het moment dat jij kiest. | Kop 3 (5,87 s), melding (6,07 s), Buddy wijst (6,53 s) |
| 8,2 | Een week, twee weken, of zelf kiezen. | Subregel (7,13 s) |
| 10,0 | Op tijd. | Kop "Op tijd." (9,67 s), vinkje in de pin (9,93 s) |
| 10,8 | Start met Buddy. | Knop (10,33 s) |

De beeldtijden kloppen op het frame; de starttijden van de zinnen zijn een schatting en hangen af van de stem. Doellengte mp3: ~11,8 s (33 woorden, dat is vol voor 12 s). Te lang: laat "Over zeven dagen: energie." weg, of genereer per zin en zet ze op de cue-tijden. Zet de mp3 in `public/` en de bestandsnaam in de prop `music` (`musicVolume` 1).

## Ads Manager (bb_rustig_2701, koud)

| Veld | Tekst (uit de brief) |
|---|---|
| Primaire tekst | Jij betaalt je rekeningen. Buddy kijkt vooruit. Stuur een rekening door naar je eigen Buddy-adres en de betaaldatum staat in je agenda, met een seintje op je telefoon wanneer jij wilt: een week vooraf, twee weken, of zelf kiezen. Geen app, geen bankkoppeling. |
| Kop | Jij rijdt. Buddy kijkt vooruit. |
| Beschrijving | Buddy, €3,49 per maand |
| Knop | Meer informatie |
| URL | https://betaalbuddy.nl/rustig-op-tijd/?utm_source=meta&utm_medium=paid_social&utm_campaign=bb_rustig_2701&utm_content=g1_navi (tot de hoekpagina live is: `https://betaalbuddy.nl/start-met-betaalbuddy/` met dezelfde parameters) |

Klopt met het beeld. Enige voorbehoud: de keuzes "een week vooraf, twee weken, of zelf kiezen" zijn nog niet bevestigd (zie open controles).

## Caption (organisch)

```
Jij rijdt. Buddy kijkt vooruit. 🧭

Je wilt je rekeningen zelf doen. Je wilt alleen niet verrast worden.

➡️ Stuur een rekening door naar je eigen Buddy-adres
📅 Buddy zet de betaaldatum in je agenda
🔔 Je krijgt een seintje op je telefoon, op het moment dat jij kiest

Betalen doe je zelf. Geen app. Geen bankkoppeling.

👉 Start met Buddy via de link in bio

#betaalbuddy #rekeningen #geldzaken #rustigoptijd #budgetteren

Betaalbuddy is geen schuldhulp en betaalt niets voor je. Zorgen over geld? Bel gratis en anoniem met Geldfit: 0800-8115.
```

## Open controles
- **Seintje-momenten:** "Een week, twee weken, of zelf kiezen." staat als subregel in beeld en in de primaire tekst; de changelog bevestigt "Jij kiest wanneer", niet welke keuzes er precies zijn.
- **Datums:** dinsdag 5 januari en di 12 jan kloppen voor januari 2027. Bedrag €74,20 is een voorbeeld.
- **Buddy met armpje** (scène 3): wijkt af van de gewone mascotte zonder armen; even laten zien aan Rick.
- **Hoekpagina** `/rustig-op-tijd/` bestaat nog niet.
- **Geldfit-regel** in de caption: akkoord van Rick staat nog open. Het woord "gratis" in die regel slaat op Geldfit, niet op Buddy.
- **Stem** niet gegenereerd (ElevenLabs-credits zijn op). Na generatie de cue-tijden naast de mp3 leggen.
