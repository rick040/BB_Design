Campagnecode: G10 · Campagne: bb_rustig_2701 (warm, ook in bb_warm_2612)

# BetaalBuddy · Instagram Reel-ad, campagne "Rustig op tijd", G10

## "Doorsturen. Buddy onthoudt de rest." (papieren vliegtuigje)

**In één zin:** voor wie wil weten hoe het werkt: de rekening in je mail vouwt zich tot een papieren vliegtuigje, Buddy vangt hem, vouwt hem open en zet de datum in je agenda, en daarna krijg je een seintje wanneer jij wilt.

| | |
|---|---|
| Formaat | 9:16 Reels 1080×1920 (`BB-G10Vliegtuigje-Reel`) · 4:5 feed 1080×1350 (`BB-G10Vliegtuigje-Feed`) |
| Lengte | 15,2 s (4 scènes, scène 1 heeft twee koppen; 30 fps), alles aan te passen in Remotion Studio |
| Laag | Warm, knop Nu aanmelden, utm_content `g10_vliegtuig` |
| Safe zone | `adSafeZone` aan (default): koppen, bedragen en knop tussen y=280 en y=1250 in 9:16 |
| Geluid | Werkt zonder geluid. Voice-over zegt alleen wat in beeld staat |
| Code | `src/vliegtuigje/` · Studio-map `Rustig-G10-Vliegtuigje` · gedeeld campagnedeel in `src/rustig/` |

### Uniciteitstoets
Vergeleken met de 74 concepten die op de branches van de repo staan (de rest van de 130+ is niet gepusht).

| | Concept 96 (papieren vliegtuig) | W1 (Zo werkt het) | **G10** |
|---|---|---|---|
| Invalshoek | Privacy: ketting naar een app breekt | Uitleg in drie stappen | **Uitleg in drie stappen, rustige toon** |
| Visueel systeem | Ketting, vliegtuig vliegt naar de agenda | Telefoon-UI, typend adres | **Rekeningkaart vouwt tot vliegtuig, vlieglijn met stippels, vliegtuig vouwt weer open tot agenda-item** |
| Rol van Buddy | Vangt en vliegt mee | Kijkt mee naast de agenda | **Vangt, vouwt open, leest bedrag en datum** |
| Einde | Agenda | Springt over 1, 2, 3 | **Gooit nog een vliegtuigje dat landt als de knop** |
| Overgangen | Breuk, vouw | Sheet omhoog, slide | **Vliegtuig-wipe (nieuw, `src/vliegtuigje/planeWipe.tsx`), fade** |

Verschilt van 96 op 4 van 5 punten en van W1 op 4 van 5. **Aanpassing ten opzichte van de brief:** de brief vroeg een vouw-wipe; die zit al in concept 96, dus de overgang is een vliegtuig-wipe (een vliegtuigje trekt de volgende scène met een schuine rand en een stippellijn binnen).

---

## Storyboard (gemeten tijden)

### 1 · Hook: "Rekening per mail?" (0,00 tot 2,60 s) · licht
- Frame 0: kop en telefoon met de mail van Zorgverzekeraar: Factuur, Te betalen €132,50, Vóór vr 18 dec, knop Doorsturen.
- 0,87 s en 1,20 s: bedrag en datum krijgen een gele markeerstreep.

### 2 · "1. Doorsturen naar je Buddy-adres." (2,60 tot 6,40 s) · licht, zelfde shot
- 2,80 s: tik op Doorsturen; 3,00 s het veld "Aan:" schuift in en typt "jouwcode@in.betaalbuddy.nl" (3,20 tot 4,00 s).
- 4,13 s: de rekening komt uit de telefoon omhoog; 4,40 tot 4,87 s hij vouwt zich tot een papieren vliegtuigje.
- 4,93 s: het vliegtuigje vliegt rechtsboven weg met een stippellijn; 5,27 s melding "Doorgestuurd".

### 3 · "2. Staat in je agenda." (6,00 tot 10,20 s) · vliegtuig-wipe naar blauw
- Agendaweek december, ma 14 tot zo 20. Het vliegtuigje komt van links binnen (6,40 s).
- 7,07 s: Buddy vangt hem (squash); 7,33 tot 7,80 s hij vouwt hem open: Zorgverzekeraar, €132,50, vr 18 dec, die geel oplichten (8,00 en 8,20 s).
- 8,67 tot 9,27 s: het blad vliegt de agenda in en wordt een blok "Betaal €132,50" op vr 18, label "Zorgverzekeraar · €132,50". Buddy springt blij (9,33 s).

### 4 · "3. Seintje wanneer jij wilt." (9,80 tot 12,70 s) · fade, blauw
- Vergrendelscherm (vrijdag 11 december, 09:41). 10,20 s: grote melding van je agenda: "Zorgverzekeraar · over 7 dagen", "Betaal €132,50 · vr 18 dec". Telefoon zoemt kort en zacht (10,60 s). Buddy kijkt op vanonder de melding.

### 5 · CTA (12,30 tot 15,20 s) · vliegtuig-wipe, blauw
- Woordmerk (12,63 s). Buddy gooit nog een vliegtuigje; dat maakt een boog en landt als de knop "Start met Buddy" (13,30 s). Subregel "Geen app · geen bankkoppeling" (13,70 s).

**Afwijkingen van de brief**
- Lengte 15,2 s in plaats van 13 s: vier koppen die elk minstens 2 s volledig leesbaar zijn (tempo-eis voor deze doelgroep), plus een losse eindscène zodat stap 3 niet in de CTA verdwijnt.
- Overgang vliegtuig-wipe in plaats van vouw-wipe (zie uniciteitstoets).
- Stap 3 en de CTA zijn twee scènes; de brief had ze in één scène van 3 s.
- De melding staat groot over het vergrendelscherm, zodat hij leesbaar is op een telefoon.

<!-- copycheck:off -->
## Copyregels
- Geen prijs in beeld (alleen G4). Geen "30 dagen geld terug" in beeld; wel in de Ads Manager-teksten uit de brief (bevestigd in de changelog van 28 nov).
- Geen rood: markeerstrepen in geel. Afzender generiek: Zorgverzekeraar. Adres `jouwcode@in.betaalbuddy.nl` is een voorbeeld.
- Seintje komt van "Agenda" met een generiek agenda-icoon (geen app). "over 7 dagen" is een voorbeeld van een zelfgekozen moment (prop `notify.line1`).
- Geen woord "schuld", geen aanspreken op financiële situatie.
<!-- copycheck:on -->

## Voice-over (ElevenLabs, Multilingual v2, Speed 0,95, rustige stem)

```
<break time="0.2s" /> Rekening per mail? <break time="0.9s" /> Eén. Stuur hem door naar je Buddy-adres. <break time="0.8s" /> Twee. Staat in je agenda. <break time="1.2s" /> Drie. Een seintje wanneer jij wilt. <break time="0.5s" /> Start met Buddy.
```

| Start (s) | Zin | Beeld (frame-exact) |
|---|---|---|
| 0,2 | Rekening per mail? | Kop en telefoon met de rekening (frame 0) |
| 2,8 | Eén. Stuur hem door naar je Buddy-adres. | Kop 1 (2,60 s), tik op Doorsturen (2,80 s), adres typt |
| 6,5 | Twee. Staat in je agenda. | Kop 2 (6,13 s), Buddy vangt (7,07 s) |
| 10,2 | Drie. Een seintje wanneer jij wilt. | Kop 3 (9,87 s), melding (10,20 s) |
| 13,4 | Start met Buddy. | Knop landt (13,30 s) |

Doellengte mp3: ~14,4 s (22 woorden, iets trager dan eerdere concepten). Klopt hij niet: breaks korter of langer maken, of per zin genereren en op de cue-tijden zetten. Zet de mp3 in `public/` en de bestandsnaam in de prop `music` (`musicVolume` 1).

## Ads Manager (bb_rustig_2701, warm; ook bb_warm_2612)

| Veld | Tekst (uit de brief) |
|---|---|
| Primaire tekst | Zo werkt Buddy. Je stuurt een rekening door naar je eigen Buddy-adres. Buddy zet de betaaldatum in je agenda. Je krijgt een seintje op je telefoon wanneer jij wilt. Geen app, geen bankkoppeling, en de mail wordt daarna weggegooid. Niet blij? Binnen 30 dagen je geld terug. |
| Kop | Doorsturen. Buddy onthoudt de rest. |
| Beschrijving | €3,49 per maand, 30 dagen geld terug |
| Knop | Nu aanmelden |
| URL | https://betaalbuddy.nl/rustig-op-tijd/?utm_source=meta&utm_medium=paid_social&utm_campaign=bb_rustig_2701&utm_content=g10_vliegtuig (tot de hoekpagina live is: `/start-met-betaalbuddy/` met dezelfde parameters; in bb_warm_2612 `utm_campaign=bb_warm_2612`) |

Klopt met beeld en changelog; geen voorstel tot wijziging.

## Caption (organisch)

```
Rekening per mail? Zo hoef je de datum niet zelf te onthouden. ✈️

1️⃣ Stuur de mail door naar je eigen Buddy-adres
2️⃣ Buddy zet de betaaldatum in je agenda
3️⃣ Je krijgt een seintje op je telefoon, wanneer jij wilt

Betalen doe je zelf. Geen app. Geen bankkoppeling. Buddy ziet alleen wat jij doorstuurt.

👉 Start met Buddy via de link in bio

#betaalbuddy #rekeningen #geldzaken #rustigoptijd #budgetteren

Betaalbuddy is geen schuldhulp en betaalt niets voor je. Zorgen over geld? Bel gratis en anoniem met Geldfit: 0800-8115.
```

## Open controles
- **Seintje-momenten:** de changelog bevestigt "Jij kiest wanneer", niet welke keuzes er precies zijn. "over 7 dagen" staat als voorbeeld in beeld.
- **"de mail wordt daarna weggegooid"** (primaire tekst): klopt met de productuitleg; bedrag en datum blijven tot 14 dagen na de vervaldatum bewaard.
- **Hoekpagina** `/rustig-op-tijd/` bestaat nog niet.
- **Geldfit-regel** in de caption: akkoord van Rick staat nog open (changelog 29 nov). Het woord "gratis" in die regel slaat op Geldfit, niet op Buddy.
- **Stem** niet gegenereerd (ElevenLabs-credits waren op, zie changelog).
