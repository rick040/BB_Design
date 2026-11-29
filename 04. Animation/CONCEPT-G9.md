Campagnecode: G9 · Campagne: bb_rustig_2701 (koud)

# BetaalBuddy · Instagram Reel-ad, campagne "Rustig op tijd", G9

## "Zacht seintje" (de grote bel en het kleine belletje)

**In één zin:** een grote gele bel rinkelt met golflijnen eromheen ("Sommige herinneringen schreeuwen."), rinkelt harder en bevriest; dan valt het geluid uiteen in de staafjes van een geluidsgolf die krimpt tot een klein belletje in Buddy's hand, dat één keer zacht tikt, en op je telefoon staat het seintje van je eigen agenda: "Huur · over 7 dagen".

| | |
|---|---|
| Formaat | 9:16 Reels 1080×1920 (`BB-G9ZachtSeintje-Reel`) · 4:5 feed 1080×1350 (`BB-G9ZachtSeintje-Feed`) |
| Lengte | 12,2 s (2 shots met elk twee scènes, 1 overgang; 30 fps, 366 frames), alles aan te passen in Remotion Studio |
| Laag | Koud, knop Meer informatie, utm_content `g9_zacht` |
| Safe zone | `adSafeZone` aan (default): koppen, melding en knop tussen y=280 en y=1250 in 9:16 |
| Geluid | Werkt zonder geluid: het rinkelen zie je aan de golflijnen, de tik aan één klein golflijntje. Voice-over zegt alleen wat in beeld staat |
| Code | `src/zacht-seintje/` · Studio-map `Rustig-G9-ZachtSeintje` · seintje via het gedeelde `src/rustig/AgendaLockScreen.tsx` |

### Uniciteitstoets
Vergeleken met de 122 unieke CONCEPT-bestanden op alle branches van de repo (gezocht op bel, belletje, wekker, rinkel, alarm, geluidsgolf, golflijn, fluister, schreeuw, ruis, radio, geluid, ringen, puls). Een belletje als klein agenda-icoon komt vaak voor (K1, W1, G2, G7, 53, 57 en meer), maar nergens als hoofdbeeld. De dichtstbijzijnde concepten:

| | 59 (Geen ruis) | 60 (Ruis eruit, radio) | G2 (Draaiknop) | **G9** |
|---|---|---|---|---|
| Invalshoek | Rekening verdwijnt in de ruis | Je hoort die ene rekening niet | Jij kiest hoe vroeg | **De toon van een herinnering: schreeuwen tegenover fluisteren** |
| Visueel systeem | Radio-afstemmer, beeldruis | Retro radio, oscilloscoop | Draaiknop met schaal en agenda | **Grote rinkelbel met golflijnen, bevriezen, krimpende geluidsgolf, klein belletje en vergrendelscherm** |
| Rol van Buddy | Springt op de afstemknop | Krijgt een antenne | Hangt aan de knop en draait | **Houdt het kleine belletje vast en tikt er één keer zacht mee** |
| Einde | "Geen ruis. Gewoon op tijd." | "Ruis eruit. Datum erin." | Seintje twee weken vooraf | **Rust: Buddy met zijn belletje onder woordmerk en knop** |
| Overgangen | Static wipe, CRT squeeze | Needle sweep, signal rings | Kartel-iris, slide | **Golfkrimp (nieuw, `src/zacht-seintje/waveShrink.tsx`)** |

Verschilt van 59, 60 en G2 op 5 van 5 punten. De brief stelde een geluidsgolf die krimpt voor; die stond nog nergens in de lijst, dus overgenomen. Bewust anders dan de "signal rings" van 60 (ringen die uitdijen) en de "CRT squeeze" van 59 (heel beeld klapt in tot een lijn): bij golfkrimp breekt het luide beeld op in losse staafjes van een geluidsgolf (zoals een spraakmemo) die rustiger worden, krimpen en naar één punt trekken, het belletje in Buddy's hand. De tweede wissel (naar de CTA) gebeurt in hetzelfde shot, zonder overgang.

---

## Storyboard (gemeten tijden)

### 1 · Hook: "Sommige herinneringen schreeuwen." (0,00 tot 2,50 s) · licht
- Frame 0: kop staat volledig, de grote gele bel slaat al uit, met drie golflijnen links en rechts die naar buiten lopen.
- De bel rinkelt in twee korte reeksen (0,00 tot 0,80 s en 1,13 tot 2,20 s) met een korte pauze ertussen; uitslag 8 graden, geen tekst, geen bedrag op de bel.

### 2 · Harder, dan stil (2,50 tot 4,60 s) · licht, zelfde shot
- 2,50 s: de bel rinkelt harder (13 graden), vier golflijnen, dikker en verder.
- 2,63 tot 3,03 s: het beeld trilt licht (5 px, 12 frames, uitdempend). Geen flits.
- 4,00 s: alles bevriest; de golflijnen verbleken een beetje.

### 3 · "Buddy fluistert. Op tijd." (4,60 tot 9,20 s) · golfkrimp naar blauw
- 4,60 tot 5,40 s: golfkrimp. Het bevroren beeld valt uiteen in staafjes van een geluidsgolf, die krimpen en naar het belletje trekken. Kop 2 vanaf 4,87 s (volledig rond 5,3 s).
- 5,17 s: het kleine gele belletje verschijnt in Buddy's hand (aan een armpje).
- 5,40 s: vergrendelscherm (maandag 25 januari, 09:41) komt zacht omhoog.
- 6,07 s: één zachte tik van het belletje, één klein golflijntje; 6,13 s de melding van je agenda zakt in: "Agenda · nu", "Huur · over 7 dagen", "Betalen vóór ma 1 feb".
- 6,60 s: subregel "Een week vooraf, twee weken, of wanneer jij wilt."

### 4 · CTA (9,20 tot 12,20 s) · blauw, zelfde shot
- 9,20 tot 9,53 s: kop, subregel en telefoon stappen terug; Buddy hupt met zijn belletje naar het midden.
- 9,53 s: woordmerk; 9,93 s: knop "Zo werkt het"; 10,33 s: subregel "Een seintje van je eigen agenda"; 10,73 s: nog één zachte tik.

**Coverframe:** frame 100 (3,33 s): kop, bel in volle uitslag, vier golflijnen (`renders/BB_G9_ZachtSeintje_cover.png`).

**Afwijkingen van de brief**
- Lengte 12,2 s in plaats van 12 s: de golfkrimp duurt 0,8 s zodat je hem kunt volgen.
- Scène 1 en 2 zijn één shot, en scène 3 en 4 ook; alleen tussen 2 en 3 zit een overgang (golfkrimp).
- Scène 3 begint op 4,60 s en de CTA op 9,20 s (brief 5,0 en 9,5 s), omdat de golfkrimp over de scènegrens loopt.
- De bel rinkelt "fel" in korte reeksen en het beeld trilt maar 0,4 s met 5 px: zacht en kort voor deze doelgroep.
- De melding heeft een tweede regel "Betalen vóór ma 1 feb" (brief noemt alleen "Huur · over 7 dagen"), zodat je ziet waarvoor het seintje is; geen bedrag.
- Extra subregel in de CTA: "Een seintje van je eigen agenda" (productmoment uit de brief).
- Buddy houdt het belletje vast aan een klein wit armpje; de mascotte heeft zelf geen handen.

<!-- copycheck:off -->
## Copyregels
- Geen prijs in beeld (alleen G4); "€3,49 per maand" staat alleen in de beschrijving voor Ads Manager, uit de brief.
- Geen rood: de bel is geel (`colors.alert`), de golflijnen blauw. Geen tekst, bedragen of aanmaning op de bel.
- Seintje komt van "Agenda" met een generiek agenda-icoon (geen app). "over 7 dagen" en "Een week vooraf, twee weken, of wanneer jij wilt" zijn voorbeelden van een zelfgekozen moment (props `notify.line1`, `whisper.subline`).
- Geen woord "schuld", geen aanspreken op financiële situatie. "Schreeuwen" gaat over de toon van herinneringen, niet over de kijker.
- Niet beloven dat het seintje zachter klinkt: "fluistert" is beeldspraak voor de toon (rustig, op je eigen moment); het geluid van de melding hangt af van je telefoon.
<!-- copycheck:on -->

## Voice-over (ElevenLabs, Multilingual v2, Speed 0,95, rustige stem)

```
<break time="0.3s" /> Sommige herinneringen schreeuwen. <break time="2.6s" /> Buddy fluistert. Op tijd. <break time="0.3s" /> Een week vooraf, twee weken, of wanneer jij wilt. <break time="0.3s" /> Zo werkt het.
```

| Start (s) | Zin | Beeld (frame-exact) |
|---|---|---|
| 0,3 | Sommige herinneringen schreeuwen. | Kop en rinkelende bel (frame 0) |
| (stil) | | Bel rinkelt harder 2,50 s, bevriest 4,00 s |
| 4,9 | Buddy fluistert. Op tijd. | Golfkrimp 4,60 tot 5,40 s, kop 2 vanaf 4,87 s, belletje 5,17 s |
| 6,9 | Een week vooraf, twee weken, of wanneer jij wilt. | Melding 6,13 s, subregel 6,60 s |
| 9,9 | Zo werkt het. | Knop 9,93 s |

Doellengte mp3: ~10,9 s (19 woorden). De stilte na de eerste zin is bewust: de bel rinkelt en bevriest. Klopt het niet: breaks korter of langer maken, of per zin genereren en op de cue-tijden zetten. Zet de mp3 in `public/` en de bestandsnaam in de prop `music` (`musicVolume` 1). Stem niet gegenereerd.

## Ads Manager (bb_rustig_2701, koud)

| Veld | Tekst (uit de brief) |
|---|---|
| Primaire tekst | Een herinnering hoeft niet te schreeuwen. Stuur je rekening door naar Buddy en je krijgt een rustig seintje van je eigen agenda, op het moment dat jij kiest: een week vooraf, twee weken of later. Betalen doe je zelf, op tijd. |
| Kop | Een zacht seintje. Op tijd. |
| Beschrijving | Buddy, €3,49 per maand |
| Knop | Meer informatie |
| URL | https://betaalbuddy.nl/rustig-op-tijd/?utm_source=meta&utm_medium=paid_social&utm_campaign=bb_rustig_2701&utm_content=g9_zacht (tot de hoekpagina live is: `/start-met-betaalbuddy/` met dezelfde parameters) |

**Voorstel (alleen als Rick wil):** "of later" in de primaire tekst is vaag (later dan twee weken?) en wijkt af van het beeld. Voorstel: "een week vooraf, twee weken, of wanneer jij wilt."

## Caption (organisch)

```
Een herinnering hoeft niet te schreeuwen. 🔔

Stuur je rekening door naar je eigen Buddy-adres. De betaaldatum staat dan in je agenda, en je krijgt een rustig seintje op je telefoon, op het moment dat jij kiest.

Betalen doe je zelf. Geen app. Geen bankkoppeling.

👉 Kijk hoe het werkt via de link in bio

#betaalbuddy #rekeningen #geldzaken #rustigoptijd #budgetteren

Betaalbuddy is geen schuldhulp en betaalt niets voor je. Zorgen over geld? Bel gratis en anoniem met Geldfit: 0800-8115.
```

## Open controles
- **Seintje-momenten:** de changelog bevestigt "Jij kiest wanneer", niet welke keuzes er precies zijn. "over 7 dagen" en "een week vooraf, twee weken" staan als voorbeeld in beeld.
- **"Fluistert" / "rustig seintje":** beeldspraak; Buddy kan het geluid van de agendamelding niet zachter maken. Akkoord van Rick dat dit zo gelezen wordt.
- **Datums:** maandag 25 januari, huur vóór ma 1 feb (2027) zijn verzonnen voorbeelden (props `notify.*`).
- **"of later"** in de primaire tekst (zie voorstel hierboven).
- **Hoekpagina** `/rustig-op-tijd/` bestaat nog niet.
- **Geldfit-regel** in de caption: akkoord van Rick staat nog open (changelog 29 nov). Het woord "gratis" in die regel slaat op Geldfit, niet op Buddy.
- **Stem** niet gegenereerd (ElevenLabs-credits waren op, zie changelog).
