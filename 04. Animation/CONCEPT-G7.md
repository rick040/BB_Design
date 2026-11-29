Campagnecode: G7 · Campagne: bb_rustig_2701 (koud)

# BetaalBuddy · Instagram Reel-ad, campagne "Rustig op tijd", G7

## "Zet je rekeningen waar je toch al kijkt" (verjaardagskalender)

**In één zin:** verjaardagen vergeet je niet omdat ze hangen waar je elke dag kijkt; Buddy schrijft je betaaldata met dikke stift tussen de verjaardagen, en de papieren kalender wordt de agenda op je telefoon.

| | |
|---|---|
| Formaat | 9:16 Reels 1080×1920 (`BB-G7Verjaardag-Reel`) · 4:5 feed 1080×1350 (`BB-G7Verjaardag-Feed`) |
| Lengte | 12,8 s (3 scènes, scène 1 heeft twee koppen; 30 fps), alles aan te passen in Remotion Studio |
| Laag | Koud, knop Meer informatie, utm_content `g7_verjaardag` |
| Safe zone | `adSafeZone` aan (default) |
| Geluid | Werkt zonder geluid |
| Code | `src/verjaardagskalender/` · Studio-map `Rustig-G7-Verjaardagskalender` |

### Uniciteitstoets
| | Concept 42 ("Tante Ria op tijd") | **G7** |
|---|---|---|
| Invalshoek | Pijn: rekening valt op dezelfde dag als een verjaardag en wordt een aanmaning | **Rust: zet je rekeningen op de plek waar je al kijkt (geen probleemscène)** |
| Visueel systeem | Verjaardagskalender aan de wc-deur, rekeningkaart, aanmaning | Verjaardagskalender (zelfde voorwerp) op een tegelmuur, **pagina slaat om, papier morpht naar telefoonagenda** |
| Rol van Buddy | Feestmuts en toeter | **Schrijft met dikke stift tussen de verjaardagen** |
| Einde | "Tante Ria op tijd." met toeter in de knop | **Buddy onderstreept de knop met zijn stift** |
| Overgangen | Deur zwaait open, confetti-wipe | **Ringband: het hele beeld slaat om als een kalenderblad (nieuw, `src/verjaardagskalender/ringFlip.tsx`)** |

Verschilt op 4 van 5 punten. Let op: de hookkop "Verjaardagen vergeet je nooit." is gelijk aan die van concept 42; de brief houdt hem vast. Wil je ze naast elkaar draaien, overweeg dan een andere kop (prop `calendar.headline`).

---

## Storyboard (gemeten tijden)

### 1 · Hook: "Verjaardagen vergeet je nooit." (0,00 tot 3,00 s) · licht
- Frame 0: kop, een ringbandkalender aan een spijker op een tegelmuur, december: 12 Oma 80 (taartje), 20 Sem (taartje), 27 Lisa. Het kaarsje flakkert.
- 1,00 tot 1,60 s: een gele ring om de 12.

### 2 · "Ze hangen waar je elke dag kijkt." (3,00 tot 6,20 s) · licht, zelfde shot
- 3,27 tot 4,00 s: het blad slaat om over de ringen en verdwijnt; januari: 8 Noah, 23 Tante Els.

### 3 · "Buddy zet je rekeningen waar je toch al kijkt: in je agenda." (5,70 tot 10,50 s) · ringband-omslag naar blauw
- Dezelfde januaripagina. Buddy staat ernaast met een dikke stift.
- 6,43 s: hij schrijft "Huur" bij de 1; 7,63 s hij springt een stukje en schrijft "Energie" bij de 14.
- 8,57 tot 9,43 s: het papier wordt een telefoon met de agenda van januari: vr 1 Huur (belletje), vr 8 Noah jarig (taartje), do 14 Energie (belletje), za 23 Tante Els jarig. De belletjes tikken aan (9,57 s).

### 4 · CTA (10,00 tot 12,80 s) · ringband-omslag, blauw
- Woordmerk (10,27 s), knop "Zo werkt het" (10,60 s); 11,00 tot 11,53 s Buddy onderstreept de knop met zijn stift (geel). Subregel "Geen app · geen bankkoppeling" (11,60 s).

**Afwijkingen van de brief**
- Scène 1 en 2 zijn één shot; het omslaan van het blad gebeurt in beeld, de ringband-overgang zit tussen de scènes.
- De kop van scène 3 staat op drie regels (iets kleiner), omdat hij op twee regels niet binnen de safe zone past.
- Het blad slaat om naar een nieuwe maand (januari) in plaats van "door te draaien", zodat er lege dagen zijn om op te schrijven.
- Taartjes zijn getekend (SVG), geen emoji. Geen bedragen.

<!-- copycheck:off -->
## Copyregels
- Geen bedragen, geen prijs, geen rood. Namen op de kalender zijn verzonnen; geen merknamen.
- "Huur" en "Energie" zonder bedrag of afzender.
- Belletjes in de agenda = seintjes van je eigen agenda, geen app.
<!-- copycheck:on -->

## Voice-over (ElevenLabs, Multilingual v2, Speed 0,95, rustige stem)

```
<break time="0.2s" /> Verjaardagen vergeet je nooit. <break time="0.5s" /> Ze hangen waar je elke dag kijkt. <break time="0.9s" /> Buddy zet je rekeningen in je agenda. <break time="1.2s" /> Zo werkt het.
```

| Start (s) | Zin | Beeld (frame-exact) |
|---|---|---|
| 0,2 | Verjaardagen vergeet je nooit. | Kop en kalender (frame 0) |
| 3,1 | Ze hangen waar je elke dag kijkt. | Kop 2 (3,00 s), blad slaat om (3,27 s) |
| 6,4 | Buddy zet je rekeningen in je agenda. | Kop 3 (5,90 s), "Huur" (6,43 s), papier wordt agenda (8,57 s) |
| 10,7 | Zo werkt het. | Knop (10,60 s) |

Doellengte mp3: ~11,7 s (19 woorden). De derde zin is een ingekorte versie van de kop (alle woorden staan in beeld).

## Ads Manager (bb_rustig_2701, koud)

| Veld | Tekst (uit de brief) |
|---|---|
| Primaire tekst | Verjaardagen vergeet je niet, want ze hangen waar je elke dag kijkt. Buddy doet hetzelfde met je rekeningen: stuur ze door en de betaaldatum staat in je agenda, met een seintje op je telefoon wanneer jij wilt. Geen app, geen bankkoppeling. |
| Kop | Zet je rekeningen waar je toch al kijkt |
| Beschrijving | Buddy, €3,49 per maand |
| Knop | Meer informatie |
| URL | https://betaalbuddy.nl/rustig-op-tijd/?utm_source=meta&utm_medium=paid_social&utm_campaign=bb_rustig_2701&utm_content=g7_verjaardag (tot de hoekpagina live is: `/start-met-betaalbuddy/`) |

Klopt met beeld en changelog.

## Caption (organisch)

```
Verjaardagen vergeet je nooit. Rekeningen soms wel. Het verschil? Waar ze hangen. 🎂

Zet ze op dezelfde plek: in je agenda.
📩 Stuur je rekening door naar je Buddy-adres
📅 Buddy zet de betaaldatum in je agenda, tussen je gewone afspraken
🔔 Je krijgt een seintje wanneer jij wilt

Betalen doe je zelf. Geen app. Geen bankkoppeling.

👉 Zo werkt het: link in bio

#betaalbuddy #rekeningen #agenda #rustigoptijd #geldzaken

Betaalbuddy is geen schuldhulp en betaalt niets voor je. Zorgen over geld? Bel gratis en anoniem met Geldfit: 0800-8115.
```

## Open controles
- Hookkop gelijk aan concept 42 (zie uniciteitstoets).
- Seintje-momenten, hoekpagina, Geldfit-regel, stem: zie G10.
