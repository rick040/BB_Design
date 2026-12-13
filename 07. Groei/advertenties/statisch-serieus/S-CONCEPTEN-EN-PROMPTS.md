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

## 3b. Ronde 2: S11 t/m S20

Zelfde werkwijze als S1 t/m S10: van elk voorbeeld nemen we alleen de techniek, de rest is BetaalBuddy.
Nieuwe onderwerpen, niet uit de volle hoek (zo werkt het, privacy, incasso, december). Geen ouders,
geen "hoofd dat anders werkt", Rick niet in beeld. Bijlagen per prompt: de Buddy-PNG die erbij staat
(`01. Logo/PNG/BbMascot-blauw-1200.png` of `BbMascot-wit-op-blauw-1200.png`) en `03. Mockups/Ad1.png`.

| # | Titel | Techniek uit voorbeeld | Onderwerp | Achtergrond | utm_content |
|---|---|---|---|---|---|
| S11 | Overgestapt | Elits: één helden-object, Buddy gluurt | eindafrekening na overstappen | licht | bb_s11_overgestapt |
| S12 | Maandagochtend | Auren: lifestyle, alleen handen | je week in je agenda | foto + licht | bb_s12_maandag |
| S13 | 14 dagen | BUX: groot 3D-getal | betaaltermijn wordt een echte datum | blauw | bb_s13_veertien |
| S14 | De klus is klaar | SafeWater: dossier met tabbladen | factuur van de vakman | licht | bb_s14_klus |
| S15 | Je rekeningenjaar | Organized Creator: bewaarlijst | 12 maanden op één pagina | licht | bb_s15_jaar |
| S16 | Vriend mee | Tikkie: chatbubbels | vriendenprogramma (warm, klanten) | blauw | bb_s16_vriend |
| S17 | Op vakantie | RTL/BUX: abri-poster buiten | rekeningen lopen door als je weg bent | foto | bb_s17_vakantie |
| S18 | Zes keer fysio | BestBank: toestel in een kader | zorgnota fysiotherapie | blauw | bb_s18_fysio |
| S19 | Elk ritme | Stable: posterreeks van drie | maand, kwartaal, jaar | blauw/licht/blauw | bb_s19_ritme |
| S20 | Niet meer zoeken | Avon: premium 3D-object | bedrag en datum terugvinden | blauw | bb_s20_zoeken |

### S11 · Overgestapt
- **Tekst in beeld:** "Overgestapt in maart." · "Eindafrekening in mei." · kaartje · "Stuur door. Buddy onthoudt de datum."
- **Primaire tekst:** Overgestapt? De eindafrekening van je oude leverancier komt maanden later. Stuur hem door, dan staat de datum in je agenda.
- **Kop:** Overgestapt. De rekening komt later.
- **Landingspagina:** homepage

```xml
<prompt id="PM-172">
  <role>You are an art director making a clean, premium product-style Instagram ad for the Dutch brand BetaalBuddy.</role>
  <context>
    BetaalBuddy: you forward a bill by e-mail and the due date appears in your own calendar.
    Brand style, follow strictly: brand blue #013BFF, light #FAFBFF, soft blue #B6C7FF, mascot blue #0046E2.
    Headlines in Space Grotesk Medium (or a very similar geometric grotesk), tight letter spacing,
    line height 1.0, centered. UI cards: white, large rounded corners, soft shadow, a light grey circle on the
    left holding a small blue icon, black title, grey subtitle, small grey time on the right.
    Attached image 1 is the mascot Buddy (lowercase-b body, two tall oval eyes, no mouth, no arms).
    Attached image 2 is a BetaalBuddy ad: use it for typography and card style only, ignore its text.
  </context>
  <instructions>
    1. Background: light #FAFBFF with a very soft blue radial glow in the center.
    2. Top: headline in two lines, centered: "Overgestapt in maart." in near-black and "Eindafrekening in mei." in #013BFF.
    3. Center: one hero object, large and glossy, made of smooth #013BFF plastic with soft studio light: a wall
       power plug pulled halfway out of a white wall socket, its cable curling down. Realistic soft shadow.
    4. Buddy in #0046E2 with white eyes, matching attached image 1, peeks out from behind the socket on the right,
       only the top half of his body and his eyes visible.
    5. Overlapping the lower edge of the object: one white UI card. Title "Eindafrekening oude leverancier",
       subtitle "Betalen voor 14 mei", time "nu". Small calendar icon in the grey circle.
    6. Bottom center: a #013BFF pill button with white text "Stuur door. Buddy onthoudt de datum." and a white
       circle with a blue arrow at its left end.
  </instructions>
  <output_format>4:5 portrait, 1080×1350, photorealistic 3D product render combined with crisp flat UI and type.</output_format>
  <constraints>
    Render only the quoted text, spelled exactly. No logos or brand names of energy or telecom companies, no people.
    The card never hides Buddy's eyes. Lots of calm empty space.
  </constraints>
</prompt>
```

### S12 · Maandagochtend
- **Tekst in beeld:** "Maandagochtend." · "Je week staat al klaar." · agenda met drie rekeningen
- **Primaire tekst:** Maandagochtend, koffie, en je ziet meteen wat er deze week betaald moet worden. Gewoon in je eigen agenda.
- **Kop:** Je week staat al klaar.
- **Landingspagina:** homepage

```xml
<prompt id="PM-173">
  <role>You are a lifestyle photographer and designer making a calm, warm Instagram ad for the Dutch brand BetaalBuddy.</role>
  <context>
    BetaalBuddy: you forward a bill by e-mail and the due date appears in your own calendar.
    Brand style, follow strictly: brand blue #013BFF, light #FAFBFF, soft blue #B6C7FF, mascot blue #0046E2.
    Headlines in Space Grotesk Medium (or a very similar geometric grotesk), tight letter spacing,
    line height 1.0, centered.
    Attached image 1 is the mascot Buddy (lowercase-b body, two tall oval eyes, no mouth, no arms).
    Attached image 2 is a BetaalBuddy ad: use it for typography and card style only, ignore its text.
  </context>
  <instructions>
    1. Top 30 percent: flat light #FAFBFF area with the headline, centered, two lines:
       "Maandagochtend." in near-black and "Je week staat al klaar." in #013BFF.
    2. Lower 70 percent: an overhead photo of a light wooden kitchen table in soft morning daylight.
       Two hands (no face visible, neutral sleeves) hold a smartphone; next to it a white mug of coffee and a
       folded newspaper without readable text. The top edge of the photo fades softly into the light area.
    3. The phone screen shows a simple clean week calendar, Monday to Sunday, in a neutral white design
       without any app logo. Three events are blue blocks in #013BFF with white text:
       Tuesday "Zorgpremie", Thursday "Energie", Saturday "Gemeente". The other days are empty.
    4. A small Buddy in #0046E2 with white eyes, matching attached image 1, sits on the rim of the mug,
       looking at the phone.
    5. Bottom right corner, small: lowercase wordmark "betaalbuddy" in #013BFF.
  </instructions>
  <output_format>4:5 portrait, 1080×1350, natural photo look with crisp type, warm but clean colours.</output_format>
  <constraints>
    Render only the quoted text, spelled exactly. No face, no brand names or app logos on the phone, mug or paper.
    Phone screen text must be sharp and readable.
  </constraints>
</prompt>
```

### S13 · 14 dagen
- **Tekst in beeld:** "14" · "Veertien dagen. Welke dag is dat?" · kaartje "Betalen voor dinsdag 16 juni"
- **Primaire tekst:** Op de meeste facturen staat 14 dagen. Buddy zet de echte datum in je agenda, zodat je niet hoeft te rekenen.
- **Kop:** Veertien dagen. Welke dag is dat?
- **Landingspagina:** homepage

```xml
<prompt id="PM-174">
  <role>You are a 3D type designer making a bold, simple Instagram ad for the Dutch brand BetaalBuddy.</role>
  <context>
    BetaalBuddy: you forward a bill by e-mail and the due date appears in your own calendar.
    Brand style, follow strictly: brand blue #013BFF, light #FAFBFF, soft blue #B6C7FF, mascot blue #0046E2.
    Headlines in Space Grotesk Medium (or a very similar geometric grotesk), tight letter spacing,
    line height 1.0, centered. UI cards: white, large rounded corners, soft shadow, a light grey circle on the
    left holding a small blue icon, black title, grey subtitle, small grey time on the right.
    Attached image 1 is the mascot Buddy, here white body with blue eyes on blue.
    Attached image 2 is a BetaalBuddy ad: use it for typography and card style only, ignore its text.
  </context>
  <instructions>
    1. Background: solid brand blue #013BFF.
    2. Top: headline, centered, two lines, white: "Veertien dagen." and "Welke dag is dat?" with the second
       line in soft blue #B6C7FF.
    3. Center: the number "14" as huge, chunky 3D numerals in glossy white and #B6C7FF, slightly rotated,
       with soft studio light and a subtle shadow on the blue background. They fill about half the width.
    4. White Buddy with #013BFF eyes, matching attached image 1, sits on top of the "1", legs over the edge.
    5. Below the numerals: one white UI card. Title "Factuur", subtitle "Betalen voor dinsdag 16 juni",
       time "nu". Calendar icon in the grey circle.
    6. Bottom center: lowercase wordmark "betaalbuddy" with "betaal" in #B6C7FF and "buddy" in white.
  </instructions>
  <output_format>4:5 portrait, 1080×1350, glossy 3D numerals with crisp flat UI and type.</output_format>
  <constraints>
    Render only the quoted text, spelled exactly. Exactly one number "14", no other digits floating around.
    No other logos or brand names, no people.
  </constraints>
</prompt>
```

### S14 · De klus is klaar
- **Tekst in beeld:** "De kraan is gemaakt." · "De factuur komt nog." · dossier met tabs "DE KLUS" / "DE FACTUUR" / "DE DATUM"
- **Primaire tekst:** De loodgieter is weg, de factuur komt een week later per mail. Stuur hem door en vergeet hem gerust.
- **Kop:** De klus is klaar. De factuur komt nog.
- **Landingspagina:** homepage

```xml
<prompt id="PM-175">
  <role>You are an editorial designer making a tidy, document-style Instagram ad for the Dutch brand BetaalBuddy.</role>
  <context>
    BetaalBuddy: you forward a bill by e-mail and the due date appears in your own calendar.
    Brand style, follow strictly: brand blue #013BFF, light #FAFBFF, soft blue #B6C7FF, mascot blue #0046E2.
    Headlines in Space Grotesk Medium (or a very similar geometric grotesk), tight letter spacing,
    line height 1.0, centered. UI cards: white, large rounded corners, soft shadow.
    Attached image 1 is the mascot Buddy (lowercase-b body, two tall oval eyes, no mouth, no arms).
    Attached image 2 is a BetaalBuddy ad: use it for typography and card style only, ignore its text.
  </context>
  <instructions>
    1. Background: light #FAFBFF.
    2. Top: headline, centered, two lines: "De kraan is gemaakt." in near-black and "De factuur komt nog." in #013BFF.
    3. Center: three white rounded cards stacked like folders in a file, each slightly lower and offset to the right,
       each with a small tab on top in a different shade: tab 1 #B6C7FF with "DE KLUS", tab 2 #2459FD with white
       "DE FACTUUR", tab 3 #013BFF with white "DE DATUM".
       Card 1 shows a small glossy blue 3D wrench and the line "Kraan vervangen, dinsdag".
       Card 2 shows a small envelope icon and the line "Factuur volgt per mail".
       Card 3, in front, shows a calendar icon, the line "Betalen voor 3 april" and the amount "€ 186,50".
    4. Buddy in #0046E2 with white eyes, matching attached image 1, stands on the right edge of card 3,
       looking at the date.
    5. Bottom center: a #013BFF pill button with white text "Stuur door, Buddy onthoudt het" and a white circle with
       a blue arrow at its left end.
  </instructions>
  <output_format>4:5 portrait, 1080×1350, crisp flat design with small soft 3D accents.</output_format>
  <constraints>
    Render only the quoted text, spelled exactly. No company names, no logos, no people. Tabs fully readable.
  </constraints>
</prompt>
```

### S15 · Je rekeningenjaar
- **Tekst in beeld:** "BEWAAR DEZE" · "Jouw rekeningenjaar." · 12 maandvakjes · "Of laat Buddy het onthouden."
- **Primaire tekst:** Van zorgpremie tot jaarafrekening: zo ziet een rekeningenjaar eruit. Bewaar hem, of laat Buddy de datums onthouden.
- **Kop:** Je rekeningenjaar op één pagina.
- **Landingspagina:** homepage
- **Let op:** dit is een voorbeeldjaar, de maanden verschillen per gemeente en leverancier. Zo staat het er ook ("bij de meeste mensen").

```xml
<prompt id="PM-176">
  <role>You are an information designer making a save-worthy, very readable Instagram post for the Dutch brand BetaalBuddy.</role>
  <context>
    BetaalBuddy: you forward a bill by e-mail and the due date appears in your own calendar.
    Brand style, follow strictly: brand blue #013BFF, light #FAFBFF, soft blue #B6C7FF, mascot blue #0046E2.
    Headlines in Space Grotesk Medium (or a very similar geometric grotesk), tight letter spacing,
    line height 1.0, centered. Small text in a clean sans serif.
    Attached image 1 is the mascot Buddy (lowercase-b body, two tall oval eyes, no mouth, no arms).
    Attached image 2 is a BetaalBuddy ad: use it for typography style only, ignore its text.
  </context>
  <instructions>
    1. Background: light #FAFBFF.
    2. Top center: a thin #013BFF outlined pill with small capitals "BEWAAR DEZE".
    3. Headline, centered: "Jouw rekeningenjaar." in near-black, with a small grey line below:
       "zo gaat het bij de meeste mensen".
    4. Below: a grid of 12 white rounded tiles, 3 columns by 4 rows, soft shadow. Each tile has the month in
       small #013BFF capitals and one short line in near-black:
       "JAN" "Zorgpremie", "FEB" "Gemeente", "MRT" "Waterschap", "APR" "Inboedel", "MEI" "Belastingdienst",
       "JUN" "Vakantie", "JUL" "Wegenbelasting", "AUG" "Contributie", "SEP" "Schoolspullen", "OKT" "Tandarts",
       "NOV" "Energie", "DEC" "Jaarafrekening".
       The tiles for FEB, MEI and OKT are filled #013BFF with white text, to show variety.
    5. Bottom center: Buddy in #0046E2 with white eyes, matching attached image 1, next to the line
       "Of laat Buddy het onthouden." in #013BFF.
  </instructions>
  <output_format>4:5 portrait, 1080×1350, clean flat infographic, high legibility on a phone.</output_format>
  <constraints>
    Render only the quoted text, spelled exactly, every month exactly once. No logos or brand names, no people,
    no icons that crowd the text.
  </constraints>
</prompt>
```

### S16 · Vriend mee (warm, alleen klanten)
- **Tekst in beeld:** chatbubbels "Ik vergeet ze echt altijd" / "Stuur ze naar Buddy" / "Werkt dat?" / "Staat in je agenda." · "Vriend mee? Jullie allebei een maand." · kleine regel "Na de eerste betaalde maand van je vriend."
- **Primaire tekst:** Ken je iemand die rekeningen ook vergeet? Neem een vriend mee, dan krijgen jullie allebei een maand.
- **Kop:** Vriend mee. Jullie allebei een maand.
- **Landingspagina:** in-app/klantmail (niet naar /vrienden/ linken, die geeft nog een fout)

```xml
<prompt id="PM-177">
  <role>You are a designer making a friendly, conversational Instagram ad for the Dutch brand BetaalBuddy.</role>
  <context>
    BetaalBuddy: you forward a bill by e-mail and the due date appears in your own calendar.
    Brand style, follow strictly: brand blue #013BFF, light #FAFBFF, soft blue #B6C7FF, mascot blue #0046E2,
    blue mid #2459FD. Headlines in Space Grotesk Medium (or a very similar geometric grotesk), tight letter
    spacing, line height 1.0, centered.
    Attached image 1 is the mascot Buddy, here white body with blue eyes on blue.
    Attached image 2 is a BetaalBuddy ad: use it for typography style only, ignore its text.
  </context>
  <instructions>
    1. Background: solid brand blue #013BFF.
    2. Upper two thirds: four large rounded chat bubbles, alternating left and right, like a chat between two
       friends, without any app interface, names or avatars:
       left, white bubble, black text: "Ik vergeet ze echt altijd"
       right, #B6C7FF bubble, #013BFF text: "Stuur ze naar Buddy"
       left, white bubble, black text: "Werkt dat?"
       right, #B6C7FF bubble, #013BFF text: "Staat in je agenda."
       The bubbles float slightly in 3D with soft shadows on the blue.
    3. White Buddy with #013BFF eyes, matching attached image 1, peeks over the top of the last bubble.
    4. Lower third: headline, centered, white, two lines: "Vriend mee?" and "Jullie allebei een maand."
       with the second line in #B6C7FF.
    5. Under the headline, small white text: "Na de eerste betaalde maand van je vriend."
    6. Bottom center: lowercase wordmark "betaalbuddy" with "betaal" in #B6C7FF and "buddy" in white.
  </instructions>
  <output_format>4:5 portrait, 1080×1350, crisp flat design with soft 3D depth on the bubbles.</output_format>
  <constraints>
    Render only the quoted text, spelled exactly. No messaging-app logos, interface elements or names, no people.
  </constraints>
</prompt>
```

### S17 · Op vakantie
- **Tekst in beeld (op de abri-poster):** "Jij bent weg." · "Je rekeningen niet." · kaartje · "betaalbuddy"
- **Primaire tekst:** Op vakantie komen er gewoon rekeningen binnen. Stuur ze door vanaf je ligbed, de datum staat dan in je agenda.
- **Kop:** Jij bent weg. Je rekeningen niet.
- **Landingspagina:** homepage · seizoen: juni/juli

```xml
<prompt id="PM-178">
  <role>You are an advertising photographer creating a realistic out-of-home poster mock-up for the Dutch brand BetaalBuddy.</role>
  <context>
    BetaalBuddy: you forward a bill by e-mail and the due date appears in your own calendar.
    Brand style, follow strictly: brand blue #013BFF, light #FAFBFF, soft blue #B6C7FF, mascot blue #0046E2.
    Headlines in Space Grotesk Medium (or a very similar geometric grotesk), tight letter spacing,
    line height 1.0, centered. UI card: white, large rounded corners, soft shadow, a light grey circle on the
    left holding a small blue icon, black title, grey subtitle, small grey time on the right.
    Attached image 1 is the mascot Buddy, here white body with blue eyes on blue.
    Attached image 2 is a BetaalBuddy ad: use it for typography and card style only, ignore its text.
  </context>
  <instructions>
    1. Scene: a sunny seaside boulevard in summer, late afternoon light. Sand, a low wall, a few blurred
       beach umbrellas in the distance, blue sky. Eye-level camera, shallow depth of field.
    2. In the center, a glass bus-stop poster case (abri) with a backlit portrait poster, filling about
       60 percent of the frame, slightly angled.
    3. The poster: solid #013BFF background. Headline in white, two lines: "Jij bent weg." and
       "Je rekeningen niet." with the second line in #B6C7FF. Below it one white UI card:
       title "Zorgnota", subtitle "Betalen voor 24 juli", time "nu". At the bottom of the poster a white
       Buddy with blue eyes, matching attached image 1, wearing small dark sunglasses, and the lowercase
       wordmark "betaalbuddy" with "betaal" in #B6C7FF and "buddy" in white.
    4. Subtle realistic reflections of the sea on the glass of the case, without hiding the text.
  </instructions>
  <output_format>4:5 portrait, 1080×1350, photorealistic street photography with a perfectly sharp poster.</output_format>
  <constraints>
    Render only the quoted text, spelled exactly. No other ads, logos, brand names or readable signs in the scene.
    No recognisable faces; people in the background only as soft blurred shapes, or none.
  </constraints>
</prompt>
```

### S18 · Zes keer fysio
- **Tekst in beeld:** "Zes keer fysio." · "Eén nota." · telefoon in kader met kaartje "Nota fysiotherapie"
- **Primaire tekst:** Zes behandelingen, één nota, een paar weken later. Stuur hem door en de vervaldatum staat in je agenda.
- **Kop:** Zes keer fysio. Eén nota.
- **Landingspagina:** homepage (zorgnota's)

```xml
<prompt id="PM-179">
  <role>You are a designer making a calm, trustworthy Instagram ad for the Dutch brand BetaalBuddy.</role>
  <context>
    BetaalBuddy: you forward a bill by e-mail and the due date appears in your own calendar.
    Brand style, follow strictly: brand blue #013BFF, light #FAFBFF, soft blue #B6C7FF, mascot blue #0046E2.
    Headlines in Space Grotesk Medium (or a very similar geometric grotesk), tight letter spacing,
    line height 1.0, centered. UI cards: white, large rounded corners, soft shadow, a light grey circle on the
    left holding a small blue icon, black title, grey subtitle, small grey time on the right.
    Attached image 1 is the mascot Buddy, here white body with blue eyes on blue.
    Attached image 2 is a BetaalBuddy ad: use it for typography and card style only, ignore its text.
  </context>
  <instructions>
    1. Background: solid brand blue #013BFF.
    2. Top: headline, centered, white, two lines: "Zes keer fysio." and "Eén nota." with the second line in #B6C7FF.
    3. Center: a large rounded rectangle frame in #B6C7FF, like a picture frame with thick soft edges.
       Inside the frame a modern smartphone, front view, slightly tilted, realistic, without any brand.
    4. On the phone screen: a light #FAFBFF screen with a row of six small grey ticks labelled
       "1" "2" "3" "4" "5" "6" at the top, and below it one white UI card: title "Nota fysiotherapie",
       subtitle "6 behandelingen · betalen voor 2 mei", time "nu". Medical cross icon in the grey circle.
    5. White Buddy with #013BFF eyes, matching attached image 1, sits on the top edge of the frame,
       looking down at the phone.
    6. Bottom center: lowercase wordmark "betaalbuddy" with "betaal" in #B6C7FF and "buddy" in white.
  </instructions>
  <output_format>4:5 portrait, 1080×1350, clean product render of the phone with crisp UI and type.</output_format>
  <constraints>
    Render only the quoted text, spelled exactly. No practice names, no insurer or phone brands, no people,
    no amounts on screen.
  </constraints>
</prompt>
```

### S19 · Elk ritme
- **Tekst in beeld:** drie posters "Elke maand." / "Elk kwartaal." / "Eén keer per jaar." · "Buddy zet ze op de juiste dag."
- **Primaire tekst:** Maandelijks, per kwartaal of één keer per jaar: elke rekening die je doorstuurt, staat op de juiste dag in je agenda.
- **Kop:** Elk ritme op de juiste dag.
- **Landingspagina:** homepage · ook als carrousel van drie (één poster per kaart)

```xml
<prompt id="PM-180">
  <role>You are a poster designer creating a series of three matching posters for the Dutch brand BetaalBuddy, shown together.</role>
  <context>
    BetaalBuddy: you forward a bill by e-mail and the due date appears in your own calendar.
    Brand style, follow strictly: brand blue #013BFF, light #FAFBFF, soft blue #B6C7FF, mascot blue #0046E2.
    Headlines in Space Grotesk Medium (or a very similar geometric grotesk), tight letter spacing,
    line height 1.0, centered.
    Attached image 1 is the mascot Buddy (lowercase-b body, two tall oval eyes, no mouth, no arms).
    Attached image 2 is a BetaalBuddy ad: use it for typography style only, ignore its text.
  </context>
  <instructions>
    1. Scene: three tall portrait posters hanging side by side on a smooth light grey wall, evenly spaced,
       soft gallery light from above, subtle shadows. Camera straight on.
    2. Poster 1: background #013BFF. White headline "Elke maand." Below it a small glossy 3D calendar page
       in white with one date circled in #B6C7FF. White Buddy with blue eyes at the bottom.
    3. Poster 2: background #FAFBFF. Near-black headline "Elk kwartaal." Below it four small glossy 3D calendar
       pages in #B6C7FF in a row, the first one circled in #013BFF. Buddy in #0046E2 with white eyes at the bottom.
    4. Poster 3: background #013BFF. White headline "Eén keer per jaar." Below it one large glossy 3D calendar
       page in white with a single date circled in #B6C7FF. White Buddy with blue eyes at the bottom.
    5. Under the three posters, on the wall, one line in #013BFF: "Buddy zet ze op de juiste dag."
  </instructions>
  <output_format>4:5 portrait, 1080×1350, photorealistic gallery mock-up with perfectly sharp poster type.</output_format>
  <constraints>
    Render only the quoted text, spelled exactly. No numbers or month names on the calendar pages.
    No other logos or brand names, no people.
  </constraints>
</prompt>
```

### S20 · Niet meer zoeken
- **Tekst in beeld:** "Waar was die factuur ook alweer?" · "In je agenda. Op de dag zelf." · kaartje met bedrag en datum
- **Primaire tekst:** Waar was die factuur ook alweer? Buddy zet bedrag en datum in je agenda, dus je hoeft niet meer te zoeken.
- **Kop:** Niet meer zoeken in je mail.
- **Landingspagina:** homepage

```xml
<prompt id="PM-181">
  <role>You are a premium 3D art director making a luxurious, minimal Instagram ad for the Dutch brand BetaalBuddy.</role>
  <context>
    BetaalBuddy: you forward a bill by e-mail and the due date appears in your own calendar.
    Brand style, follow strictly: brand blue #013BFF, light #FAFBFF, soft blue #B6C7FF, mascot blue #0046E2.
    Headlines in Space Grotesk Medium (or a very similar geometric grotesk), tight letter spacing,
    line height 1.0, centered. UI card: white, large rounded corners, soft shadow, a light grey circle on the
    left holding a small blue icon, black title, grey subtitle, small grey time on the right.
    Attached image 1 is the mascot Buddy, here white body with blue eyes on blue.
    Attached image 2 is a BetaalBuddy ad: use it for typography and card style only, ignore its text.
  </context>
  <instructions>
    1. Background: deep brand blue #013BFF with a soft darker vignette and a gentle spotlight in the center.
    2. Top: headline, centered, white, two lines: "Waar was die factuur" and "ook alweer?".
    3. Center: a large, glossy magnifying glass made of polished white ceramic and clear glass, lying at an angle
       on an invisible floor, with a soft reflection beneath it. Through the lens, slightly magnified, one white
       UI card: title "Waterschapsbelasting", subtitle "€ 142,80 · betalen voor 31 maart", time "nu".
    4. White Buddy with #013BFF eyes, matching attached image 1, leans against the handle of the magnifying glass.
    5. Below the object: one line in #B6C7FF: "In je agenda. Op de dag zelf."
    6. Bottom center: lowercase wordmark "betaalbuddy" with "betaal" in #B6C7FF and "buddy" in white.
  </instructions>
  <output_format>4:5 portrait, 1080×1350, high-end 3D render, soft studio lighting, crisp type and UI.</output_format>
  <constraints>
    Render only the quoted text, spelled exactly. No other logos or brand names, no people, no extra cards.
  </constraints>
</prompt>
```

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
5. Er kwamen 10 van de 15 voorbeelden binnen. S11 t/m S20 gebruiken dezelfde tien technieken opnieuw.
6. **Besluiten van 13 december:** S8 richt zich op ouders, die zijn geen doelgroep meer: S8 vervalt.
   S5 raakt aan "hoofd dat anders werkt": alleen organisch in ik-vorm, niet als advertentie.
   S1 lijkt op het storyboard "De tandarts in oktober": kies er één.
7. **S16:** vriendenprogramma alleen voor bestaande klanten. Niet naar /vrienden/ linken zolang die een fout geeft.
8. **S15:** voorbeeldjaar, maanden verschillen per gemeente en leverancier. Daarom de regel "bij de meeste mensen".
9. **S19:** Buddy zet elke doorgestuurde rekening op de juiste dag; hij herhaalt niet vanzelf. Kopij zegt daarom "die je doorstuurt".
