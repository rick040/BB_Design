Campagnecode: G4 · Campagne: bb_rustig_2701 (warm)

# BetaalBuddy · Instagram Reel-ad, campagne "Rustig op tijd", G4

## "Gewoon duidelijk." (prijskaartje)

**In één zin:** voor wie twijfelt over weer een abonnement: een prijskaartje aan een touwtje laat meteen zien wat Buddy kost (€3,49 per maand), draait om naar zo'n €0,81 per week, Buddy plakt er drie stickers op (geen automatische incasso, opzeggen met één mail, geen bankkoppeling) en aan het eind hangt het kaartje aan de knop.

| | |
|---|---|
| Formaat | 9:16 Reels 1080×1920 (`BB-G4Prijskaartje-Reel`) · 4:5 feed 1080×1350 (`BB-G4Prijskaartje-Feed`) |
| Lengte | 13,8 s (414 frames, 30 fps; 3 scènes, scène 1 bevat brief-scène 1 en 2), alles aan te passen in Remotion Studio |
| Laag | Warm, knop Nu aanmelden, utm_content `g4_prijs` |
| Safe zone | `adSafeZone` aan (default): kop, prijs, stickers en knop tussen y=280 en y=1250 in 9:16 |
| Geluid | Werkt zonder geluid. Voice-over zegt alleen wat in beeld staat |
| Code | `src/prijskaartje/` · Studio-map `Rustig-G4-Prijskaartje` · overgang `src/prijskaartje/tagFlip.tsx` |

### Uniciteitstoets
Gezocht in alle CONCEPT-bestanden op alle remote branches op prijs, kaartje, label, sticker, 3,49 en ijsberg. Dichtstbij liggen 76 (spaarpot: ook een bungelend prijskaartje en "Weer een abonnement?"), 66 (weegschaal met prijskaartje €3,49), 92 (taximeter "€3,49 per maand. Vast.") en W1 (prijs in de CTA-subregel). De ijsberg (42) is alleen overwogen, niet gebouwd.

| | Concept 76 (spaarpot) | Concept 92 (taximeter) | W1 (Zo werkt het) | **G4** |
|---|---|---|---|---|
| Invalshoek | Mythe "zonde van je geld" tegenover €40 aanmaning | Vergeten rekening tikt door, Buddy vast tarief | Uitleg in drie stappen | **Wat kost het precies en kan er iets onverwachts gebeuren: prijs, geen incasso, opzeggen** |
| Visueel systeem | Geel kaartje boven een spaarvarken, munten | Taximeter met rollende cijfers | Telefoon-UI | **Wit hangkaartje is het hele beeld, draait om (maand naar week), krijgt drie gekleurde stickers** |
| Rol van Buddy | Zit op de gleuf, wipt een muntje | Daklicht op de meter | Kijkt mee | **Plakt de stickers erop, één per tel** |
| Einde | "€3,49 per maand" groot, muntje in klein varken | Meter op €3,49, knop | Springt over 1, 2, 3 | **Het kaartje valt aan een touwtje onder de knop en Buddy geeft het een duwtje** |
| Overgangen | Coin flip, gleuf-reveal | Koplamp | Sheet omhoog, slide | **Kaartje-flip (nieuw, `src/prijskaartje/tagFlip.tsx`)** |

Verschilt van 76 op 4 van 5 punten (alleen het bungelende kaartje deelt het), van 92 en W1 op 5 van 5. Geen aanpassing van metafoor nodig. **Overgang:** de brief vroeg een kaartje-flip; een gewone `flip` zit al in K3 en een munt-flip in 76, dus het beeld krimpt hier tot de vorm van een hangkaartje (afgeschuinde hoeken, gaatje, touwtje naar boven), draait een halve slag om het touwtje en de achterkant is de volgende scène, die weer uit het kaartje groeit.

---

## Storyboard (gemeten tijden, timeline.py)

### 1 · Hook: "Wat kost Buddy?" (0,00 tot 6,40 s) · licht, één shot
- Frame 0: kop "Wat kost Buddy?" staat er al; een wit prijskaartje aan een touwtje bungelt aan een spijkertje: **€3,49 per maand**. Het kaartje draait een beetje heen en weer om het touwtje.
- 2,60 s: het kaartje draait om (halve slag, klein naveren); vanaf 3,20 s staat de achterkant: **zo'n €0,81 per week** (tot 5,50 s, 2,3 s leesbaar).

### 2 · "Gewoon duidelijk." (5,50 tot 11,50 s) · kaartje-flip naar blauw
- 5,50 tot 6,40 s: het hele beeld wordt een hangkaartje, draait om zijn touwtje; de achterkant is de blauwe scène.
- Groot wit kaartje: €3,49, per maand, zo'n €0,81 per week. Kop "Gewoon duidelijk." (staat vanaf 5,90 s). Buddy staat rechts naast het kaartje.
- Buddy gooit en plakt drie stickers, elk met een vinkje dat zichzelf tekent: **Geen automatische incasso** (geel, 6,57 s), **Opzeggen met één mail** (lichtblauw, 7,53 s), **Geen bankkoppeling** (lichtturkoois, 8,50 s). Bij elke klap wiebelt het kaartje. Elke sticker blijft minstens 2,1 s volledig staan.

### 3 · CTA (10,60 tot 13,80 s) · kaartje-flip, blauw
- Woordmerk (10,93 s), knop "Start met Buddy" (11,20 s). 11,60 s: het kaartje (€3,49 per maand) zakt aan een touwtje onder de knop en veert na. 12,67 s: Buddy hupt ertegenaan en het kaartje slingert.

**Afwijkingen van de brief**
- Lengte 13,8 s in plaats van 13 s: de kop en elke sticker staan minstens 2 s volledig, en de kaartje-flip overlapt 0,9 s.
- Brief-scène 1 en 2 zijn één shot; de kop "Wat kost Buddy?" blijft staan terwijl het kaartje omdraait (de brief gaf scène 2 geen kop).
- De prijs staat al op frame 0, zodat de hook zonder geluid meteen het antwoord geeft.
- Op het grote kaartje in scène 2 staat de weekprijs klein onder de maandprijs, zodat beide prijzen samen met de stickers in beeld zijn.
- Eigen einde: het kaartje hangt aan de knop (niet in de brief), om te verschillen van het einde van 76.
- Overgang kaartje-flip twee keer (naar blauw en naar de CTA); geen andere overgangen. In 4:5 zit het gaatje kleiner en hoger, want de kop staat daar hoger.
- Geen CTA-subregel: wat er zou staan (geen bankkoppeling) staat al op een sticker.

<!-- copycheck:off -->
## Copyregels
- Dit is de enige video van de campagne met prijs in beeld: "€3,49 per maand" en "zo'n €0,81 per week" (berekend: 3,49 × 12 / 52 = 0,805, afgerond €0,81). check_copy.py markeert de prijs; dat is hier verwacht. €3,49 is het Buddy-pakket (met betaaldatum in je agenda en seintje), niet een kaal pakket zonder herinneringen; nooit "vanaf".
- "30 dagen geld terug" niet in beeld, alleen in de Ads Manager-teksten.
- Geen rood (stickers geel #FFCE31, lichtblauw en lichtturkoois; gecontroleerd op de MP4), geen verloop, geen merknamen. Geen woord "schuld", "gratis" of "proefperiode" in beeld; geen aanspreken op financiële situatie.
- Nergens de suggestie dat Buddy voor je betaalt: het gaat over wat Buddy kost en hoe je opzegt.
- check_copy.py (schema en dit bestand): 28 treffers, alle beoordeeld. Prijs: verwacht. €40: alleen in de vergelijkingstabel over concept 76, niet in beeld. "geld terug": alleen in de Ads Manager-teksten en deze regels. "gratis": alleen in de Geldfit-regel of ontkend.
<!-- copycheck:on -->

## Voice-over (ElevenLabs, Multilingual v2, Speed 0,95, rustige stem)

```
<break time="0.2s" /> Wat kost Buddy? <break time="0.3s" /> Drie euro negenenveertig per maand. <break time="0.2s" /> Zo'n eenentachtig cent per week. <break time="0.8s" /> Geen automatische incasso. <break time="0.2s" /> Opzeggen met één mail. <break time="0.2s" /> Geen bankkoppeling. <break time="0.6s" /> Start met Buddy.
```

| Start (s) | Zin | Beeld (frame-exact) |
|---|---|---|
| 0,2 | Wat kost Buddy? | Kop en kaartje €3,49 per maand (frame 0) |
| 1,5 | Drie euro negenenveertig per maand. | Voorkant van het kaartje (tot 2,60 s) |
| 3,7 | Zo'n eenentachtig cent per week. | Achterkant staat vanaf 3,20 s |
| 6,4 | Geen automatische incasso. | Sticker 1 op 6,57 s |
| 8,0 | Opzeggen met één mail. | Sticker 2 op 7,53 s |
| 9,4 | Geen bankkoppeling. | Sticker 3 op 8,50 s |
| 11,2 | Start met Buddy. | Knop op 11,20 s |

Doellengte mp3: ~12,3 s (25 woorden, rustig tempo). De stem loopt bij de stickers iets achter het beeld aan; dat is bewust (eerst zien, dan horen). "Gewoon duidelijk." staat als kop in beeld maar wordt niet gezegd, anders past het niet tussen prijs en stickers. Klopt de lengte niet: breaks korter of langer, of per zin genereren en op de cue-tijden zetten. Zet de mp3 in `public/` en de bestandsnaam in de prop `music` (`musicVolume` 1). Stem niet gegenereerd.

## Ads Manager (bb_rustig_2701, warm)

| Veld | Tekst (uit de brief) |
|---|---|
| Primaire tekst | Buddy kost €3,49 per maand. Er gaat niets automatisch van je rekening af: je krijgt elke maand gewoon een factuur. Opzeggen doe je met één mail, en Buddy koppelt nooit met je bank. Niet blij? Binnen 30 dagen je geld terug. |
| Kop | €3,49 per maand. Verder niks. |
| Beschrijving | 30 dagen geld terug |
| Knop | Nu aanmelden |
| URL | https://betaalbuddy.nl/rustig-op-tijd/?utm_source=meta&utm_medium=paid_social&utm_campaign=bb_rustig_2701&utm_content=g4_prijs (tot de hoekpagina live is: `https://betaalbuddy.nl/start-met-betaalbuddy/` met dezelfde parameters) |

Klopt met beeld en changelog; geen voorstel tot wijziging.

## Caption (organisch)

```
Wat kost Buddy? Gewoon duidelijk. 🏷️

€3,49 per maand. Dat is zo'n €0,81 per week.

✔️ Geen automatische incasso: je krijgt elke maand een factuur
✔️ Opzeggen met één mail
✔️ Geen bankkoppeling

Je stuurt je rekening door, Buddy zet de betaaldatum in je agenda en je krijgt op tijd een seintje. Betalen doe je zelf.

👉 Start met Buddy via de link in bio

#betaalbuddy #rekeningen #geldzaken #rustigoptijd #budgetteren

Betaalbuddy is geen schuldhulp en betaalt niets voor je. Zorgen over geld? Bel gratis en anoniem met Geldfit: 0800-8115.
```

## Open controles
- **Weekprijs €0,81:** berekend (3,49 × 12 / 52), nog niet bevestigd. Moet gelijk zijn aan wat de onboarding toont; zo niet, prop `tag.weekPrice` en `stickers.weekLine` aanpassen.
- **"Geen automatische incasso"** (maandfactuur) en **"Opzeggen met één mail"** (via stop@): kloppen met de changelog van 29 nov; vlak voor livegang nog eens nalopen.
- **Prijs €3,49 per maand** (Buddy-pakket): vlak voor livegang controleren.
- **Hoekpagina** `/rustig-op-tijd/` bestaat nog niet.
- **Geldfit-regel** in de caption: akkoord van Rick staat nog open. Het woord "gratis" in die regel slaat op Geldfit, niet op Buddy.
- **Stem** niet gegenereerd (ElevenLabs-credits zijn op).
