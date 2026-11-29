Campagnecode: G6 · Campagne: bb_rustig_2701 (organisch, ook koud te testen)

# BetaalBuddy · Instagram Reel, campagne "Rustig op tijd", G6

## "Seintje. Betalen. Weer een maand." (het plantje)

**In één zin:** rust komt niet in één dag; op de vensterbank staat een klein stekje, en elke maand gaat hetzelfde rustige ritme (seintje, jij betaalt, de dag gaat af) en krijgt het plantje er een blaadje bij, tot Buddy het een paar maanden later water geeft en het flink gegroeid is.

| | |
|---|---|
| Formaat | 9:16 Reels 1080×1920 (`BB-G6Plantje-Reel`) · 4:5 feed 1080×1350 (`BB-G6Plantje-Feed`) |
| Lengte | 14,0 s (3 scènes, scène 1+2 is één doorlopend shot; 30 fps, 420 frames), alles aan te passen in Remotion Studio |
| Laag | Organisch (ook koud te testen), utm_content `g6_plantje` |
| Safe zone | `adSafeZone` aan (default): koppen en knop tussen y=280 en y=1250 in 9:16. Voor een puur organische post mag `adSafeZone` uit; dan wordt het beeld groter (gecontroleerd als still, zie open controles) |
| Geluid | Werkt zonder geluid. Voice-over zegt alleen wat in beeld staat |
| Code | `src/plantje/` · Studio-map `Rustig-G6-Plantje` · eigen overgang `src/plantje/windowLight.tsx` |

### Uniciteitstoets
Gezocht op plant, stekje, groei, blad, gieter, zaadje, boom en vensterbank in alle CONCEPT-bestanden op alle branches. Eén concept ligt er dichtbij: **concept 40 "Buddy denkt eraan. Niks verdort."** (branch `claude/amazing-goldberg-37txc4`): drie kamerplanten op een vensterbank, Buddy met een gieter, en als overgang een "leaf reveal" (de nieuwe scène ontvouwt zich in een groeiend blad). Ook vergeleken met G7 (kalender aan de muur) en K2 (scheurkalender die omslaat).

| | Concept 40 (kamerplant) | G7 (verjaardagskalender) | **G6** |
|---|---|---|---|
| Invalshoek | Verwaarlozing die je pas te laat ziet (plant verwelkt, label wordt "Aanmaning") | Zet je rekeningen waar je toch al kijkt | **Ritme: rust groeit maand na maand, geen probleemscène** |
| Visueel systeem | Drie potten met labels die verwelken en opbloeien, meldingen | Ringbandkalender op een tegelmuur, papier wordt telefoonagenda | **Eén stekje plus maandkalender als time-lapse: per maand een bel, een vinkje "betaald" en een blaadje; het blad wordt afgescheurd en valt** |
| Rol van Buddy | Tuinier: zijn water (= de herinneringen) laat de plant leven | Schrijft met stift tussen de verjaardagen | **Pas in scène 3 en klein: geeft water. De plant groeit doordat jij betaalt, niet door Buddy** |
| Einde | Plant bloeit, Buddy zit zelf in een bloempot met een spruitje | Buddy onderstreept de knop | **Stil slotbeeld: gegroeide plant op de vensterbank in raamlicht, Buddy leunt ertegen** |
| Overgangen | Leaf reveal (blad) | Ringband-flip | **Raamlicht (nieuw): zonlicht door een raam met vier ruiten valt schuin binnen en groeit tot het hele beeld; de nieuwe scène staat in de ruiten** |

Met de brief zoals hij was (blad-overgang, vensterbank, gieter) verschilde G6 van concept 40 op maar 2 van 5 punten. **Aanpassing:** overgang raamlicht in plaats van een blad dat het beeld vult, omdat de blad-overgang al in concept 40 zit; daarmee verschilt G6 op 4 van 5 punten (alleen de vensterbank met gieter is gedeeld). De kalender in scène 2 slaat ook niet om (dat zit al in G7 en K2): het maandblad wordt afgescheurd en valt naar beneden.

---

## Storyboard (gemeten tijden, timeline.py)

### 1+2 · Hook en de maanden: "Rust komt niet in één dag." (0,00 tot 7,60 s, overgang vanaf 6,90 s) · licht, één shot
- Frame 0: hele kop, een raam, op de vensterbank een klein stekje (twee blaadjes) in een blauwe pot, aan de muur een maandkalender op **januari** (2027) met een klem. Een lichtvlek van het raam schuift heel langzaam over de vensterbank (de tijd gaat).
- 0,60 s: gele ring om de 28.
- **Januari** · 2,00 s: geel belletje met chip **"Seintje"** rinkelt (golflijntjes, zonder geluid te zien). 2,47 s: een vlakke hand (zachtblauw, geen huid) tikt op de 28; vinkje en het woord **"betaald"**. 2,60 tot 3,13 s: er ontvouwt zich een blaadje. 3,07 s: het januariblad scheurt los en valt naar beneden.
- **Februari** · 3,40 s bel, 3,87 s tik en "betaald", 4,00 s blaadje, 4,47 s blad valt.
- **Maart** · 4,80 s bel, 5,27 s tik en "betaald", 5,40 tot 5,93 s blaadje (nu vijf). Maart blijft staan tot de overgang.

### 3 · "Seintje. Betalen. Weer een maand." (6,90 tot 11,30 s) · raamlicht naar blauw
- Raamlicht (geel randje) valt schuin binnen en vult het beeld. Kop woord voor woord vanaf 7,10 s.
- Maanden later: de plant is flink gegroeid (acht blaadjes), kalender op **juni**.
- 7,17 s: belletje bij de kalender ("Seintje."). 7,23 s: Buddy (wit) hupt van rechts binnen met een geel gietertje. 7,70 s: de 28 van juni krijgt een vinkje ("Betalen.").
- 8,03 s: het gietertje kantelt, water druppelt in de pot, de plant veert op. 8,83 tot 9,50 s: nog een blaadje ("Weer een maand."). 10,03 s: Buddy hupt blij, ogen dicht.

### 4 · CTA (10,60 tot 14,00 s) · raamlicht (van rechts, zachtblauw randje), blauw
- 10,87 s woordmerk, 11,20 s knop **"Begin met één rekening"**, 11,60 s subregel "Geen app · geen bankkoppeling".
- Slotbeeld: de gegroeide plant op de vensterbank in een lichtvlek met vier ruiten, Buddy leunt ertegen en knippert (12,67 s).

**Cover:** frame 86 (2,87 s): kop, stekje waar het derde blaadje uit komt, bel met "Seintje", januari met vinkje en "betaald", hand op de 28 (`renders/BB_G6_Plantje_cover.png`).

**Afwijkingen van de brief**
- Overgang raamlicht in plaats van een blad dat het beeld vult: de blad-overgang zit al in concept 40 (zie uniciteitstoets).
- De kalender bladert niet om maar het maandblad wordt afgescheurd en valt, omdat ringband-flip (G7) en omslaande blaadjes (K2) al gebruikt zijn.
- Scène 1 en 2 zijn één shot zonder tweede kop; de kop "Rust komt niet in één dag." blijft staan terwijl de maanden voorbijgaan, en de eerste bel komt op 2,0 s in plaats van 2,5 s zodat de hook sneller beweegt.
- "Een hand tikt betaald" is uitgewerkt als een vlakke hand die de dag op de papieren kalender afvinkt, met het woord "betaald" eronder: geen app-scherm, geen betaalknop.
- In scène 3 komen bel en vinkje (op een kalender op juni) nog één keer terug, zodat elk woord van de kop een eigen beeld heeft; "juni" laat zien dat er maanden voorbij zijn.
- Scènegrenzen 6,9 en 10,6 s in plaats van 7,0 en 11,0 s, omdat de overgangen van 0,7 s overlappen; totale lengte 14,0 s zoals gevraagd.

<!-- copycheck:off -->
## Copyregels
- Geen prijs in beeld (alleen G4). "30 dagen geld terug" niet in beeld en ook niet in de Ads Manager-teksten van deze brief.
- Geen rood: accenten in geel (bel, ring, gietertje, raamlicht), blaadjes in teal (merktoken), aarde in gedempt bruin. Geen verloop.
- Het plantje is beeldspraak: geen app-scherm, geen reeks, geen punten, geen streak. De vinkjes staan op een papieren kalender en er staat nooit een teller of rij vinkjes in beeld.
- Seintje is een belletje met chip "Seintje"; er wordt geen app en geen specifiek seintje-moment getoond. De hand is een vlakke vorm.
- Geen merknamen, geen afzender, geen bedragen, geen "schuld", geen aanspreken op financiële situatie.
<!-- copycheck:on -->

## Voice-over (ElevenLabs, Multilingual v2, Speed 0,95, rustige stem)

```
<break time="0.2s" /> Rust komt niet in één dag. <break time="0.3s" /> Elke maand een seintje. Jij betaalt. <break time="0.4s" /> Er komt een blaadje bij. <break time="1.3s" /> Seintje. Betalen. Weer een maand. <break time="1.8s" /> Begin met één rekening.
```

| Start (s) | Zin | Beeld (frame-exact) |
|---|---|---|
| 0,2 | Rust komt niet in één dag. | Kop, stekje en kalender op januari (frame 0) |
| 2,0 | Elke maand een seintje. Jij betaalt. | Bel januari (2,00 s), tik en "betaald" (2,47 s), februari (3,40 s, tik 3,87 s) |
| 4,6 | Er komt een blaadje bij. | Bel maart (4,80 s), blaadje (5,40 tot 5,93 s) |
| 7,2 | Seintje. Betalen. Weer een maand. | Kop (7,10 s), bel (7,17 s), vinkje juni (7,70 s), water (8,03 s), blaadje (8,83 s) |
| 11,2 | Begin met één rekening. | Knop (11,20 s) |

Doellengte mp3: ~12,6 s (27 woorden). Klopt hij niet: breaks korter of langer maken, of per zin genereren en op de cue-tijden zetten. Zet de mp3 in `public/` en de bestandsnaam in de prop `music` (`musicVolume` 1). Stem niet gegenereerd.

## Ads Manager (bb_rustig_2701; vooral organisch, ook koud te testen)

| Veld | Tekst (uit de brief) |
|---|---|
| Primaire tekst | Op tijd betalen wordt makkelijker als het een ritme wordt. Stuur je rekeningen door naar Buddy en je krijgt elke keer op tijd een seintje in je agenda. Jij betaalt, maand na maand. Begin gewoon met één rekening. |
| Kop | Seintje. Betalen. Weer een maand. |
| Beschrijving | Geen app. Geen bankkoppeling. |
| Knop | De brief noemt geen knop. **Voorstel bij een koude test: Meer informatie** (zoals de andere koude video's; past bij een eerste kennismaking). Als warme test: Nu aanmelden. |
| URL | https://betaalbuddy.nl/rustig-op-tijd/?utm_source=meta&utm_medium=paid_social&utm_campaign=bb_rustig_2701&utm_content=g6_plantje (tot de hoekpagina live is: `https://betaalbuddy.nl/start-met-betaalbuddy/` met dezelfde parameters) |

Klopt met beeld en productuitleg; geen voorstel tot wijziging van de teksten.

## Caption (organisch)

```
Rust komt niet in één dag. Het wordt makkelijker als het een ritme wordt. 🌱

Stuur een rekening door naar je eigen Buddy-adres. De betaaldatum staat in je agenda en je krijgt op tijd een seintje op je telefoon. Jij betaalt. Weer een maand.

Begin gewoon met één rekening.

Geen app. Geen bankkoppeling.

👉 Link in bio

#betaalbuddy #rustigoptijd #rekeningen #geldzaken #budgetteren

Betaalbuddy is geen schuldhulp en betaalt niets voor je. Zorgen over geld? Bel gratis en anoniem met Geldfit: 0800-8115.
```

## Open controles
- **Organische versie:** met `adSafeZone: false` staat het beeld groter en lager (frames 86, 262 en 400 als still bekeken, ziet er goed uit). De opgeleverde MP4's hebben de safe zone aan, zodat dezelfde file ook als advertentie kan. Wil je voor organisch een aparte render: `npx remotion render BB-G6Plantje-Reel out/BB-G6Plantje-Reel-organisch.mp4 --props='{"adSafeZone":false}'`.
- **Knop:** de brief noemt er geen; voorstel Meer informatie bij een koude test.
- **Kalender:** januari, februari, maart en juni 2027 met de juiste weekdag van de 1e; de 28 is een voorbeeld van een betaaldag (prop `calendar.payDay`).
- **Beeldspraak "betaald":** de hand vinkt de dag af op een papieren kalender. Buddy heeft geen betaald-knop en ziet niet of je betaald hebt; dat staat ook nergens in beeld of tekst.
- **Kleuren buiten het merkpalet:** aarde (`#6b5a4e`) en de donkere bladnerf (`#1f9aa6`) zijn nodig voor de plant; aan te passen in `colors`.
- **Hoekpagina** `/rustig-op-tijd/` bestaat nog niet.
- **Geldfit-regel** in de caption: akkoord van Rick staat nog open. Het woord "gratis" in die regel slaat op Geldfit, niet op Buddy.
- **Stem** niet gegenereerd (ElevenLabs-credits waren op).
