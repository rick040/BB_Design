Campagnecode: G5 · Campagne: bb_rustig_2701 (koud)

# BetaalBuddy · Instagram Reel-ad, campagne "Rustig op tijd", G5

## "Je portemonnee blijft dicht"

**In één zin:** je portemonnee zit dicht, met rits en slotje; Buddy klopt aan, de portemonnee schudt zacht nee, Buddy knikt en gaat ernaast zitten, en krijgt alleen de rekening die jij doorstuurt: hij leest bedrag en datum, de mail verdwijnt en de datum staat in je agenda.

| | |
|---|---|
| Formaat | 9:16 Reels 1080×1920 (`BB-G5Portemonnee-Reel`) · 4:5 feed 1080×1350 (`BB-G5Portemonnee-Feed`) |
| Lengte | 12,1 s (3 scènes, scène 1 heeft twee koppen; 30 fps), alles aan te passen in Remotion Studio |
| Laag | Koud, knop Meer informatie, utm_content `g5_portemonnee` |
| Safe zone | `adSafeZone` aan (default) |
| Geluid | Werkt zonder geluid |
| Code | `src/portemonnee/` · Studio-map `Rustig-G5-Portemonnee` |

### Uniciteitstoets
| | Concept 123 (rugzak) | Concept 101 (koffer) | **G5** |
|---|---|---|---|
| Invalshoek | Wat heeft Buddy van je? Alles op tafel | Geen app erbij | **Privacy als grens: jouw geldzaken blijven van jou** |
| Visueel systeem | Rugzak die omgekeerd wordt | Volle koffer | **Dichte portemonnee met slotje die blijft dicht** |
| Rol van Buddy | Keert zijn rugzak om | Schopt de app eruit | **Klopt aan, accepteert "nee" en wacht beleefd ernaast** |
| Einde | Rugzak leeg | Koffer dicht, bagagelabel | **Buddy zit naast de nog steeds dichte portemonnee** |
| Overgangen | Rits, omkiep | Labelflip, rits, flappen | **Muntrol (nieuw, `src/portemonnee/coinRoll.tsx`)** |

**Aanpassing ten opzichte van de brief:** de brief vroeg een rits-overgang; die zit al in 101, 123 en 126. Daarom een muntrol: een munt rolt binnen en opent de volgende scène in een cirkel die meegroeit. De rits zit nog wel op de portemonnee zelf. Verschilt nu op 4 van 5 punten van 123 en op 5 van 5 van 101.

---

## Storyboard (gemeten tijden)

### 1 · Hook: "Je portemonnee blijft dicht." (0,00 tot 2,60 s) · licht
- Frame 0: kop en een grote dichte portemonnee met rits en een geel slotje.
- 1,00 s: het slotje klikt even.

### 2 · "Buddy hoeft er niet in." (2,60 tot 5,90 s) · licht, zelfde shot
- 2,80 tot 3,60 s: Buddy hupt van rechts binnen.
- 3,73 s: de portemonnee schudt zacht nee (kort, drie keer).
- 4,60 s: Buddy knikt twee keer; 5,40 s hij gaat ernaast zitten.

### 3 · "Alleen de rekening die jij doorstuurt." (5,40 tot 9,80 s) · muntrol naar blauw
- De portemonnee staat links, nog steeds dicht; Buddy zit ernaast.
- 5,73 s: een doorgestuurde mail van Energieleverancier schuift binnen. 6,53 en 6,80 s: "€86,40" en "do 28 jan" lichten geel op.
- 7,53 tot 8,27 s: bedrag en datum vliegen naar het agenda-item "Betaal Energieleverancier" (28); 7,60 tot 8,20 s de mail lost op; 8,13 s "✓ Mail weggegooid". Buddy knijpt blij zijn ogen dicht (8,60 s).

### 4 · CTA (9,30 tot 12,10 s) · muntrol van rechts, blauw
- Woordmerk (9,57 s), knop "Zo werkt het" (9,90 s), subregel "Geen app · geen bankkoppeling" (10,77 s). Onderaan de dichte portemonnee met Buddy ernaast.

**Afwijkingen van de brief**
- Overgang muntrol in plaats van rits (zie boven).
- Totaal 12,1 s in plaats van 12 s.
- Extra label "Mail weggegooid" bij het oplossen van de mail, zodat het zonder geluid te snappen is.

<!-- copycheck:off -->
## Copyregels
- Geen prijs, geen rood (slotje en markering geel). Afzender generiek.
- "Mail weggegooid": klopt met de productuitleg (bedrag en datum blijven tot 14 dagen na de vervaldatum bewaard; niet "Buddy bewaart niets" zeggen).
- Geen woord "schuld"; de portemonnee is beeldspraak voor je geldzaken, niemand wordt aangesproken op zijn situatie.
<!-- copycheck:on -->

## Voice-over (ElevenLabs, Multilingual v2, Speed 0,95, rustige stem)

```
<break time="0.2s" /> Je portemonnee blijft dicht. <break time="0.3s" /> Buddy hoeft er niet in. <break time="1.0s" /> Alleen de rekening die jij doorstuurt. <break time="1.1s" /> Zo werkt het.
```

| Start (s) | Zin | Beeld (frame-exact) |
|---|---|---|
| 0,2 | Je portemonnee blijft dicht. | Kop en portemonnee (frame 0) |
| 2,9 | Buddy hoeft er niet in. | Kop 2 (2,60 s), Buddy hupt binnen (2,80 s) |
| 5,8 | Alleen de rekening die jij doorstuurt. | Kop 3 (5,53 s), mail schuift binnen (5,73 s) |
| 10,0 | Zo werkt het. | Knop (9,90 s) |

Doellengte mp3: ~11,0 s (17 woorden).

## Ads Manager (bb_rustig_2701, koud)

| Veld | Tekst (uit de brief) |
|---|---|
| Primaire tekst | Buddy komt niet aan je bank en niet in je mailbox. Je stuurt alleen de rekening door die je wilt onthouden. Buddy zet de betaaldatum in je agenda, geeft je op tijd een seintje en gooit de mail daarna weg. |
| Kop | Je portemonnee blijft dicht |
| Beschrijving | Buddy, €3,49 per maand |
| Knop | Meer informatie |
| URL | https://betaalbuddy.nl/rustig-op-tijd/?utm_source=meta&utm_medium=paid_social&utm_campaign=bb_rustig_2701&utm_content=g5_portemonnee (tot de hoekpagina live is: `/start-met-betaalbuddy/`) |

Klopt met beeld en changelog.

## Caption (organisch)

```
Je geldzaken zijn van jou. Daar hoeft niemand in te kijken. Buddy ook niet. 🔒

Zo werkt het:
📩 Je stuurt alleen de rekening door die je wilt onthouden
📅 Buddy zet de betaaldatum in je agenda
🗑️ De mail wordt daarna weggegooid

Geen bankkoppeling. Geen toegang tot je mailbox. Geen app.

👉 Zo werkt het: link in bio

#betaalbuddy #privacy #rekeningen #rustigoptijd #geldzaken

Betaalbuddy is geen schuldhulp en betaalt niets voor je. Zorgen over geld? Bel gratis en anoniem met Geldfit: 0800-8115.
```

## Open controles
- "Mail weggegooid" (beeld) en "gooit de mail daarna weg" (Ads Manager): bevestigen dat dit nog zo werkt.
- Hoekpagina, Geldfit-regel, stem: zie G10.
