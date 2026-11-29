# PM-151 · Campagne "Rustig op tijd": regels, werkafspraken en briefs

Bron: prompt PM-151 van Rick (29 nov 2026). Batch A (G10, G2, G7, G5) is gebouwd; zie `CONCEPT-G10.md`, `CONCEPT-G2.md`, `CONCEPT-G7.md`, `CONCEPT-G5.md` en de code in `src/vliegtuigje`, `src/draaiknop`, `src/verjaardagskalender`, `src/portemonnee`. Dit bestand bevat alles wat nodig is om de overige video's te bouwen.

## 1. Product (stand changelog 29 nov 2026)

Betaalbuddy herinnert je aan rekeningen. Je stuurt een rekening per mail door naar je eigen Buddy-adres (op in.betaalbuddy.nl). Buddy leest bedrag en vervaldatum, zet de betaaldatum in je agenda (agenda-abonnement) en gooit de mail daarna weg. Je krijgt een seintje van je agenda op je telefoon op het moment dat jij kiest. Geen app, geen bankkoppeling, geen toegang tot je mailbox, geen automatische incasso (maandfactuur), opzeggen met één mail. Buddy-pakket €3,49 per maand, 30 dagen geld terug (bevestigd). Activatiecodes voor organisaties zijn gebouwd maar nog niet live: niet tonen.

Campagne "Rustig op tijd. Jij betaalt, Buddy onthoudt wanneer." voor mensen die hun rekeningen (weer) zelf doen, onder wie mensen na een schuldhulptraject, en (C1 tot C3) voor budgetcoaches, maatjes en organisaties. Waardig, rustig, eerlijk.

## 2. Harde regels (PM-151)

- Geen rood. Urgentie hooguit in geel (#FFCE31, `colors.alert`) of blueSoft. Donker #111827 alleen voor een wolkje of nacht. Geen verloop (gradients), geen foto's.
- Prijs alleen in G4 in beeld ("€3,49 per maand", "zo'n €0,81 per week"). "30 dagen geld terug" alleen in Ads Manager-teksten.
- Seintjes komen van de agenda op je telefoon, op een zelfgekozen moment (afzender "Agenda" met generiek agenda-icoon, nooit een BetaalBuddy-app). Geen mail-seintjes beloven. De exacte keuzes (week, twee weken, zelf kiezen) zijn nog niet bevestigd: als voorbeeld mag, noteer het als open controle.
- Nergens: rood, merknamen of logo's (ook geen gemeente of organisatie), "gratis", "proefperiode", WhatsApp, Telegram, een nagemaakte aanmaning of brief, papieren post als invoer, "Buddy betaalt", een belofte dat Buddy schulden, aanmaningen of kosten voorkomt, het woord "schuld" in G-video's.
- Geen tekst die de kijker aanspreekt op zijn financiële situatie ("Heb je schulden?", "Moeite met betalen?"); Meta keurt dat af.
- Taal: Nederlands, plat en gesproken, B1, geen gedachtestreepjes (em dashes).
- Safe zone betaalde Reels: kop, bedragen en CTA tussen y=270 en y=1250 in 9:16 (prop `adSafeZone`, default true, via `AdSafeZoneProvider`).
- Tempo: elke kop minstens 2,0 s volledig leesbaar; schudden en trillen kort en zacht; geen flitsen.
- Frame 0 nooit leeg; alles zonder geluid te volgen; eindscène met woordmerk en CTA-pill.
- Overgangen: elke video andere overgangen dan de vorige. Al gebruikt in deze campagne: vliegtuig-wipe (G10), kartel-iris (G2), ringband-flip (G7), muntrol (G5), fade, slide. Al gebruikt in eerdere concepten (vermijden): iris, clock-wipe, focus pull, swing, spin-return, jaloezie, rol-cut, deuren, sheet omhoog, page-curl, bladzijde omslaan, deur zwaait, confetti-wipe, rits, vouw, breuk, loep, cellen, deksel, kam.
- Uniciteit: vergelijk met de CONCEPT-bestanden (ook op de andere branches: `git branch -r`, `git show <branch>:"04. Animation/CONCEPT-xx.md"`). Verschilt een brief op minder dan 3 van 5 punten (invalshoek, visueel systeem, rol van Buddy, einde, overgang), pas dan metafoor of overgang aan en leg uit waarom in één regel.
- Elke caption eindigt met: "Betaalbuddy is geen schuldhulp en betaalt niets voor je. Zorgen over geld? Bel gratis en anoniem met Geldfit: 0800-8115."
- URL-basis: `https://betaalbuddy.nl/rustig-op-tijd/` (nog te maken; tot dan `/start-met-betaalbuddy/`) met `?utm_source=meta&utm_medium=paid_social&utm_campaign=bb_rustig_2701&utm_content=<code>`.

## 3. Werkafspraken uit batch A (lees dit, het scheelt rondes)

**Structuur per video** (`<slug>` en Naam staan per brief):
- `src/<slug>/schema.ts` (zod, alle teksten, bedragen, datums, kleuren, timings als props; `adSafeZone`, `music`, `musicVolume`, `showSafeZones`; helpers `<naam>Frames` en `<naam>Total`), `src/<slug>/<Naam>Ad.tsx`, `src/<slug>/scenes/*.tsx`.
- `src/<slug>/Compositions.tsx`: vervang de placeholder door een `<Folder name="Rustig-<Code>-<Naam>">` met `BB-<Code><Naam>-Reel` (1080×1920) en `BB-<Code><Naam>-Feed` (1080×1350), fps 30, `calculateMetadata` uit de timing. Kijk naar `src/rustig/RustigRoot.tsx` voor het patroon. Extra formaten waar de brief erom vraagt (C1 ook `-Square` 1080×1080; C2 ook `-Wide` 1920×1080; C3 `-Wide` als hoofdformaat plus `-Reel`).
- Raak NIETS aan buiten `src/<slug>/`, `CONCEPT-<Code>.md` en `renders/BB_<Code>_*`. Niet `Root.tsx`, `RustigRoot.tsx`, `package.json`, `README.md` of gedeelde componenten (die werkt de hoofdsessie bij). Wil je een gedeeld onderdeel hergebruiken, importeer het.

**Gedeeld en herbruikbaar:**
- `src/rustig/AgendaLockScreen.tsx`: `AgendaLockScreen` (telefoon-vergrendelscherm, `showNotice={false}` voor alleen het scherm) en `AgendaNotice` (grote, leesbare agenda-melding, 920 breed). Zo doen G10 en G2 het seintje: vergrendelscherm op schaal 0.78 met de grote melding erover.
- `src/components/`: Buddy (`BUDDY_RATIO`), CtaPill, Wordmark, Phone, Headline/Subline, Stage/SceneBg, Checkmark, enz. `src/zo-werkt-het/components/CalendarIcon.tsx` (generiek agenda-icoon). `src/draaiknop/DialStage.tsx` exporteert `BellGlyph` (belletje als SVG). `src/verjaardagskalender/CalendarPage.tsx` exporteert `Cake`.
- Overgangen als eigen `TransitionPresentation` met CSS (zie `src/vliegtuigje/planeWipe.tsx`, `src/draaiknop/knurlIris.tsx`, `src/verjaardagskalender/ringFlip.tsx`, `src/portemonnee/coinRoll.tsx`). In een presentatie mag je `useLayout()` gebruiken om stage-coördinaten om te rekenen.

**Layout en leesbaarheid (de grootste valkuil):**
- Met `adSafeZone` aan loopt het Stage-vak (1080×900, schaal 0.86) in 9:16 van y≈477 tot y=1250. Alles wat onder 1250 valt, ligt onder de Meta-overlay. Ontwerp dus GROOT binnen het Stage-vak: telefoon 500×1000, kaarten 600+ breed, tekst in stage-coördinaten minstens 28 px (bedragen 34+), Buddy 150 tot 200.
- Koppen staan bovenin (96 px, 2 regels). Een kop van 3 regels kan met `sizeFactor={0.78}`; schuif het Stage-vak dan met `offsetY` omlaag.
- Kop op frame 0: `delay={-24}` met `stagger={3}` (bij 6+ woorden), anders staat frame 0 halfvol.
- Twee koppen in één shot: de eerste uitfaden rond de wissel, de tweede met `delay={F + 1}` (zie `src/vliegtuigje/scenes/PhoneScene.tsx`).
- Hoofdbeats ≥ 8 frames na scènestart en ≥ 15 frames voor het einde (overgangen overlappen).
- Twee bewegende objecten van hetzelfde soort tegelijk in een overgang ogen rommelig: laat het tweede pas na de overgang starten.
- Iets wat omhoog klapt of vliegt mag niet over de kop heen eindigen.
- Controleer de Feed (4:5) apart; daar is minder hoogte.

**Controleren en renderen:**
- `npx tsc --noEmit` tot groen.
- Stills en contact sheet (SK = skill-map `instagram-reel-ad`, P = jouw `04. Animation`):
  `NODE_PATH="$P/node_modules" node "$SK/scripts/render_stills.cjs" "$P" BB-<Code><Naam>-Reel <outdir> 0,30,60,...` en `python3 "$SK/scripts/contact_sheet.py" <outdir> BB-<Code><Naam>-Reel <sheet.png> 7 300`. Bekijk ook uitsneden op ware grootte (PIL crop) om leesbaarheid te checken.
- MP4: `npx remotion render BB-<Code><Naam>-Reel out/BB-<Code><Naam>-Reel.mp4 --log=error` (en Feed en extra formaten), cover met `npx remotion still ... --frame=<hookframe>`. `ffprobe` moet h264, yuv420p, bt709 en de juiste lengte geven.
- Kopieer naar `renders/BB_<Code>_<Naam>_reel.mp4`, `_feed.mp4`, `_cover.png` (C-codes ook `_1x1.mp4` of `_16x9.mp4`).
- Copycheck: `python3 "$SK/scripts/check_copy.py" src/<slug>/schema.ts CONCEPT-<Code>.md`; beoordeel elke treffer. Prijs en "geld terug" in Ads Manager-teksten en "gratis" in de Geldfit-regel zijn verwacht.
- Tijden voor de voice-over: `python3 "$SK/scripts/timeline.py" --scenes <s1,s2,..> --transition <t> --events "scène:frame,..."`.

**CONCEPT-<Code>.md** (kopieer de opbouw van `CONCEPT-G10.md`): bovenaan `Campagnecode: <code> · Campagne: bb_rustig_2701`; tabel met formaat, lengte, laag, safe zone, code; uniciteitstoets; storyboard met gemeten tijden; afwijkingen van de brief (elk in één zin); copyregels in `<!-- copycheck:off -->`; voice-over (Multilingual v2, Speed 0,95, rustige stem; alleen zeggen wat ook in beeld staat; paste-blok, cue-tabel, doellengte); Ads Manager-teksten letterlijk uit de brief (voorstel ernaast alleen als iets niet klopt); organische caption met de Geldfit-regel; open controles. Stem niet genereren (ElevenLabs-credits zijn op).

---

## 4. Briefs

Vast voor alle G-kaarten: Reel 9:16 (1080×1920) plus Feed 4:5 (1080×1350), frame 0 nooit leeg, alles zonder geluid te volgen, eindscène met woordmerk en CTA-pill.

### G1 · Jij rijdt, Buddy kijkt vooruit
- **Slug** `navi-seintje` · Naam `Navi` · koud · 12 s · knop Meer informatie · utm_content `g1_navi`
- **Inzicht:** "Ik wil het zelf doen, ik wil alleen niet verrast worden."
- **Storyboard**
    1. 0,0 tot 2,5 s · licht. Navigatiescherm in vlakke vormen (geen merk), weg in vogelvlucht, balk bovenin: "Over 14 dagen · Huur" met afslagpijl. Kop: "Jij rijdt."
    2. 2,5 tot 6,0 s · licht. De route passeert bordjes langs de weg: "Energie 12 jan", "Zorgverzekeraar 20 jan". De balk telt af naar "Over 7 dagen · Energie". Kop: "Buddy kijkt vooruit."
    3. 6,0 tot 10,0 s · blauw. Buddy op de bijrijdersstoel wijst naar een telefoon in de houder: melding "Energie · over 7 dagen". Kop: "Een seintje op het moment dat jij kiest." Subline: "Een week, twee weken, of zelf kiezen."
    4. 10,0 tot 12,0 s · blauw. "Op tijd." als bestemming bereikt, woordmerk, CTA-pill "Start met Buddy".
- **Productmoment:** betaaldatum in je agenda, seintje op een zelf gekozen moment.
- **Let op:** Buddy wijst, jij rijdt. Nergens "Buddy regelt het".
- **Ads Manager:** primaire tekst "Jij betaalt je rekeningen. Buddy kijkt vooruit. Stuur een rekening door naar je eigen Buddy-adres en de betaaldatum staat in je agenda, met een seintje op je telefoon wanneer jij wilt: een week vooraf, twee weken, of zelf kiezen. Geen app, geen bankkoppeling." · kop "Jij rijdt. Buddy kijkt vooruit." · beschrijving "Buddy, €3,49 per maand"
- **Ideeregel:** "Een navigatiescherm waarin de afslagen betaaldata zijn ('Over 7 dagen · Energie'); Buddy zit als bijrijder naast je en wijst naar het seintje op je telefoon, jij rijdt zelf, overgang is een route-zoom door de bocht."

### G3 · Het wolkje
- **Slug** `wolkje` · Naam `Wolkje` · koud · 13 s · knop Meer informatie · utm_content `g3_wolkje`
- **Inzicht:** "Sommige mails maak ik liever niet open. Dan blijven ze liggen."
- **Storyboard**
    1. 0,0 tot 3,0 s · licht. Een mail-envelop (icoon, geen brief) met een klein donker wolkje (#111827) erboven dat zacht regent. Kop: "Die mail laat je liever even dicht."
    2. 3,0 tot 6,5 s · licht naar blauw. Een duim tikt op doorsturen; de envelop vliegt weg, het wolkje drijft mee. Kop: "Stuur hem door."
    3. 6,5 tot 10,5 s · blauw. Buddy blaast het wolkje weg (bolle wangen, squash). Uit de envelop springen "€86,40" en "28 jan" en landen in de agenda. Op het seintje-moment verschijnt een klein zonnetje. Kop: "Buddy zet de datum klaar. Jij krijgt op tijd een seintje."
    4. 10,5 tot 13,0 s · blauw. Woordmerk, CTA-pill "Zo werkt het".
- **Productmoment:** doorsturen, bedrag en datum eruit, seintje op tijd.
- **Let op:** geen tekst in de envelop die op een aanmaning lijkt. Het gevoel mag herkenbaar zijn, niet beschamend.
- **Ads Manager:** primaire tekst "Sommige mails maak je liever even niet open. Snap ik. Stuur hem door naar je eigen Buddy-adres. Buddy haalt het bedrag en de betaaldatum eruit, zet ze in je agenda en geeft je op tijd een seintje. Dan hoef je er tot die tijd niet steeds aan te denken." · kop "Die mail mag even dicht blijven" · beschrijving "Geen app. Geen bankkoppeling."
- **Ideeregel:** "Een mail-envelop met een klein regenwolkje erboven; na doorsturen blaast Buddy het wolkje weg, bedrag en datum landen in de agenda en op het seintje-moment verschijnt een zonnetje, overgang is een wolk die door beeld schuift."

### G4 · Gewoon duidelijk
- **Slug** `prijskaartje` · Naam `Prijskaartje` · warm · 13 s · knop Nu aanmelden · utm_content `g4_prijs`
- **Inzicht:** "Weer een abonnement? Wat als er ineens iets van mijn rekening gaat?"
- **Storyboard**
    1. 0,0 tot 2,5 s · licht. Een prijskaartje aan een touwtje bungelt in beeld. Kop: "Wat kost Buddy?"
    2. 2,5 tot 5,5 s · licht. Het kaartje draait om: voorkant "€3,49 per maand", achterkant "zo'n €0,81 per week".
    3. 5,5 tot 10,0 s · blauw. Buddy plakt drie stickers op het kaartje, één per tel: "Geen automatische incasso", "Opzeggen met één mail", "Geen bankkoppeling". Kop: "Gewoon duidelijk."
    4. 10,0 tot 13,0 s · blauw. Woordmerk, CTA-pill "Start met Buddy".
- **Productmoment:** prijs, geen incasso (factuur per mail), opzeggen via stop@.
- **Let op:** dit is de enige video met prijs in beeld. check_copy.py markeert de prijs; dat is hier een verwachte treffer. Weekprijs gelijk aan de onboarding (berekend €0,81; open controle).
- **Ads Manager:** primaire tekst "Buddy kost €3,49 per maand. Er gaat niets automatisch van je rekening af: je krijgt elke maand gewoon een factuur. Opzeggen doe je met één mail, en Buddy koppelt nooit met je bank. Niet blij? Binnen 30 dagen je geld terug." · kop "€3,49 per maand. Verder niks." · beschrijving "30 dagen geld terug"
- **Ideeregel:** "Een prijskaartje aan een touwtje draait van '€3,49 per maand' naar 'zo'n €0,81 per week'; Buddy plakt er drie stickers op (geen automatische incasso, opzeggen met één mail, geen bankkoppeling), overgang is een kaartje-flip."

### G6 · Het plantje
- **Slug** `plantje` · Naam `Plantje` · organisch (ook koud te testen) · 14 s · utm_content `g6_plantje`
- **Inzicht:** "Rust komt niet in één keer. Het wordt makkelijker als het een ritme is."
- **Storyboard**
    1. 0,0 tot 2,5 s · licht. Een klein stekje in een pot op de vensterbank, aan de muur een kalender op januari. Kop: "Rust komt niet in één dag."
    2. 2,5 tot 7,0 s · licht. De kalender bladert: januari, februari, maart. Elke maand: seintje-belletje, een hand tikt "betaald", er groeit een blaadje bij.
    3. 7,0 tot 11,0 s · blauw. Buddy geeft de plant water met een gietertje; de plant is flink gegroeid. Kop: "Seintje. Betalen. Weer een maand."
    4. 11,0 tot 14,0 s · blauw. Woordmerk, CTA-pill "Begin met één rekening".
- **Productmoment:** seintjes elke maand; jij betaalt, het ritme groeit.
- **Let op:** het plantje is beeldspraak. Geen app-scherm met reeksen of punten laten zien; die functie bestaat niet.
- **Ads Manager:** primaire tekst "Op tijd betalen wordt makkelijker als het een ritme wordt. Stuur je rekeningen door naar Buddy en je krijgt elke keer op tijd een seintje in je agenda. Jij betaalt, maand na maand. Begin gewoon met één rekening." · kop "Seintje. Betalen. Weer een maand." · beschrijving "Geen app. Geen bankkoppeling."
- **Ideeregel:** "Een stekje op de vensterbank dat elke maand een blaadje krijgt als er een seintje komt en de rekening betaald is; Buddy geeft water en het eindigt op rust en groei, overgang is een blad dat het beeld vult."

### G8 · Jongleren
- **Slug** `jongleren` · Naam `Jongleren` · koud · 12 s · knop Meer informatie · utm_content `g8_jongleren`
- **Inzicht:** "Ik houd alles in mijn hoofd, tot er net één datum te veel bij komt."
- **Storyboard**
    1. 0,0 tot 2,5 s · licht. Vier, vijf ballen met datums ("12", "20", "28", "3") jongleren boven twee vlakke handen. Kop: "Alle datums in je hoofd houden."
    2. 2,5 tot 5,0 s · licht. Een zesde bal komt erbij, het ritme hapert, één bal wiebelt.
    3. 5,0 tot 9,5 s · blauw. Buddy springt in beeld, vangt de ballen één voor één en legt ze in een weekrek dat een agenda blijkt. De handen zijn vrij en zwaaien. Kop: "Leg ze neer. Buddy houdt ze vast." Subline: "Seintje op het moment dat jij kiest."
    4. 9,5 tot 12,0 s · blauw. Woordmerk, CTA-pill "Zo werkt het".
- **Productmoment:** agenda in plaats van onthouden.
- **Let op:** de bal valt niet op de grond; Buddy vangt hem net op tijd. Geen faalmoment.
- **Ads Manager:** primaire tekst "Alle betaaldata in je hoofd houden lukt, tot er net één bij komt. Stuur je rekeningen door naar Buddy en ze staan in je agenda, met een seintje wanneer jij wilt. Dan heb je je handen weer vrij." · kop "Leg ze neer. Buddy houdt ze vast." · beschrijving "Geen app. Geen bankkoppeling."
- **Ideeregel:** "Twee handen jongleren met ballen vol betaaldata tot er één te veel bijkomt; Buddy vangt ze een voor een en legt ze in een agenda-rek, de handen zijn vrij, overgang is een bal-zoom."

### G9 · Zacht seintje
- **Slug** `zacht-seintje` · Naam `ZachtSeintje` · koud · 12 s · knop Meer informatie · utm_content `g9_zacht`
- **Inzicht:** "Herinneringen die schreeuwen maken het alleen maar erger."
- **Storyboard**
    1. 0,0 tot 2,5 s · licht. Een grote rinkelbel schudt fel, golflijnen eromheen (zichtbaar zonder geluid). Kop: "Sommige herinneringen schreeuwen."
    2. 2,5 tot 5,0 s · licht. De bel schudt harder, het beeld trilt licht, dan bevriest alles.
    3. 5,0 tot 9,5 s · blauw. De golflijnen krimpen tot een klein belletje dat Buddy vasthoudt; één zachte tik. Telefoonmelding "Huur · over 7 dagen". Kop: "Buddy fluistert. Op tijd." Subline: "Een week vooraf, twee weken, of wanneer jij wilt."
    4. 9,5 tot 12,0 s · blauw. Woordmerk, CTA-pill "Zo werkt het".
- **Productmoment:** seintje van je eigen agenda, op je eigen moment.
- **Let op:** de grote bel is geen aanmaning: geen tekst erop, geen bedragen, geen rood. Trillen kort houden (geen flitsen).
- **Ads Manager:** primaire tekst "Een herinnering hoeft niet te schreeuwen. Stuur je rekening door naar Buddy en je krijgt een rustig seintje van je eigen agenda, op het moment dat jij kiest: een week vooraf, twee weken of later. Betalen doe je zelf, op tijd." · kop "Een zacht seintje. Op tijd." · beschrijving "Buddy, €3,49 per maand"
- **Ideeregel:** "Een grote rinkelbel die fel schudt ('Sommige herinneringen schreeuwen') krimpt tot een klein belletje in Buddy's hand dat zacht tikt, met een melding 'Huur · over 7 dagen', overgang is een geluidsgolf die krimpt."

### G11 · Vanaf nu zelf (storyboard goedgekeurd door Rick op 29 nov)
- **Slug** `vanaf-nu-zelf` · Naam `VanafNuZelf` · koud · 15 s · knop Meer informatie · utm_content `g11_zelf`
- **Inzicht:** "Ik ben blij dat het traject klaar is, maar ook een beetje bang dat het weer misgaat."
- **Storyboard**
    1. 0,0 tot 3,0 s · licht. Tafel van bovenaf, twee koffiekopjes, een map met label "Afgerond" klapt dicht (vlakke vormen, geen gezichten). Ondertitel: "Noor regelt haar rekeningen vanaf nu weer zelf." Kop: "Het laatste gesprek."
    2. 3,0 tot 7,0 s · licht. Noor (silhouet) neemt de map mee. Op haar telefoon komen mails binnen: Energie, Huur, Zorgverzekeraar. Kop: "Vanaf nu doet ze het zelf."
    3. 7,0 tot 12,0 s · blauw. Buddy springt uit de map: "Ik onthoud de datums." Noor stuurt door, de agenda vult zich, seintjes een week vooraf. Kop: "Zelf doen. Niet alles zelf onthouden."
    4. 12,0 tot 15,0 s · blauw. Woordmerk, CTA-pill "Start met Buddy".
- **Productmoment:** doorsturen, agenda, seintje een week vooraf.
- **Let op:** Noor is verzonnen; geen quote, geen klantverhaal. Geen logo of naam van een gemeente of organisatie, en niet suggereren dat de coach Betaalbuddy aanraadt. Het woord "schuld" niet in beeld (Meta-review). Gevoeligste idee.
- **Ads Manager:** primaire tekst "Na een lange periode weer zelf je rekeningen doen is een grote stap. Buddy helpt met onthouden: stuur je rekening door, de betaaldatum staat in je agenda en je krijgt een seintje wanneer jij wilt. Betalen doe je zelf. Geen bankkoppeling, niemand kijkt mee." · kop "Zelf doen. Niet alles zelf onthouden." · beschrijving "Buddy, €3,49 per maand"
- **Ideeregel:** "Verhaal in derde persoon: een map 'Afgerond' klapt dicht na het laatste gesprek en Noor doet haar rekeningen weer zelf; Buddy springt uit de map ('Ik onthoud de datums') en vult haar agenda met seintjes, overgang is een map die openklapt."

### G12 · Domino
- **Slug** `domino` · Naam `Domino` · koud · 12 s · knop Meer informatie · utm_content `g12_domino`
- **Inzicht:** "Eén rekening die blijft liggen, en voor je het weet komt de rest erachteraan."
- **Storyboard**
    1. 0,0 tot 2,5 s · licht. Een rij dominostenen met woorden: "Rekening", "Herinnering", "Aanmaning", "Extra kosten", "Stress". De eerste wiebelt. Kop: "Eén rekening kan veel omgooien."
    2. 2,5 tot 5,0 s · licht. De eerste valt in slow motion, de tweede begint te kantelen.
    3. 5,0 tot 9,5 s · blauw. Alles spoelt terug. Buddy zet zich vóór de eerste steen, een chip "Seintje · over 7 dagen" verschijnt, de steen blijft staan. Kop: "Zie hem op tijd aankomen."
    4. 9,5 tot 12,0 s · blauw. Woordmerk, CTA-pill "Zo werkt het".
- **Productmoment:** seintje vooraf, zodat jij op tijd bent.
- **Let op:** geen bedragen op de stenen. Niet beloven dat Buddy kosten voorkomt: Buddy geeft het seintje, jij betaalt.
- **Ads Manager:** primaire tekst "Eén rekening die blijft liggen, kan veel in gang zetten. Stuur je rekening door naar Buddy en je krijgt op tijd een seintje in je agenda, zo vroeg als jij wilt. Betalen doe je zelf, maar je ziet hem wel aankomen." · kop "Zie hem op tijd aankomen" · beschrijving "Geen app. Geen bankkoppeling."
- **Ideeregel:** "Een rij dominostenen (Rekening, Herinnering, Aanmaning, Extra kosten, Stress) die begint te vallen; alles spoelt terug en Buddy zet zich voor de eerste steen met een seintje 'over 7 dagen', zodat hij blijft staan, overgang is terugspoelen."

## Ideekaarten C1 tot C3 (coaches en organisaties)

Geen advertenties maar materiaal voor mails, LinkedIn en de one-pager. Ze spreken de professional aan, dus hier mag "traject" of "nazorg" wel in beeld. Bestemming: een nog te maken pagina `betaalbuddy.nl/organisaties/`.

### C1 · Samen instellen, één kop koffie
- **Slug** `samen-instellen` · Naam `SamenInstellen` · organisch en LinkedIn · 15 s · Reel 9:16, Feed 4:5 en vierkant 1:1 (`BB-C1SamenInstellen-Square`, 1080×1080) voor LinkedIn
- **Inzicht (coach):** "Een tool is pas iets waard als ik hem in één gesprek samen met iemand kan instellen."
- **Storyboard**
    1. 0,0 tot 3,0 s · licht. Tafel van bovenaf, twee koffiekopjes vol, één telefoon in het midden. Kop: "Samen instellen. Eén kop koffie."
    2. 3,0 tot 8,0 s · licht. Drie stappen ploppen op, telkens zakt de koffie een stukje: "1. Aanmelden", "2. Doorstuuradres opslaan", "3. Agenda op de telefoon".
    3. 8,0 tot 12,0 s · blauw. Een proefrekening wordt doorgestuurd en verschijnt in de agenda met een seintje. De kopjes zijn leeg. Kop: "Daarna doet de inwoner het zelf."
    4. 12,0 tot 15,0 s · blauw. Woordmerk, regel "Voor budgetcoaches, maatjes en wijkteams", CTA-pill "Vraag een pilot aan".
- **Productmoment:** de instelwizard (startmail, adres en agendalink, doorsturen, agenda, proefmail).
- **Let op:** geen tijdclaim in minuten in beeld; activatiecodes nog niet tonen (nog niet live). Let op uniciteit met G11 (ook tafel met koffie van bovenaf): kies een ander visueel accent of andere overgang.
- **LinkedIn-tekst:** "Een tool voor nazorg werkt alleen als je hem samen met een inwoner kunt instellen. Bij Betaalbuddy duurt dat één kop koffie: aanmelden, doorstuuradres opslaan, agenda op de telefoon. Daarna stuurt de inwoner zijn rekeningen zelf door en krijgt hij een seintje in zijn eigen agenda. Geen bankkoppeling, niemand leest de mailbox. Ik zoek drie organisaties in regio Eindhoven voor een kleine pilot."
- **Ideeregel:** "Tafel van bovenaf met twee koffiekopjes en een telefoon; drie instelstappen ploppen op terwijl de koffie zakt, een proefrekening landt in de agenda en de kopjes zijn leeg, overgang is het dalende koffieniveau."
- Renders: `renders/BB_C1_SamenInstellen_reel.mp4`, `_feed.mp4`, `_1x1.mp4`, `_cover.png`. Geen Ads Manager-teksten; wel caption en LinkedIn-tekst.

### C2 · De brug
- **Slug** `de-brug` · Naam `DeBrug` · organisch en LinkedIn · 14 s · Reel 9:16, Feed 4:5, 16:9 (`BB-C2DeBrug-Wide`, 1920×1080) voor in een presentatie
- **Inzicht (beleid):** "Na het traject zakt de begeleiding weg, en daar zit het risico op terugval."
- **Storyboard**
    1. 0,0 tot 3,0 s · licht. Een brug van links naar rechts. Linkeroever "Traject", rechteroever "Weer zelf", in het midden een gat. Kop: "Na het traject begint het zelf doen."
    2. 3,0 tot 6,0 s · licht. Een figuurtje (vlakke vorm) loopt de brug op en aarzelt bij het gat. Rekening-chips waaien voorbij.
    3. 6,0 tot 11,0 s · blauw. Buddy legt zich als plank in het gat (squash), het figuurtje loopt over hem heen. De chips landen als seintjes in een agenda. Kop: "Seintjes in de eigen agenda. Zonder bank, zonder meelezen."
    4. 11,0 tot 14,0 s · blauw. Woordmerk, regel "Nazorg die doorloopt", CTA-pill "Vraag een pilot aan".
- **Productmoment:** licht, privacyvriendelijk hulpmiddel voor de fase na het traject.
- **Let op:** geen cijfers over terugval zonder bron in beeld; in de LinkedIn-tekst alleen met link naar de bron. De camera loopt mee over de brug.
- **LinkedIn-tekst:** "Na een schuldhulptraject staat iemand ineens weer alleen voor alle rekeningen. Betaalbuddy is een klein hulpmiddel voor die stap: rekening doorsturen, betaaldatum in de eigen agenda, seintje op een zelfgekozen moment. Zonder bankkoppeling en zonder dat iemand in de mailbox kijkt. Werk jij in nazorg of budgetcoaching in regio Eindhoven? Ik hoor graag 20 minuten hoe jullie dit zien."
- **Ideeregel:** "Een brug van 'Traject' naar 'Weer zelf' met een gat in het midden; Buddy legt zich als plank in het gat zodat een figuurtje kan oversteken, rekening-chips landen als seintjes in de agenda, de camera loopt mee over de brug."
- Renders: `renders/BB_C2_DeBrug_reel.mp4`, `_feed.mp4`, `_16x9.mp4`, `_cover.png`. Bouw de brugscène herbruikbaar (exporteer de scène en haar props), want C3 gebruikt hem.

### C3 · Demo voor organisaties
- **Slug** `demo-organisaties` · Naam `Demo` · mail en one-pager · 45 tot 60 s · 16:9 (`BB-C3Demo-Wide`, 1920×1080) als hoofdformaat, plus 9:16 (`BB-C3Demo-Reel`)
- **Doel:** de demovideo voor organisaties. Met voice-over (script); ondertitels altijd aan (in beeld, getimed op het script).
- **Hoofdstukken** (elk opent met een kaart met nummer en titel, Buddy als gids)
    1. 0 tot 8 s · "Het gat na het traject": brugbeeld uit C2 in kort.
    2. 8 tot 25 s · "Zo werkt het": doorsturen, agenda, seintje op een zelfgekozen moment (beelden uit G10 en G2 hergebruiken).
    3. 25 tot 35 s · "Privacy": geen bankkoppeling, geen mailboxtoegang, mail wordt na het uitlezen weggegooid.
    4. 35 tot 45 s · "Samen instellen": beelden uit C1.
    5. 45 tot 55 s · "Pilot": "Start met 10 inwoners, 2 maanden. Daarna samen evalueren." Woordmerk, contactregel als prop (naam, mail, telefoon).
- **Let op:** geen prijs in beeld zolang Rick de prijs en het jaarcontract niet bevestigd heeft. Geen kwartaaloverzicht laten zien (nog niet gebouwd). Papieren post niet beloven. Contactregel default leeg laten of als placeholder ("Naam · mail · telefoon") en als open controle noteren.
- Renders: `renders/BB_C3_Demo_16x9.mp4`, `_reel.mp4`, `_cover.png`.
