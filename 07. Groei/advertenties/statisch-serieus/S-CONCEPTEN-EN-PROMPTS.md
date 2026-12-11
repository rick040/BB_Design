# Serieuze statische ads: reeks S (S1 t/m S10), versie 2

Stand: 11 december 2026. Versie 2 vervangt versie 1 van 10 december. Rick vond die te veel een kopie van de
voorbeelden, en de onderwerpen (geen AI, geen app, geen koppeling, prijs, privacy) waren al vaak gedaan.

**Wat er anders is:**
1. **Inspiratie, geen kopie.** Van elk voorbeeld nemen we alleen de *techniek*, zoals "één object draagt de
   boodschap" of "lijstje om te bewaren". Kleur, letter, kaartjes en Buddy komen helemaal uit de
   BetaalBuddy-huisstijl (zie §1).
2. **Nieuwe onderwerpen.** Volgens de verzadigingskaart van PM-157 zijn zo werkt het, privacy/geen AI, incasso
   en december vol. Leeg of dun zijn: zorgnota's, gemeente, de klantfase (eerste week) en concrete vergeetmomenten.
   Daar gaat deze reeks over.
3. **Een rode draad voor P1 "Het vergeten moment": de rekening komt later dan het moment.** Tandarts in
   oktober, nota in december. Dat inzicht draagt S1, S6, S9 en S10 en is in de animaties nog niet gebruikt.

Prompts: PM-158 t/m PM-167 (versie 1 is vervangen, de nummers blijven).

---

## 1. Zo vertalen we een voorbeeld naar BetaalBuddy

| Uit het voorbeeld nemen we | Uit het voorbeeld nemen we níet | Daarvoor in de plaats (BetaalBuddy) |
|---|---|---|
| De techniek: één object, een lijstje, tabbladen, een groot 3D-getal, een poster op straat, een reeks | Hun kleuren (beige, zwart, groen, zilver, paars) | Blauw `#013BFF` en licht `#FAFBFF`, afgewisseld. Accent zachtblauw `#B6C7FF` |
| De opbouw: kop boven, beeld midden, één actie onder | Hun letters | Space Grotesk Medium, strak gespatieerd, gecentreerd |
| Iets wat over de rand steekt of meekijkt | Hun mascottes en chips | Buddy, en de witte BetaalBuddy-meldingskaart (grijs rondje met app-icoon, titel, grijze subregel) |
| 3D waar het helpt | Klei, chroom, goud | Glanzend zacht 3D in de BetaalBuddy-blauwen |
| | Hun onderwerpen (beleggen, cashback, leningen) | Vergeetmomenten uit het dagelijks leven |

**Bij elke prompt meeslepen in Nano Banana Pro:**
- `01. Logo/PNG/BbMascot-blauw-1200.png` (Buddy op licht) of `01. Logo/PNG/BbMascot-wit-op-blauw-1200.png` (Buddy op blauw);
- `03. Mockups/Ad1.png` als stijlvoorbeeld. De prompt zegt dat het model de tekst daarin moet negeren: die is verouderd.

Kies vooraf beeldverhouding 4:5. Voor Stories en Reels: 9:16, met de zin
`Keep the top 14% and bottom 20% free of text and important details.`

---

## 2. Overzicht

| # | Titel | Techniek uit voorbeeld | Onderwerp (nieuw) | Pijler | Plek |
|---|---|---|---|---|---|
| S1 | Tandarts in oktober | Elits: één object draagt de boodschap, mascotte kijkt over de rand | Zorgnota's komen weken later | P1 vergeten moment | Koud |
| S2 | Eén keer per jaar | Organized Creator: lijstje om te bewaren, zwevende 3D-objecten | Jaarlijkse rekeningen (gemeente, waterschap, energie) | P1 | Koud en organisch |
| S3 | Je eerste week | SafeWater: kaarten met tabbladen | Klantfase: wat er gebeurt na aanmelden | P4 aanmelding naar gewoonte | Warm |
| S4 | 2027 | BUX: reuzengroot 3D-getal | Nieuw jaar, nieuwe premie (januari) | P1, seizoen | Koud, 1 t/m 20 jan |
| S5 | Hoe onthoud jij je rekeningen? | Tikkie: vraag als kop, bolletjes met spullen | Post-its, screenshots, knoop in je zakdoek | P1 (hoofd dat anders werkt) | Koud en organisch |
| S6 | Geflitst in juli | RTL/BUX: poster in een Nederlandse straat | Verkeersboete komt later | P1 | Koud |
| S7 | Samen een huis | Auren: lifestylefoto met zwevende UI | Huisgenoten en samenwonen: wie betaalt wat | P1 (starters) | Koud |
| S8 | Elke club zijn eigen betaalverzoek | BestBank: onderwerp in een kader, kaartjes over de rand | Ouders: sportclub, school, muziekles | P1 (ouders, test) | Koud |
| S9 | De rekening komt altijd later | Stable: reeks van drie posters | Eigen risico, gemeentelijke aanslag, kraamzorg | P1, campagnelijn | Koud |
| S10 | Weer kerngezond | Avon: premium 3D-object met zwevende elementen | Dierenarts | P1 | Koud |

---

## 3. De concepten

Elk concept heeft een `utm_content` (`bb_s1_tandarts` t/m `bb_s10_dierenarts`) en de knop "Meer informatie".

### S1 · Tandarts in oktober
- **Tekst in beeld:** "Tandarts in oktober. Nota in december." · afsprakenkaartje: "VOLGENDE AFSPRAAK", "di 14 oktober, 10.15 uur", "De nota ontvangt u later per e-mail."
- **Primaire tekst:** Een zorgnota komt vaak weken na je afspraak. Stuur hem door, dan staat de vervaldatum in je agenda.
- **Kop:** Tandarts in oktober. Nota in december.
- **Landingspagina:** zorgnota's

```xml
<prompt id="PM-158">
  <role>You are a senior art director and 3D product photographer for the Dutch brand BetaalBuddy.</role>
  <context>
    BetaalBuddy: you forward a bill by e-mail and the due date appears in your own calendar.
    Brand style, follow strictly: brand blue #013BFF, light #FAFBFF, soft blue #B6C7FF, mascot blue #0046E2.
    Headlines in Space Grotesk Medium (or a very similar geometric grotesk), tight letter spacing,
    line height 1.0, centered. Clean, flat, lots of air.
    Attached image 1 is the mascot Buddy: a rounded body shaped like a lowercase b, two tall oval eyes with a
    small white dot near the bottom of each, no mouth, no arms, no legs. On a light background Buddy is
    #0046E2 with white eyes. Attached image 2 is a BetaalBuddy ad: use it for typography and feel only,
    ignore its text.
  </context>
  <instructions>
    1. Background: light #FAFBFF, soft studio light from the top left.
    2. Headline at the top, centered, two lines: "Tandarts in oktober." in near-black #0A0F2C and
       "Nota in december." in #013BFF.
    3. Hero object: an oversized, hyper-real appointment card on thick matte paper in #013BFF, slightly
       rotated, filling the lower 55% of the frame and cropped by the bottom edge.
       On the card, in white: small printed capitals "VOLGENDE AFSPRAAK" at the top; below it, handwritten in
       white ink, "di 14 oktober, 10.15 uur"; at the bottom, small print "De nota ontvangt u later per e-mail."
    4. Buddy peeks over the top edge of the card: only the top of the head and the two eyes are visible,
       looking down at the handwriting. Rendered as soft matte vinyl, matching attached image 1.
  </instructions>
  <output_format>4:5 portrait, 1080×1350, photoreal 3D product shot, sharp, clean.</output_format>
  <constraints>
    Render only the quoted text, spelled exactly. No tooth icons, no dental tools, no other logos or brand
    names, no people, no watermark.
  </constraints>
</prompt>
```

### S2 · Eén keer per jaar
- **Tekst in beeld:** "BEWAAR DIT LIJSTJE" · "Eén keer per jaar. Dus elk jaar vergeten." · vier kaartjes · knop "Stuur door, Buddy onthoudt ze"
- **Primaire tekst:** Rekeningen die één keer per jaar komen, vergeet je het makkelijkst. Stuur ze door, dan staan ze in je agenda.
- **Kop:** Eén keer per jaar. Elk jaar vergeten.
- **Landingspagina:** homepage

```xml
<prompt id="PM-159">
  <role>You are an editorial designer making a calm, save-worthy Instagram post for the Dutch brand BetaalBuddy.</role>
  <context>
    BetaalBuddy: you forward a bill by e-mail and the due date appears in your own calendar.
    Brand style, follow strictly: brand blue #013BFF, light #FAFBFF, soft blue #B6C7FF, mascot blue #0046E2.
    Headlines in Space Grotesk Medium (or a very similar geometric grotesk), tight letter spacing,
    line height 1.0, centered. UI cards: white, large rounded corners, soft shadow, a light grey circle on the
    left holding a small icon, black title, grey subtitle.
    Attached image 1 is the mascot Buddy (lowercase-b body, two tall oval eyes, no mouth, no arms).
    Attached image 2 is a BetaalBuddy ad: use it for typography and card style only, ignore its text.
  </context>
  <instructions>
    1. Background: light #FAFBFF.
    2. Top center: a thin #013BFF outlined pill with small capitals in #013BFF: "BEWAAR DIT LIJSTJE".
    3. Headline, centered, two lines: "Eén keer per jaar." in near-black and "Dus elk jaar vergeten." in #013BFF.
    4. Below it, four white UI cards stacked vertically with even spacing. In each grey circle a small glossy
       soft-blue 3D icon. Title and subtitle per card:
       house icon: "Gemeentelijke belastingen" / "één aanslag per jaar"
       water drop icon: "Waterschapsbelasting" / "één aanslag per jaar"
       lightning icon: "Energie" / "jaarafrekening"
       shield icon: "Inboedelverzekering" / "jaarpremie"
    5. A few glossy 3D objects in #B6C7FF and #013BFF float around the cards, slightly out of focus:
       a small house, a water drop, an envelope.
    6. Bottom center: a #013BFF pill button with white text "Stuur door, Buddy onthoudt ze", with a white
       circle holding a blue arrow at its left end. Next to the pill, a small Buddy in #0046E2 with white eyes,
       matching attached image 1.
  </instructions>
  <output_format>4:5 portrait, 1080×1350, crisp graphic design with soft 3D accents.</output_format>
  <constraints>
    Render only the quoted text, spelled exactly. No other logos or brand names, no people. Objects never
    overlap card text.
  </constraints>
</prompt>
```

### S3 · Je eerste week
- **Tekst in beeld:** tabbladen "DAG 1", "DAG 7", "DAARNA" · "JE EERSTE WEEK" · "Zo gaat je eerste week met Buddy." · drie regels · knop "Begin met dag 1"
- **Carrousel:**
  - Dia 2, DAG 1: Je stuurt één rekening door en kiest wanneer je een seintje wilt.
  - Dia 3, DAG 7: Je krijgt je eerste weekoverzicht.
  - Dia 4, DAARNA: Elke nieuwe rekening stuur je door. Meer hoeft niet.
- **Primaire tekst:** Wat gebeurt er na je aanmelding? Op dag 1 stuur je één rekening door. Daarna doet je agenda het werk.
- **Kop:** Zo gaat je eerste week met Buddy
- **Landingspagina:** start

```xml
<prompt id="PM-160">
  <role>You are a brand designer for the Dutch brand BetaalBuddy, designing a clear, reassuring carousel cover.</role>
  <context>
    BetaalBuddy: you forward a bill by e-mail and the due date appears in your own calendar.
    Brand style, follow strictly: brand blue #013BFF, light #FAFBFF, soft blue #B6C7FF, mascot blue #0046E2.
    Headlines in Space Grotesk Medium (or a very similar geometric grotesk), tight letter spacing,
    line height 1.0. UI rows: light grey circle with a small blue icon, bold title, grey subtitle.
    Attached image 1 is the mascot Buddy: on blue he is white with two tall blue oval eyes, each with a small
    white dot near the bottom; no mouth, no arms. Attached image 2 is a BetaalBuddy ad: use it for
    typography and feel only, ignore its text.
  </context>
  <instructions>
    1. Background: flat #013BFF.
    2. Center: three light #FAFBFF cards stacked with a slight fan offset. Each card has a file tab sticking out
       on its right edge, in #B6C7FF with #013BFF capitals, top to bottom: "DAG 1", "DAG 7", "DAARNA".
    3. Content of the front card, left aligned: a small #013BFF capital label "JE EERSTE WEEK"; a near-black
       headline on two lines, "Zo gaat je eerste" / "week met Buddy."; then three UI rows:
       "Dag 1" / "Eén rekening doorsturen"
       "Dag 7" / "Je eerste weekoverzicht"
       "Daarna" / "Gewoon op tijd"
    4. A white Buddy with blue eyes sits on the top edge of the card stack, top right, looking down at the
       list. Match attached image 1.
    5. Below the cards: a white pill with a #013BFF circle holding a white arrow on the left, and #013BFF
       text "Begin met dag 1".
    6. Bottom left: lowercase wordmark "betaalbuddy", with "betaal" in #B6C7FF and "buddy" in white.
  </instructions>
  <output_format>4:5 portrait, 1080×1350, flat graphic design, crisp.</output_format>
  <constraints>Render only the quoted text, spelled exactly. No other logos or brand names, no people.</constraints>
</prompt>
```

### S4 · 2027
- **Tekst in beeld:** "Nieuw jaar. Nieuwe premie." · 3D "2027" · kaartje "BetaalBuddy / Nieuwe zorgpremie staat in je agenda" · "Zorg, energie, gemeente: in januari verandert er veel."
- **Primaire tekst:** In januari verandert er vaak een bedrag of een datum. Stuur de eerste nieuwe rekening door, dan klopt je agenda weer.
- **Kop:** Nieuw jaar. Nieuwe premie.
- **Looptijd:** 1 t/m 20 januari 2027
- **Landingspagina:** homepage

```xml
<prompt id="PM-161">
  <role>You are a 3D typography designer creating a bold New Year still for the Dutch brand BetaalBuddy.</role>
  <context>
    BetaalBuddy: you forward a bill by e-mail and the due date appears in your own calendar.
    Brand style, follow strictly: brand blue #013BFF, light #FAFBFF, soft blue #B6C7FF, text blue #99B1FF.
    Headlines in Space Grotesk Medium (or a very similar geometric grotesk), tight letter spacing,
    line height 1.0, centered. UI card: white, large rounded corners, soft shadow, a light grey circle on the
    left with a small blue app icon, black title, grey subtitle, grey time on the right.
    Attached image 1 is the mascot Buddy: on blue he is white with two tall blue oval eyes, each with a small
    white dot near the bottom; no mouth, no arms. Attached image 2 is a BetaalBuddy ad: use it for
    typography and card style only, ignore its text.
  </context>
  <instructions>
    1. Background: #013BFF with a soft lighter glow behind the center.
    2. Top, centered, two lines: "Nieuw jaar." in white and "Nieuwe premie." in #B6C7FF.
    3. Center: the numerals "2027" as giant 3D extruded shapes. Front faces glossy white; the extrusion runs
       deep down and back, shading from #B6C7FF to dark blue #0025A8, so the numbers rise up from below.
       Slight perspective, soft studio light.
    4. A white Buddy with blue eyes sits on top of the "0", looking down. Match attached image 1.
    5. Lower area: one white UI card: title "BetaalBuddy", subtitle "Nieuwe zorgpremie staat in je agenda",
       time "2m".
    6. Under the card, small #99B1FF text: "Zorg, energie, gemeente: in januari verandert er veel."
  </instructions>
  <output_format>4:5 portrait, 1080×1350, crisp 3D typographic render.</output_format>
  <constraints>
    Render only the quoted text, spelled exactly. No fireworks, champagne or confetti. No other logos or brand names.
  </constraints>
</prompt>
```

### S5 · Hoe onthoud jij je rekeningen?
- **Tekst in beeld:** "Hoe onthoud jij je rekeningen?" · post-it "BETALEN!!" · kaartje "BetaalBuddy / Energieleverancier staat in je agenda" · "Of je stuurt hem gewoon door."
- **Primaire tekst:** Post-it op de koelkast, screenshot in je fotorol, mail op ongelezen. Of je stuurt hem door en hij staat in je agenda.
- **Kop:** Hoe onthoud jij je rekeningen?
- **Landingspagina:** homepage

```xml
<prompt id="PM-162">
  <role>You are a brand designer for the Dutch brand BetaalBuddy, making a playful but grown-up Instagram ad.</role>
  <context>
    BetaalBuddy: you forward a bill by e-mail and the due date appears in your own calendar.
    Brand style, follow strictly: brand blue #013BFF, mid blue #2459FD, soft blue #B6C7FF, light #FAFBFF.
    Headlines in Space Grotesk Medium (or a very similar geometric grotesk), tight letter spacing,
    line height 1.0, centered. UI card: white, large rounded corners, soft shadow, a light grey circle on the
    left with a small blue app icon, black title, grey subtitle, grey time on the right.
    Attached image 2 is a BetaalBuddy ad: copy its stacked, blurred notification cards and typography,
    ignore its text.
  </context>
  <instructions>
    1. Background: flat #013BFF with one very large #2459FD circle behind the center.
    2. Top, centered, white headline on two lines: "Hoe onthoud jij" / "je rekeningen?"
    3. Around the middle: three #B6C7FF speech-bubble circles, each with one photoreal object inside:
       left, a yellow sticky note with handwritten "BETALEN!!"; right, a smartphone showing a blurred
       screenshot of a bill with no readable text; lower left, a white handkerchief tied in a knot.
    4. Lower center: one sharp white UI card, title "BetaalBuddy", subtitle
       "Energieleverancier staat in je agenda", time "nu". Behind it, two blurred cards stacked upward.
    5. Under the card, #B6C7FF text: "Of je stuurt hem gewoon door."
    6. Bottom left: lowercase wordmark "betaalbuddy", with "betaal" in #B6C7FF and "buddy" in white.
  </instructions>
  <output_format>4:5 portrait, 1080×1350, flat graphic background with photoreal objects.</output_format>
  <constraints>
    Render only the quoted text, spelled exactly. No app icons of other brands, no app store badges, no other
    logos or brand names.
  </constraints>
</prompt>
```

### S6 · Geflitst in juli
- **Tekst in beeld (poster):** "Geflitst in juli. Boete in augustus." · kaartje "BetaalBuddy / Verkeersboete staat in je agenda"
- **Primaire tekst:** Een verkeersboete komt vaak pas weken later. Stuur hem door, dan staat de betaaldatum in je agenda.
- **Kop:** Geflitst in juli. Boete in augustus.
- **Landingspagina:** verkeersboetes

```xml
<prompt id="PM-163">
  <role>You are a documentary street photographer shooting an outdoor campaign for the Dutch brand BetaalBuddy.</role>
  <context>
    BetaalBuddy: you forward a bill by e-mail and the due date appears in your own calendar.
    Poster style, follow strictly: brand blue #013BFF, soft blue #B6C7FF. Headline in Space Grotesk Medium
    (or a very similar geometric grotesk), tight letter spacing, centered. UI card: white, large rounded
    corners, light grey circle with a small blue app icon, black title, grey subtitle.
    Attached image 1 is the mascot Buddy: on blue he is white with two tall blue oval eyes, each with a small
    white dot near the bottom; no mouth, no arms. Attached image 2 is a BetaalBuddy ad: the poster should
    look like it, ignore its text.
  </context>
  <instructions>
    1. Scene: a Dutch town road at golden hour. A bus shelter on the sidewalk, red-brick houses, a cycle lane,
       a round "50" speed limit sign, cars passing with motion blur. 35mm, eye level, natural colors.
    2. In the bus shelter: a large backlit poster, sharp and legible, with a plain frame and no operator name.
    3. Poster design: background #013BFF. Top, centered, two lines: "Geflitst in juli." in white and
       "Boete in augustus." in #B6C7FF. In the middle, one white UI card: title "BetaalBuddy", subtitle
       "Verkeersboete staat in je agenda". Bottom half: a large white Buddy with blue eyes, matching attached
       image 1. Bottom left: small lowercase "betaalbuddy".
    4. A cyclist rides past in front of the shelter, seen from the side, slightly blurred, face not visible.
  </instructions>
  <output_format>4:5 portrait, 1080×1350, photoreal street photograph.</output_format>
  <constraints>
    Render only the quoted text on the poster, spelled exactly. No police, no speed cameras, no other ads,
    shop signs or logos readable in the scene.
  </constraints>
</prompt>
```

### S7 · Samen een huis
- **Tekst in beeld:** kaartjes "Energie / Sanne · vervalt 28 jan" en "Internet / Daan · vervalt 2 feb" · "Samen een huis. Ieder z'n eigen rekeningen." · "Stuur door wat jij betaalt."
- **Primaire tekst:** Wie zou de energie ook alweer betalen? Stuur door wat jij betaalt, dan staat het in jouw agenda.
- **Kop:** Samen een huis. Eigen rekeningen.
- **Landingspagina:** net op jezelf wonen

```xml
<prompt id="PM-164">
  <role>You are a lifestyle photographer and art director for the Dutch brand BetaalBuddy.</role>
  <context>
    BetaalBuddy: you forward a bill by e-mail and the due date appears in your own calendar.
    Brand style, follow strictly: brand blue #013BFF, soft blue #B6C7FF, text blue #99B1FF.
    Headlines in Space Grotesk Medium (or a very similar geometric grotesk), tight letter spacing,
    line height 1.0, centered. UI card: white, large rounded corners, soft shadow, a light grey circle on the
    left with a small blue app icon, black title, grey subtitle.
    Attached image 2 is a BetaalBuddy ad: use it for typography and card style only, ignore its text.
  </context>
  <instructions>
    1. Top 62% of the image: a photo of two housemates in their late twenties at a kitchen table in a bright
       Dutch rental flat, cool daylight. One holds a phone and points at it, the other laughs with a mug in
       hand. An open laptop. Relaxed and unposed, natural skin texture, touches of blue in their clothing.
    2. Bottom 38%: a solid #013BFF band with a softly rounded top edge overlapping the photo.
    3. Two white UI cards float over the photo, the lower one overlapping the band:
       upper left: title "Energie", subtitle "Sanne · vervalt 28 jan";
       lower right: title "Internet", subtitle "Daan · vervalt 2 feb".
    4. In the band, centered: "Samen een huis." in white and "Ieder z'n eigen rekeningen." in #B6C7FF.
       Below it, small #99B1FF text: "Stuur door wat jij betaalt."
    5. Bottom left of the band: lowercase wordmark "betaalbuddy", with "betaal" in #B6C7FF and "buddy" in white.
  </instructions>
  <output_format>4:5 portrait, 1080×1350, photoreal photo combined with flat brand graphics.</output_format>
  <constraints>
    Render only the quoted text, spelled exactly. No logos or brand names on the phone, laptop or mug.
    No speech bubbles or quotation marks: this is not a testimonial.
  </constraints>
</prompt>
```

### S8 · Elke club zijn eigen betaalverzoek
- **Tekst in beeld:** "Elke club zijn eigen betaalverzoek." · kaartjes Sportclub, School en Muziekschool · "Stuur door. Buddy onthoudt de datum."
- **Primaire tekst:** Sportclub, school, muziekles: elk zijn eigen verzoek en datum. Stuur ze door, dan staan ze in je agenda.
- **Kop:** Elke club zijn eigen betaalverzoek
- **Landingspagina:** homepage

```xml
<prompt id="PM-165">
  <role>You are a brand designer combining product photography with interface elements for the Dutch brand BetaalBuddy.</role>
  <context>
    BetaalBuddy: you forward a bill by e-mail and the due date appears in your own calendar.
    Brand style, follow strictly: brand blue #013BFF, light #FAFBFF, soft blue #B6C7FF, mascot blue #0046E2.
    Headlines in Space Grotesk Medium (or a very similar geometric grotesk), tight letter spacing,
    line height 1.0, centered. UI card: white, large rounded corners, soft shadow, a light grey circle on the
    left with a small blue app icon, black title, grey subtitle.
    Attached image 1 is the mascot Buddy: on a light background he is #0046E2 with two tall white oval eyes;
    no mouth, no arms. Attached image 2 is a BetaalBuddy ad: use it for typography and card style only,
    ignore its text.
  </context>
  <instructions>
    1. Background: light #FAFBFF.
    2. Top, centered, two lines: "Elke club zijn eigen" in near-black and "betaalverzoek." in #013BFF.
    3. Center: a large rounded rectangle in #013BFF. Inside it, softly lit product-style photography of a
       child's navy sports bag, a small pair of football boots and a school backpack. The objects break slightly
       out of the top edge of the rectangle. No people.
    4. Three white UI cards stick out over the edges of the rectangle at different heights (left, right, left):
       "Sportclub" / "Contributie · €45,00"
       "School" / "Schoolreis · €32,50"
       "Muziekschool" / "Lesgeld · €68,00"
    5. Bottom center: a small Buddy in #0046E2 with white eyes, next to near-black text
       "Stuur door. Buddy onthoudt de datum."
  </instructions>
  <output_format>4:5 portrait, 1080×1350, product photography combined with crisp UI cards.</output_format>
  <constraints>
    Render only the quoted text, spelled exactly. No club crests, school names, sports brand logos or other
    brand names.
  </constraints>
</prompt>
```

### S9 · De rekening komt altijd later
- **Tekst in beeld:**
  - Poster 1: "Ziekenhuis in maart. Eigen risico in juni."
  - Poster 2: "Verhuisd in mei. Aanslag in februari."
  - Poster 3: "Kraamzorg in april. Eigen bijdrage in juli."
- **Primaire tekst:** Als de rekening komt, is het moment allang voorbij. Stuur hem door, dan zet Buddy hem in je agenda.
- **Kop:** De rekening komt altijd later
- **Carrousel:** daarna elke poster los, frontaal en paginavullend.
- **Landingspagina:** zorgnota's

```xml
<prompt id="PM-166">
  <role>You are an advertising photographer shooting a three-poster campaign for the Dutch brand BetaalBuddy.</role>
  <context>
    BetaalBuddy: you forward a bill by e-mail and the due date appears in your own calendar.
    Campaign line: the bill always comes later than the moment. Brand style, follow strictly: brand blue
    #013BFF, light #FAFBFF, soft blue #B6C7FF, mascot blue #0046E2. Headlines in Space Grotesk Medium
    (or a very similar geometric grotesk), tight letter spacing, line height 1.0, centered.
    Attached image 1 is the mascot Buddy (lowercase-b body, two tall oval eyes, no mouth, no arms): white with
    blue eyes on blue, #0046E2 with white eyes on light. Attached image 2 is a BetaalBuddy ad: the posters
    should look like it, ignore its text.
  </context>
  <instructions>
    1. Scene: a bright, clean public hallway with a pale wall and a light polished floor with faint reflections.
       Soft daylight. Frontal, symmetrical, eye level.
    2. Three portrait posters hang side by side, equal size, all fully visible. They alternate: left #013BFF,
       middle #FAFBFF with a thin light grey edge, right #013BFF.
    3. Each poster has a centered two-line headline and a Buddy in the lower half:
       left (white and #B6C7FF text, white Buddy): "Ziekenhuis in maart." / "Eigen risico in juni."
       middle (near-black and #013BFF text, blue Buddy): "Verhuisd in mei." / "Aanslag in februari."
       right (white and #B6C7FF text, white Buddy): "Kraamzorg in april." / "Eigen bijdrage in juli."
    4. Each poster has a small lowercase "betaalbuddy" at the bottom left.
  </instructions>
  <output_format>4:5 portrait, 1080×1350, photoreal photograph, all three headlines sharp and legible.</output_format>
  <constraints>
    Render only the quoted text, spelled exactly. No people, no other ads, signs or logos in the scene.
  </constraints>
</prompt>
```

### S10 · Weer kerngezond
- **Tekst in beeld:** "Weer kerngezond. De nota komt nog." · penning "NOTA VOLGT" · kaartje "Dierenarts / €94,50 · staat in je agenda"
- **Primaire tekst:** De kat is weer beter, de rekening komt nog. Stuur hem door als hij binnenkomt, dan staat hij in je agenda.
- **Kop:** Weer kerngezond. De nota komt nog.
- **Landingspagina:** homepage

```xml
<prompt id="PM-167">
  <role>You are a 3D product visualizer creating a premium hero image for the Dutch brand BetaalBuddy.</role>
  <context>
    BetaalBuddy: you forward a bill by e-mail and the due date appears in your own calendar.
    Brand style, follow strictly: brand blue #013BFF, light #FAFBFF, soft blue #B6C7FF, mascot blue #0046E2.
    Headlines in Space Grotesk Medium (or a very similar geometric grotesk), tight letter spacing,
    line height 1.0, centered. UI card: white, large rounded corners, soft shadow, a light grey circle on the
    left with a small blue app icon, black title, grey subtitle.
    Attached image 1 is the mascot Buddy: on a light background he is #0046E2 with two tall white oval eyes;
    no mouth, no arms. Attached image 2 is a BetaalBuddy ad: use it for typography and card style only,
    ignore its text.
  </context>
  <instructions>
    1. Background: light #FAFBFF with a very soft #B6C7FF glow behind the center.
    2. Top, centered, two lines: "Weer kerngezond." in near-black and "De nota komt nog." in #013BFF.
    3. Center: a glossy 3D bone-shaped pet ID tag in #013BFF, hanging slightly rotated from a small silver
       ring, with "NOTA VOLGT" engraved in white. Studio reflections, sharp focus.
    4. Floating around it with depth of field: glossy #B6C7FF 3D paw-print shapes, one white 3D envelope and
       a small glossy Buddy in #0046E2 with white eyes, matching attached image 1.
    5. Lower area: one white UI card, title "Dierenarts", subtitle "€94,50 · staat in je agenda".
    6. Bottom left: lowercase wordmark "betaalbuddy" in #013BFF.
  </instructions>
  <output_format>4:5 portrait, 1080×1350, premium 3D render, soft blue monochrome.</output_format>
  <constraints>
    Render only the quoted text, spelled exactly. No real animals, no syringes or medical tools, no other
    logos or brand names.
  </constraints>
</prompt>
```

---

## 4. Testplan

- **Koud, ronde 1:** S1 (tandarts), S5 (hoe onthoud jij) en S9 (komt altijd later) in plaats van de twee
  zwakste video's. Zo staat de nieuwe lijn "de rekening komt later" naast een herkenbaarheidshoek.
- **Januari:** S4 (2027) van 1 t/m 20 januari, daarna eruit.
- **Warm:** S3 (eerste week) naast W1.
- **Ronde 2:** het beste van ronde 1, aangevuld met S2, S6, S7, S8 of S10.
- **Oordeel:** kosten per Initiate checkout per `utm_content`, na minstens €30 per ad.

## 5. Open punten

1. **S6 verkeersboete:** hoe komt een boete bij Buddy? Een boete komt meestal per brief of via de Berichtenbox,
   niet per gewone mail. Check eerst hoe de instappagina verkeersboetes dit uitlegt, voordat S6 live gaat.
2. **S8:** hebben betaalverzoeken van school en sportclub een leesbare vervaldatum? Dit stond al open in de changelog.
3. **S3:** klopt "Dag 7, je eerste weekoverzicht" voor elk pakket?
4. **S7:** foto's van mensen in ads wachten nog op Ricks keuze (PM-157). Tot dan S7 overslaan of als laatste testen.
5. Er kwamen 10 van de 15 voorbeelden binnen; de andere vijf worden S11 t/m S15.
