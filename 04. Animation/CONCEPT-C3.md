Campagnecode: C3 · Campagne: organisaties (mail en one-pager)

# BetaalBuddy · demovideo voor organisaties, campagne "Rustig op tijd", C3

## "Demo voor organisaties" (vijf hoofdstukken, Buddy als gids)

**In één zin:** een rustige uitlegvideo van een minuut voor gemeenten, budgetcoaches en nazorgorganisaties: vijf hoofdstukken (het gat na het traject, zo werkt het, privacy, samen instellen, pilot), elk geopend met een hoofdstukkaart waarop Buddy de gids is, met beelden uit C2, G10, G2 en C1, en ondertitels die altijd aan staan.

| | |
|---|---|
| Formaat | **16:9 1920×1080 (`BB-C3Demo-Wide`, hoofdformaat)** · 9:16 1080×1920 (`BB-C3Demo-Reel`) |
| Lengte | 59,7 s (1790 frames, 30 fps). Alles aan te passen in Remotion Studio (teksten, ondertitels, timings, kleuren) |
| Laag | Organisch: in mails aan organisaties en bij de one-pager. Geen advertentie, geen Ads Manager-teksten |
| Safe zone | `adSafeZone` aan (default): in 9:16 staan kaarten, ondertitels en knop tussen y=270 en y=1250. Onder 1250 staat alleen een licht woordmerk als decor |
| Geluid | Werkt zonder geluid: ondertitels altijd in beeld, getimed op het voice-overscript. Prop `music` staat klaar voor de mp3 |
| Cover | `renders/BB_C3_Demo_cover.png`: Wide frame 0, openingskaart "Betaalbuddy voor organisaties · 1 · Het gat na het traject" met Buddy, nog zonder ondertitel |
| Renders | `renders/BB_C3_Demo_16x9.mp4`, `renders/BB_C3_Demo_reel.mp4` (h264, yuv420p, bt709, 1790 frames, 59,7 s; gecontroleerd met ffprobe) |
| Code | `src/demo-organisaties/` · Studio-map `Rustig-C3-Demo` · overgang "tabbladtrek" in `ChapterPanel.tsx` |

### Uniciteitstoets
Gezocht in alle CONCEPT-bestanden op deze branch en de 82 remote branches (`git grep` op tabblad, registertab, zijpaneel, hoofdstukkaart, demovideo): geen eerder concept met hoofdstukken, een zijpaneel of een tabblad-overgang. C3 is de enige lange uitlegvideo (de rest is 12 tot 16 s) en hergebruikt bewust beelden, dus de vergelijking gaat over het geheel.

| | W1 (Zo werkt het) | G10 (Vliegtuigje) | C2 (De brug) | **C3** |
|---|---|---|---|---|
| Invalshoek | Uitleg voor de consument | Uitleg voor de consument, rustig | Beleid: het gat na het traject | **De professional die wil weten hoe het werkt, hoe het met privacy zit, hoe je het instelt en hoe je begint** |
| Visueel systeem | Telefoon-UI | Rekening vouwt tot vliegtuigje | Brug met camerabeweging | **Presentatievorm: blauw zijpaneel met vijf registertabs, beeldkader met hergebruikte scènes, ondertitelbalk** |
| Rol van Buddy | Kijkt mee | Vangt en vouwt open | Ligt als plank in het gat | **Gids: staat op elke hoofdstukkaart en kijkt vanuit het zijpaneel naar het beeld** |
| Einde | Start met Buddy + prijs | Vliegtuigje wordt de knop | Doorlopend brugdek | **Eindkaart met woordmerk, doelgroepregel, knop "Vraag een pilot aan" en contactregel** |
| Overgang | Sheet omhoog, slide | Vliegtuig-wipe, fade | Kleur-uitloop, planken leggen | **Tabbladtrek (nieuw)** |

Verschilt van alle drie op minstens 4 van 5 punten. **Overgang tabbladtrek:** het blauwe paneel (zijbalk in 16:9, band bovenin in 9:16) heeft op zijn rand vijf registertabs, één per hoofdstuk. Bij een nieuw hoofdstuk licht het volgende tabje op, steekt een stukje uit en schuift het paneel met zijn tabs over het hele beeld; dat volle paneel is de hoofdstukkaart. Onder het paneel wisselt het beeld, daarna schuift het paneel terug tot zijbalk, waarin de hoofdstuktitel blijft staan. Het beeld zelf beweegt niet (geen push of slide), er wordt niets gevouwen of omgeklapt (geen map-openklap, ringband-flip of hangkaartje-flip), en het is geen sheet die omhoog komt. Staat niet in §2 en niet in de lijst van de campagne. Binnen een hoofdstuk lopen de scènes met een korte crossfade (0,33 s) in elkaar over.

---

## Storyboard (gemeten tijden, uit `timeline.ts`)

Opbouw van elk hoofdstuk: hoofdstukkaart (paneel 0,5 s uit, 2,1 s vol, 0,5 s terug; de titel is ongeveer 2,6 s volledig leesbaar), daarna het beeld in het kader met de titel en kernpunten in de zijbalk.

### 1 · "Het gat na het traject" (0,00 tot 11,00 s)
- Frame 0: hoofdstukkaart al in beeld: "Betaalbuddy voor organisaties", tab-nummer 1, "Hoofdstuk 1 van 5", "Het gat na het traject", regel "Daarna doet iemand het weer zelf", Buddy rechts. Kaart vol tot 3,60 s.
- 3,60 tot 11,00 s: **brugscène uit C2** (`BridgeScene`, 222 frames, zonder koppen) in het kader: brug van "Traject" naar "Weer zelf" met een gat; figuurtje bij het gat (5,87 s), Buddy landt als plank (7,27 s), blauw loopt uit, figuurtje steekt over (7,6 tot 9,4 s), agenda met drie rekeningen en seintjes (8,43 s).
- Zijbalk: "Traject klaar, rekeningen weer zelf" (4,2 s), "Seintjes in de eigen agenda" (8,5 s).

### 2 · "Zo werkt het" (10,50 tot 28,40 s)
- 10,50 s tabbladtrek; kaart "2 · Zo werkt het", regel "Doorsturen, agenda, seintje" (vol 11,00 tot 13,10 s).
- 13,10 tot 17,70 s: **G10 `PhoneScene`**: mail "Zorgverzekeraar · Factuur · €132,50 · vr 18 dec", tik op Doorsturen (14,20 s), adres `jouwcode@in.betaalbuddy.nl` typt (14,6 tot 15,4 s), rekening vouwt tot vliegtuigje en vliegt weg (16,33 s).
- 17,37 tot 21,57 s: **G10 `CatchScene`**: Buddy vangt het vliegtuigje (18,4 s), vouwt open, bedrag en datum lichten op, blad landt in de agenda op vr 18 (20,0 tot 20,6 s).
- 21,23 tot 25,13 s: **G2 `TurnScene`**: Buddy draait de knop van "2 dagen" naar "2 weken" (22,43 s) en terug naar "1 week" (23,63 s); het belletje in de agenda schuift mee.
- 24,80 tot 28,40 s: **G10 `NotifyScene`**: vergrendelscherm met de grote melding van de agenda "Zorgverzekeraar · over 7 dagen", "Betaal €132,50 · vr 18 dec" (25,2 s).
- Zijbalk: "Rekening doorsturen" (13,4 s), "Datum in de eigen agenda" (18,1 s), "Seintje op een zelfgekozen moment" (21,6 s).

### 3 · "Privacy" (27,90 tot 38,30 s)
- 27,90 s tabbladtrek; kaart "3 · Privacy", regel "Wat Buddy wel en niet ziet" (vol 28,40 tot 30,50 s).
- 30,50 tot 38,30 s: **eigen scène** (`scenes/PrivacyScene.tsx`), drie rijen met een klein bewegend icoon en een vinkje:
  - 30,83 s "Geen bankkoppeling · Buddy kan niet bij de bankrekening." (bank met stekker die los blijft)
  - 33,33 s "Geen toegang tot de mailbox · Buddy ziet alleen wat de inwoner doorstuurt." (bakje met een geel slotje)
  - 35,83 s "Mail na het uitlezen weg · Bedrag en datum gaan naar de agenda. De mail wordt weggegooid." (mail glijdt in een prullenbak)
- Zijbalk: "Bank en mailbox blijven dicht" (30,8 s).

### 4 · "Samen instellen" (37,80 tot 49,47 s)
- 37,80 s tabbladtrek; kaart "4 · Samen instellen", regel "In één gesprek, aan tafel" (vol 38,30 tot 40,40 s).
- 40,40 tot 45,20 s: **C1 `SetupScene`**: tafel, twee glazen koffie, telefoon met de instelpagina; "Aanmelden" (41,2 s), "Doorstuuradres opslaan" (42,3 s), "Agenda op de telefoon" (43,4 s), bij elke stap zakt de koffie.
- 44,87 tot 49,47 s: **C1 `ProefScene`**: kopjes leeg, proefrekening doorgestuurd (45,8 s), agenda-blok (46,6 s), grote melding "Proefrekening · over 7 dagen" (46,9 s), Buddy kijkt mee.
- Zijbalk: "Eén gesprek aan tafel" (40,7 s), "Testen met een proefrekening" (45,2 s), "Daarna doet de inwoner het zelf" (47,9 s).

### 5 · "Pilot" (48,97 tot 56,37 s) en eindkaart (55,87 tot 59,67 s)
- 48,97 s tabbladtrek; kaart "5 · Pilot", regel "Klein beginnen, samen kijken" (vol 49,47 tot 51,57 s).
- 51,57 tot 56,37 s: **eigen scène** (`scenes/PilotScene.tsx`): "Start met 10 inwoners, 2 maanden. Daarna samen evalueren." (51,8 s) en drie tegels: "10 inwoners" (tien figuurtjes kleuren in, 52,2 s), "2 maanden" (acht weken lopen vol, 53,1 s), "samen evalueren" (twee tekstballonnen en een vinkje, 53,9 s).
- 55,87 s laatste tabbladtrek naar de eindkaart (vol vanaf 56,37 s): woordmerk, "Voor gemeenten, budgetcoaches en nazorgorganisaties", knop "Vraag een pilot aan", contactregel "Naam · mail · telefoon" (placeholder, prop `end.contact`), Buddy hupt.

**Hergebruikte scènes en hoe**
- Alle scènes zijn geïmporteerd, niet gekopieerd; de bronmappen zijn niet aangepast. Koppen zijn uitgezet (lege `headline`, bij de brug `showHeadlines={false}`), want C3 heeft eigen kaarten en ondertitels.
- Truc: een `<Sequence width height>` geeft een scène een eigen "virtueel scherm" (`VirtualCanvas.tsx`). De 9:16-scènes uit G10, G2 en C1 tekenen op een hoog scherm van 1530×2300 (stage-schaal 1, zonder safe zone); C3 knipt het 1080×900-stagevak eruit en zet dat in het kader. De brug uit C2 tekent in zijn eigen 16:9-opmaak op 1920×1260. Zo spelen dezelfde scènes onveranderd in het 16:9-kader en in het 9:16-kader. Het C1-probleem met "vierkant" speelt hier niet, omdat het virtuele scherm hoog is.
- De brugscène loopt in 7,4 s (C2: 11,4 s); alle beats schalen mee.
- G2-draaiknop: stops aangepast naar "2 weken" en terug naar "1 week", zodat het seintje daarna klopt met "over 7 dagen".

**Afwijkingen van de brief**
- Lengte 59,7 s en de hoofdstukken lopen iets anders dan 8/17/10/10/10 s: 1 tot 11,0 s, 2 tot 28,4 s, 3 tot 38,3 s, 4 tot 49,5 s, 5 tot 56,4 s plus eindkaart. Elke kaart kost ongeveer 3 s en moet minstens 2 s leesbaar zijn; de voice-over heeft per beeld genoeg tijd nodig.
- Hoofdstuk 3 (privacy) en hoofdstuk 5 (pilot) zijn eigen eenvoudige scènes in `src/demo-organisaties/scenes/`; de brief noemde daarvoor geen bestaande beelden.
- Binnen een hoofdstuk lopen scènes met een crossfade in elkaar over; alleen tussen hoofdstukken zit de nieuwe overgang.
- Na hoofdstuk 5 volgt een aparte eindkaart (woordmerk, knop, contactregel), zodat de pilot-tegels en de contactgegevens niet om ruimte vechten.
- De kernpunten in de zijbalk staan alleen in 16:9; in 9:16 is de band te smal en dragen de ondertitels het verhaal.
- In 9:16 is het beeldkader kleiner (1000×636) dan in de bronvideo's, omdat kaart, kader en ondertitels allemaal boven y=1250 moeten.

<!-- copycheck:off -->
## Copyregels
- Geen prijs, geen jaarcontract, geen "30 dagen geld terug", geen "gratis" in beeld (prijs en jaarcontract voor organisaties zijn niet bevestigd).
- Geen kwartaaloverzicht, geen activatiecodes, geen papieren post. Invoer is alleen een doorgestuurde mail.
- Geen rood: accenten in geel (markeerstrepen, slotje, belletje). Geen namen of logo's van gemeenten of organisaties; afzenders generiek (Zorgverzekeraar, Huur, Energie, Proefrekening).
- Geen cijfers over terugval. "10 inwoners" en "2 maanden" zijn het pilotvoorstel, geen resultaat.
- Seintje komt van de eigen agenda ("Agenda" met generiek icoon), op een zelfgekozen moment; "over 7 dagen" en de knopstanden zijn voorbeelden.
- Niet beloven dat Buddy betaalt of iets voorkomt: "Betalen doet hij zelf." "Traject" en "nazorg" mogen hier (C-video voor professionals). Het woord "schuld" staat niet in beeld en de kijker wordt niet aangesproken op zijn financiële situatie.
- Geen gedachtestreepjes.
<!-- copycheck:on -->

## Voice-over (ElevenLabs, Multilingual v2, Speed 0,95, rustige stem)

Stem niet gegenereerd (ElevenLabs-credits zijn op). Het script is precies de tekst van de ondertitels.

```
<break time="0.2s" /> Betaalbuddy voor organisaties. <break time="0.2s" /> Eén: het gat na het traject. <break time="0.3s" /> Na het traject doet iemand het weer zelf. <break time="0.2s" /> Daar zit een gat. <break time="0.3s" /> Buddy helpt over dat gat heen, met seintjes in de eigen agenda. <break time="0.4s" /> Twee: zo werkt het. <break time="0.5s" /> De inwoner stuurt een rekening per mail door naar zijn eigen Buddy-adres. Buddy leest bedrag en datum, en zet ze in de agenda. <break time="0.3s" /> Wanneer het seintje komt, kiest de inwoner zelf. <break time="0.4s" /> Het seintje komt uit de agenda. Betalen doet hij zelf. <break time="0.3s" /> Drie: privacy. <break time="0.6s" /> Buddy koppelt niet met de bank. <break time="0.5s" /> Hij ziet alleen wat de inwoner doorstuurt. <break time="0.2s" /> Na het uitlezen gooit Buddy de mail weg. <break time="0.3s" /> Vier: samen instellen. <break time="0.5s" /> Aanmelden, doorstuuradres opslaan, agenda op de telefoon. Met een proefrekening zie je meteen of het werkt. Daarna doet de inwoner het zelf. <break time="0.3s" /> Vijf: een pilot. <break time="0.4s" /> Start met tien inwoners, twee maanden. Daarna evalueren we samen. <break time="0.5s" /> Vraag een pilot aan.
```

| Start (s) | Zin | Beeld (frame-exact) |
|---|---|---|
| 0,2 | Betaalbuddy voor organisaties. | Kaart 1 met "Betaalbuddy voor organisaties" (frame 0) |
| 2,5 | Eén: het gat na het traject. | Kaart 1, titel (vol tot 3,60 s) |
| 4,3 | Na het traject doet iemand het weer zelf. | Brug "Traject" naar "Weer zelf", figuurtje loopt (vanaf 3,60 s) |
| 6,1 | Daar zit een gat. | Figuurtje aarzelt bij het gat (5,87 s) |
| 7,3 | Buddy helpt over dat gat heen, | Buddy landt als plank (7,27 s), figuurtje steekt over |
| 9,0 | met seintjes in de eigen agenda. | Agenda met seintjes (8,43 s) |
| 11,2 | Twee: zo werkt het. | Kaart 2 vol (11,00 s) |
| 13,3 | De inwoner stuurt een rekening per mail door naar zijn eigen Buddy-adres. | Mail, tik op Doorsturen (14,20 s), adres typt |
| 17,8 | Buddy leest bedrag en datum, en zet ze in de agenda. | Buddy vangt (18,40 s), blad naar de agenda (20,0 s) |
| 21,6 | Wanneer het seintje komt, kiest de inwoner zelf. | Draaiknop (22,43 s en 23,63 s) |
| 25,0 | Het seintje komt uit de agenda. Betalen doet hij zelf. | Melding van de agenda (25,20 s) |
| 28,7 | Drie: privacy. | Kaart 3 vol (28,40 s) |
| 30,9 | Buddy koppelt niet met de bank. | Rij 1 (30,83 s) |
| 33,3 | Hij ziet alleen wat de inwoner doorstuurt. | Rij 2 (33,33 s) |
| 35,9 | Na het uitlezen gooit Buddy de mail weg. | Rij 3, mail in de prullenbak (35,83 s) |
| 38,5 | Vier: samen instellen. | Kaart 4 vol (38,30 s) |
| 40,8 | Aanmelden, doorstuuradres opslaan, agenda op de telefoon. | Stappen (41,2 s, 42,3 s, 43,4 s) |
| 45,0 | Met een proefrekening zie je meteen of het werkt. | Proefrekening doorgestuurd (45,8 s), melding (46,9 s) |
| 47,9 | Daarna doet de inwoner het zelf. | Melding en Buddy, kopjes leeg |
| 49,8 | Vijf: een pilot. | Kaart 5 vol (49,47 s) |
| 51,8 | Start met tien inwoners, twee maanden. Daarna evalueren we samen. | Zin en tegels (51,8 tot 53,9 s) |
| 56,6 | Vraag een pilot aan. | Eindkaart met knop (56,37 s) |

**Doellengte mp3:** ~59 s (143 woorden, rustig tempo met ruime pauzes; de hoofdstukkaarten geven lucht). Elke zin begint op of net na zijn beeld. Klopt de lengte niet: breaks korter of langer maken, of per hoofdstuk genereren en op de cue-tijden zetten (de hoofdstukkaarten zijn natuurlijke knippunten). Zet de mp3 in `public/` en de bestandsnaam in de prop `music` (`musicVolume` 1). Wijzigt de tekst, pas dan ook de prop `subtitles` aan, want de ondertitels zijn het script.

## Ondertitel-cues (prop `subtitles`, seconden)

Altijd aan. Witte balk, max twee regels; in 16:9 onder het beeldkader (rechts, onder het beeld), in 9:16 onder het kader met de onderkant op y=1246. Tijdens een hoofdstukkaart staat de balk rechtsonder op het blauwe paneel, waar de kaart niets zet.

| Start | Einde | Tekst |
|---|---|---|
| 0,2 | 2,4 | Betaalbuddy voor organisaties. |
| 2,5 | 4,2 | Eén: het gat na het traject. |
| 4,3 | 6,0 | Na het traject doet iemand / het weer zelf. |
| 6,1 | 7,1 | Daar zit een gat. |
| 7,3 | 9,0 | Buddy helpt over dat gat heen, |
| 9,0 | 10,9 | met seintjes in de eigen agenda. |
| 11,2 | 12,9 | Twee: zo werkt het. |
| 13,3 | 17,6 | De inwoner stuurt een rekening per mail door / naar zijn eigen Buddy-adres. |
| 17,8 | 21,3 | Buddy leest bedrag en datum, / en zet ze in de agenda. |
| 21,6 | 24,6 | Wanneer het seintje komt, / kiest de inwoner zelf. |
| 25,0 | 28,5 | Het seintje komt uit de agenda. / Betalen doet hij zelf. |
| 28,7 | 30,4 | Drie: privacy. |
| 30,9 | 33,0 | Buddy koppelt niet met de bank. |
| 33,3 | 35,7 | Hij ziet alleen wat de inwoner doorstuurt. |
| 35,9 | 38,2 | Na het uitlezen gooit Buddy de mail weg. |
| 38,5 | 40,3 | Vier: samen instellen. |
| 40,8 | 44,8 | Aanmelden, doorstuuradres opslaan, / agenda op de telefoon. |
| 45,0 | 47,8 | Met een proefrekening zie je / meteen of het werkt. |
| 47,9 | 49,6 | Daarna doet de inwoner het zelf. |
| 49,8 | 51,5 | Vijf: een pilot. |
| 51,8 | 56,3 | Start met tien inwoners, twee maanden. / Daarna evalueren we samen. |
| 56,6 | 59,4 | Vraag een pilot aan. |

## Begeleidende mailtekst

```
In deze video van een minuut ziet u hoe Betaalbuddy werkt: een inwoner stuurt een rekening door, de betaaldatum komt in de eigen agenda en het seintje komt op een moment dat hij zelf kiest. Er is geen bankkoppeling, Buddy kijkt niet in de mailbox en de mail wordt na het uitlezen weggegooid. Instellen doet u samen met de inwoner in één gesprek. Wij stellen een kleine pilot voor met 10 inwoners en 2 maanden, en evalueren daarna samen; ik licht het graag toe.
```

## Open controles
- **Contactregel:** staat als placeholder "Naam · mail · telefoon" in beeld (prop `end.contact`). Rick vult naam, mailadres en telefoonnummer in en rendert opnieuw.
- **Prijs en jaarcontract voor organisaties:** niet bevestigd, dus niet in beeld en niet in de mailtekst.
- **Seintje-momenten:** de knopstanden ("2 dagen", "1 week", "2 weken", "zelf kiezen", uit G2) en "over 7 dagen" zijn voorbeelden; welke keuzes er precies zijn is nog niet bevestigd.
- **Pagina** `betaalbuddy.nl/organisaties/` bestaat nog niet; de video noemt geen URL. Voorstel voor een link in de mail: `?utm_source=mail&utm_medium=email&utm_campaign=bb_rustig_2701&utm_content=c3_demo`.
- **Pilotvoorstel** "10 inwoners, 2 maanden, daarna samen evalueren": letterlijk uit de brief; controleren of dit het aanbod blijft.
- **"Mail wordt weggegooid":** klopt met de productuitleg; bedrag en datum blijven tot 14 dagen na de vervaldatum bewaard (staat niet in beeld).
- **"Hij" voor de inwoner** in de voice-over ("Betalen doet hij zelf"): kort en B1, maar mannelijk; eventueel "Betalen doet de inwoner zelf" (dan ook de ondertitel aanpassen).
- **Copycheck** (check_copy.py op `schema.ts` en dit bestand): 3 treffers, alle drie ontkenningen in de copyregels ("geen gratis", "geen 30 dagen geld terug", "niet beloven dat Buddy betaalt"). In beeld, in het script en in de mailtekst geen treffers.
- **Stem** niet gegenereerd (ElevenLabs-credits zijn op).
