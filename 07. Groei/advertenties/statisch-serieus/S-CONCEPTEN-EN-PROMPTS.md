# Serieuze statische ads: reeks S (S1 t/m S10)

Stand: 10 december 2026. Een nieuwe stijl naast de animatievideo's: rustiger, volwassener, zoals fintech-merken
adverteren. Elk concept komt van één van de 10 voorbeelden die Rick verzamelde (Pinterest, Facebook, Instagram,
RTL Nieuws). Eén concept per voorbeeld, elk met een eigen USP, zodat je per `utm_content` ziet welke
boodschap én welke beeldstijl klanten oplevert.

Doelgroep: consumenten (de koude en warme campagne uit `CAMPAGNEPLAN-2026-12-tot-2028.md`).
Beelden: prompts voor **Nano Banana Pro** (Gemini 3 Pro Image), gemaakt met prompt-wizard (PM-152 t/m PM-161).

## Inhoud
1. Overzicht: voorbeeld → concept → USP
2. Zo gebruik je de prompts
3. De tien concepten met copy en prompt
4. Testplan
5. Open punten

---

## 1. Overzicht

| # | Titel | Voorbeeld (wat we lenen) | USP | Vorm | Plek |
|---|---|---|---|---|---|
| S1 | Volgens onze berekening | Elits Media: blauwe rekenmachine met tekst op het display, mascotte die over de rand kijkt | `prijs` | Eén object, één zin | Koud |
| S2 | Dit komt er elke maand | The Organized Creator: klei-objecten, kaartjes met chips, "save this" | `doelgroep` (net op jezelf) | Lijstje om te bewaren (carrousel) | Koud |
| S3 | Privacydossier #0001 | SafeWater: dossierkaart met tabbladen op een fotocollage, markeerstift | `inzage` | Dossier in vijf tabbladen (carrousel) | Warm |
| S4 | Geen AI | BUX: zwart vlak, reuzengroot 3D-getal dat in de diepte wegloopt | `geen-ai` | Mythe tegenover feit | Koud |
| S5 | Waar stond die rekening ook alweer? | Tikkie: vlakke merkkleur, vraag als kop, bolletjes met spullen rond een telefoon | `overzicht` | Vraag en antwoord | Koud |
| S6 | Abri in de stad | RTL/BUX: poster in een Nederlandse straat, mensen lopen langs | `geen-app` | Straatfoto, merk "groot" | Koud |
| S7 | Rust in je rekeningen | Auren: lifestyleportret met zwevende chips | `agenda` (rust, zelf kiezen) | Portret met drie stappen als chips | Koud |
| S8 | Alleen wat jij doorstuurt | BestBank: persoon in een gekleurd kader, meldingen die over de rand steken | `geen-koppeling` | Persoon plus twee feiten | Koud |
| S9 | Drie posters in de metro | Stable: reeks posters in een station | `geen-app` + `geen-ai` + `geen-koppeling` | Drieluik | Koud of warm |
| S10 | Gewoon geregeld | Avon: zilver, metalen kop, telefoon met zwevende 3D-munten | `agenda` (zo werkt het) | Productshot | Warm |

Rick sprak van 15 voorbeelden, maar er kwamen er 10 binnen. Stuur je de andere vijf nog, dan worden dat S11 t/m S15.

---

## 2. Zo gebruik je de prompts

1. **Model:** Nano Banana Pro (in de Gemini-app "Afbeeldingen maken" met *Thinking*, of in AI Studio). Pro zet tekst
   veel beter neer dan de gewone Nano Banana. Kies vooraf de beeldverhouding **4:5**.
2. **Referentiebeelden:** sleep bij elke prompt waarin Buddy voorkomt `01. Logo/PNG/BbMascotimg.png` mee.
   Zo houdt het model Buddy's vorm vast (b-vorm, twee ogen, geen mond, geen armen).
3. **Prompt plakken.** De prompts zijn in het Engels geschreven, omdat het model dan het best stuurt. De tekst die
   in beeld komt staat tussen aanhalingstekens en is Nederlands.
4. **Tekst checken, letter voor letter.** Klopt er iets niet, vraag dan in hetzelfde gesprek:
   `Change the text "…" to exactly "…". Keep everything else identical.`
   Lukt de kop na twee keer niet, laat hem weg (`leave the headline area empty`) en zet hem in Canva of Figma
   in Space Grotesk.
5. **Logo:** het model typt "betaalbuddy" als gewone tekst. Vervang dat in Canva door het echte woordmerk als
   het niet strak genoeg is.
6. **Stories en Reels (9:16):** genereer opnieuw in 9:16 met de zin
   `Keep the top 14% and bottom 20% free of text and important details.` erbij (veilige zones).
7. **Copy checken** voordat het live gaat:
   `python3 .claude/skills/instagram-reel-ad/scripts/check_copy.py <bestand met je caption>`.

---

## 3. De concepten

### S1 · Volgens onze berekening

**USP:** `prijs` · **Voorbeeld:** Elits Media (rekenmachine) · **utm_content:** `bb_s1_rekenmachine` · **Landingspagina:** aanmaning en incassokosten

**Waarom het werkt:** één herkenbaar object in jullie eigen blauw, een zin die afmaakt wat de kop begint en een
mascotte die stiekem meekijkt. Je leest het in een seconde. Het voorbeeld gebruikt toevallig bijna precies
BetaalBuddy-blauw.

| Veld | Tekst |
|---|---|
| In beeld | "Volgens onze berekening heb je nodig..." · display: "een seintje op tijd" |
| Primaire tekst | Een vergeten rekening kan zo uitlopen op €40 incassokosten. Buddy zet hem voor €3,49 per maand in je agenda. |
| Kop (≤40) | €3,49 per maand. Op tijd betalen. |
| Knop | Meer informatie |

```xml
<prompt id="PM-152">
  <role>
    You are a senior art director and 3D product photographer creating a premium, minimal fintech
    social media ad.
  </role>
  <context>
    Brand: BetaalBuddy, a Dutch service that reminds people to pay their bills on time.
    Brand blue #013BFF, mascot blue #0046E2, light background #FAFBFF.
    The attached image is the mascot "Buddy": a rounded body shaped like a lowercase letter b,
    two white oval eyes with blue pupils, no mouth, no arms, no legs.
    Style: hyper-real studio product shot, bold headline above, a lot of white space.
  </context>
  <instructions>
    1. Background: seamless off-white #FAFBFF, soft studio light from the top left, gentle contact shadow.
    2. Headline in the top quarter, centered, on two lines, bold geometric sans-serif with tight letter
       spacing. Line 1 in near-black #0A0F2C: "Volgens onze berekening". Line 2: "heb je nodig..." in #013BFF.
    3. Hero object: an oversized retro pocket calculator in matte soft-touch plastic, color #013BFF,
       rounded corners. It fills the lower 60% of the image and is cropped by the bottom and right edges.
       Shot straight on with a slight downward angle.
    4. Top left of the calculator: small white lowercase text "betaalbuddy". Top right: a dark solar strip.
    5. LCD display: pale grey-green, visible pixel grid, black dot-matrix text: "een seintje op tijd".
    6. Two visible rows of chunky blue keys with white labels. Row 1: "MC" "MR" "M-" "M+" "€".
       Row 2: "AC" "1" "2" "+" "÷".
    7. Buddy peeks over the top right edge of the calculator: only the top of the head and the eyes are
       visible, eyes looking down at the display. Match the attached mascot exactly, rendered as soft
       matte vinyl in #0046E2 with white eyes.
  </instructions>
  <output_format>4:5 portrait (1080×1350), photoreal 3D product render, sharp focus, clean.</output_format>
  <constraints>
    Render only the quoted text, spelled exactly as written. No other logos or brand names, no people,
    no hands, no watermark. Keep a wide margin around the headline.
  </constraints>
</prompt>
```

**Notes**
- Genummerde instructies van boven naar beneden: het model zet zo kop, object en mascotte op de goede plek.
- Buddy alleen "ogen boven de rand": een hele mascotte trekt de aandacht weg van het display, en daar staat de boodschap.
- Variant voor de test: display "€3,49 per maand" en primaire tekst over de aanmaning.

---

### S2 · Dit komt er elke maand

**USP:** `doelgroep` (net op jezelf) · **Voorbeeld:** The Organized Creator ("if ur 23 & broke") · **utm_content:** `bb_s2_lijstje` · **Landingspagina:** net op jezelf wonen

**Waarom het werkt:** het voelt als nuttige info, niet als reclame. Mensen bewaren zo'n post, en bewaren is een
sterk signaal voor Meta. Klei-objecten zijn rustig en volwassen.

| Veld | Tekst |
|---|---|
| In beeld (dia 1) | "eerste eigen huis? dit komt er elke maand" · kaartjes HUUR / ZORGVERZEKERING / ENERGIE |
| Dia 2 | Telefoon en internet · Inboedelverzekering · Water |
| Dia 3 | Gemeentelijke belastingen · Waterschap · Jaarafrekening energie |
| Dia 4 | "Stuur ze door. Buddy zet de vervaldatum in je agenda." + Buddy |
| Primaire tekst | Eén huurcontract en ineens heb je zeven afzenders, elk met een eigen datum. Stuur ze door, Buddy onthoudt ze. |
| Kop (≤40) | Net op jezelf? Bewaar dit lijstje. |
| Knop | Meer informatie |

```xml
<prompt id="PM-153">
  <role>
    You are an editorial designer and 3D clay artist making a calm, save-worthy Instagram post about
    personal finance for young adults.
  </role>
  <context>
    Brand: BetaalBuddy (Dutch bill reminder service). Accent colors: soft blue #B6C7FF and
    blue #013BFF. The attached image is the mascot "Buddy":
    a rounded lowercase-b body, two white oval eyes with blue pupils, no mouth, no arms.
  </context>
  <instructions>
    1. Background: warm off-white paper (#F4F1EA) with a subtle matte texture, soft daylight from the top left.
    2. Top center: a thin outlined pill label in small caps: "GELDCHECK · NET OP JEZELF".
    3. Headline, centered, very large, heavy sans-serif, lowercase, near-black, two lines:
       "eerste eigen huis?" / "dit komt er elke maand".
    4. Below the headline: three stacked white rounded cards with soft shadows, slightly overlapping.
       Each card has a small soft-blue chip with white text and one line of dark text:
       Card 1 chip "HUUR", text "vaste dag, vaste prijs".
       Card 2 chip "ZORGVERZEKERING", text "elke maand, ook als je niet ziek bent".
       Card 3 chip "ENERGIE", text "termijnbedrag plus jaarafrekening".
    5. Floating matte clay objects around the text, with soft shadows: top left a small clay house with a
       key in soft blue; top right a melting clay calendar page in off-white; left a bent clay envelope;
       right two muted gold clay coins.
    6. Sitting on the top edge of card 1: a small clay version of Buddy in #0046E2 with white eyes,
       matching the attached mascot.
    7. Bottom center: a black pill with white text: "Bewaar dit voor later → betaalbuddy.nl".
  </instructions>
  <output_format>4:5 portrait (1080×1350), soft 3D clay render, editorial and calm.</output_format>
  <constraints>
    Render only the quoted text, spelled exactly. No other logos or brand names, no people.
    Keep the cards readable: no objects overlapping the card text.
  </constraints>
</prompt>
```

**Notes**
- De kaarttekst is bewust kort. Hoe langer een regel, hoe vaker het model er een letter in verhaspelt.
- Voor dia 2 en 3: dezelfde prompt, stap 3 en 4 vervangen door de nieuwe kaartjes. Zo blijft de carrousel één geheel.
- Er staat geen statistiek in de pil bovenaan (het voorbeeld had "63% of GenZ…"): een getal zonder bron mag niet.

---

### S3 · Privacydossier #0001

**USP:** `inzage` · **Voorbeeld:** SafeWater "Financial Audit" · **utm_content:** `bb_s3_dossier` · **Landingspagina:** privacy zonder mailboxkoppeling

**Waarom het werkt:** een dossier met tabbladen voelt grondig en eerlijk. Wie twijfelt ("wat doen ze met mijn
mail?") krijgt een feitelijk antwoord, verdeeld over vijf dia's. Goed voor warm publiek dat de site al zag.

| Dia | Tekst |
|---|---|
| 1 (beeld) | PRIVACYDOSSIER · "Wat Buddy van je leest." · markeerstift: "Bedrag, vervaldatum, betaallink en kenmerk." · "Zo zit het →" · DOSSIER #0001 |
| 2 WAT | Buddy leest alleen de rekening die jij doorstuurt. Met vaste regels, zonder AI. |
| 3 HOE LANG | Bewaard tot 14 dagen na de vervaldatum. Daarna wordt het verwijderd. |
| 4 INZIEN | Mail gegevens@ en je ziet precies wat er van je bewaard is. |
| 5 STOPPEN | Mail stop@ en je laat alles verwijderen. |
| Primaire tekst | Geen mailboxkoppeling, geen bankkoppeling. Buddy ziet alleen wat jij doorstuurt, en jij ziet precies wat er bewaard is. |
| Kop (≤40) | Wat Buddy van je leest |
| Knop | Meer informatie |

```xml
<prompt id="PM-154">
  <role>
    You are an editorial art director designing a serious, trustworthy "case file" style social post
    for a Dutch fintech brand.
  </role>
  <context>
    Brand: BetaalBuddy, a Dutch bill reminder service. The post explains plainly what data the
    service reads. Tone: calm, factual, premium. Brand blue #013BFF, navy text #0B1F4D,
    highlighter yellow #FFCE31.
  </context>
  <instructions>
    1. Background: a 2×2 photo collage filling the frame, warm and moody editorial photography,
       slightly desaturated: (a) opened paper letters and envelopes on a wooden kitchen table;
       (b) brick Dutch canal houses at dusk; (c) a hand holding a smartphone above a coffee cup;
       (d) a doormat with a few envelopes on it. No readable text on any letter or screen.
    2. On top, slightly left of center: a large cream (#F7F5EE) document card with rounded corners
       and a soft shadow, covering about 70% of the frame.
    3. On the right edge of the card: four file tabs with vertical small-caps navy text, top to
       bottom: "WAT", "HOE LANG", "INZIEN", "STOPPEN".
    4. Card content, left aligned, navy #0B1F4D:
       small caps label at the top: "PRIVACYDOSSIER";
       large bold headline on two lines: "Wat Buddy" / "van je leest." with "leest." in bold italic;
       a line marked with a yellow highlighter stroke behind it: "Bedrag, vervaldatum, betaallink en kenmerk.";
       below it in italic with a thin arrow: "Zo zit het →";
       bottom left in small italic: "DOSSIER #0001".
  </instructions>
  <output_format>4:5 portrait (1080×1350), photographic collage with a crisp graphic card on top.</output_format>
  <constraints>
    Render only the quoted text, spelled exactly. No logos or brand names anywhere, including in the
    photos. No faces in the photos.
  </constraints>
</prompt>
```

**Notes**
- De kop zegt "leest", niet "bewaart": wat Buddy leest staat vast, maar de volledige lijst van wat er bewaard wordt (ook je e-mailadres) is nog niet bevestigd. Zie de open punten.
- Dia 2 t/m 5: zelfde kaart, het actieve tabblad uitgelicht in blauw #013BFF, tekst uit de tabel. Geen collage nodig, effen crème mag.
- "Zonder AI" op dia 2 is toegestaan ("geen AI" is een bevestigd feit).

---

### S4 · Geen AI

**USP:** `geen-ai` · **Voorbeeld:** BUX "€50 startbonus" · **utm_content:** `bb_s4_geenai` · **Landingspagina:** privacy zonder mailboxkoppeling

**Waarom het werkt:** iedereen adverteert nu met AI. Jullie juist niet, en dat is voor wie zijn mail niet aan
een AI geeft precies het argument. Zwart met één gigantisch 3D-woord valt op tussen al het lichte in de feed.

| Veld | Tekst |
|---|---|
| In beeld | "Je rekening gelezen. Met vaste regels." · 3D: "GEEN AI" · onder: "Er gaat geen AI over je mail." |
| Primaire tekst | Buddy leest je doorgestuurde rekening met vaste, standaard regels. Er gaat geen AI-model over je mail. |
| Kop (≤40) | Geen AI. Gewoon vaste regels. |
| Knop | Meer informatie |

```xml
<prompt id="PM-155">
  <role>
    You are a motion-graphics and 3D typography designer creating a bold, high-contrast still for a
    fintech ad.
  </role>
  <context>
    Brand: BetaalBuddy, a Dutch bill reminder service whose selling point here is that it reads bills
    with fixed rules instead of artificial intelligence. Brand blue #013BFF, soft blue #B6C7FF.
  </context>
  <instructions>
    1. Background: pure black, no texture.
    2. Top area, centered: small white lowercase text "betaalbuddy" in a geometric sans-serif.
    3. Below it, centered, bold white sans-serif headline on two lines: "Je rekening gelezen." /
       "Met vaste regels."
    4. Center of the image: the words "GEEN AI" as giant 3D extruded letters. Front faces glossy
       #013BFF; the extrusion runs deep down and back like tall columns, shading from #013BFF to
       black so the letters seem to rise out of darkness. Slight perspective tilt, studio rim light.
    5. Running diagonally across the left side of the 3D letters, in smaller white 3D extruded
       capitals: "VASTE REGELS".
    6. Lower area, centered, regular white text in two short lines over the fading extrusion:
       "Er gaat geen AI" / "over je mail."
  </instructions>
  <output_format>4:5 portrait (1080×1350), crisp 3D typographic render, high contrast.</output_format>
  <constraints>
    Render only the quoted text, spelled exactly. No robots, circuit patterns or other technology
    clichés. No other logos or brand names.
  </constraints>
</prompt>
```

**Notes**
- Expliciet "no robots, circuit patterns": anders gaat het model bij het woord AI juist techbeelden toevoegen.
- Wil je het nog strakker, laat dan stap 5 weg. Eén 3D-woord leest sneller dan twee.

---

### S5 · Waar stond die rekening ook alweer?

**USP:** `overzicht` · **Voorbeeld:** Tikkie "Cashen op je boodschappen?" · **utm_content:** `bb_s5_overzicht` · **Landingspagina:** homepage (geen eigen instappagina)

**Waarom het werkt:** vlak, vrolijk maar rustig. De vraag als kop is herkenbaar, de bolletjes laten de
rommel zien en de telefoon het antwoord. Het lijkt op wat mensen van hun bank-app gewend zijn.

| Veld | Tekst |
|---|---|
| In beeld | "Waar stond die rekening ook alweer?" · "Al je rekeningen in één overzicht." · mail "Je weekoverzicht" met drie regels |
| Primaire tekst | Alles wat je doorstuurt staat op één plek. En elke week krijg je een overzicht van wat er nog open staat. |
| Kop (≤40) | Al je rekeningen in één overzicht |
| Knop | Meer informatie |

```xml
<prompt id="PM-156">
  <role>
    You are a brand designer for a consumer fintech, creating a flat, friendly but grown-up
    Instagram ad.
  </role>
  <context>
    Brand: BetaalBuddy, a Dutch bill reminder service without an app: it works by e-mail forwarding
    and sends a weekly overview e-mail. Brand blue #013BFF, darker blue #0030D0, soft blue #B6C7FF,
    teal #4FD1D9.
  </context>
  <instructions>
    1. Background: flat #013BFF with one very large, slightly darker (#0030D0) circle arc behind the
       phone in the lower right.
    2. Top left, left aligned: bold white sans-serif headline on two lines:
       "Waar stond die" / "rekening ook alweer?"
       Below it, regular weight in #B6C7FF: "Al je rekeningen in één overzicht."
    3. Lower right: a modern generic smartphone, tilted about 8 degrees, cropped by the bottom edge.
       The screen shows a clean light e-mail titled "Je weekoverzicht" with three rows, each with a
       small envelope icon:
       "Zorgverzekeraar · €128,95 · 12 dec"
       "Energieleverancier · €84,20 · 15 dec"
       "Gemeente · €61,00 · 18 dec"
    4. Around the phone: three teal (#4FD1D9) speech-bubble circles, each containing one photoreal
       object: a white envelope with a blue window; a folded paper invoice with a euro sign;
       a small stack of opened letters. Objects have no readable text and no logos.
  </instructions>
  <output_format>4:5 portrait (1080×1350), flat graphic background with photoreal objects and phone.</output_format>
  <constraints>
    Render only the quoted text, spelled exactly. No app icons, no app store badges, no other logos
    or brand names on the phone or objects.
  </constraints>
</prompt>
```

**Notes**
- De telefoon toont een e-mail en geen app-scherm. Een app-scherm zou suggereren dat er een BetaalBuddy-app is.
- "No app store badges": die zetten modellen er bij fintech-ads graag uit zichzelf bij.

---

### S6 · Abri in de stad

**USP:** `geen-app` · **Voorbeeld:** RTL Nieuws, BUX-poster in een Nederlandse straat · **utm_content:** `bb_s6_abri` · **Landingspagina:** homepage

**Waarom het werkt:** een poster op straat maakt een klein merk groot en echt. Het beeld leest als een foto,
niet als een advertentie, en scrolt dus minder snel weg.

| Veld | Tekst |
|---|---|
| In beeld (poster) | "Geen app. Je mail en je agenda zijn genoeg." · betaalbuddy.nl |
| Primaire tekst | Geen nieuwe app op je telefoon. Stuur je rekening door en de vervaldatum staat in je agenda. |
| Kop (≤40) | Geen app. Wel op tijd. |
| Knop | Meer informatie |

```xml
<prompt id="PM-157">
  <role>
    You are a documentary street photographer shooting an outdoor advertising campaign in a Dutch city.
  </role>
  <context>
    Brand: BetaalBuddy, a Dutch bill reminder service. Brand blue #013BFF. The attached image is the
    mascot "Buddy" (lowercase-b body, two eyes, no mouth, no arms). On a blue background Buddy is
    white with blue eyes.
  </context>
  <instructions>
    1. Scene: a sunny spring afternoon in a Dutch city: red-brick 19th-century houses, a cobbled
       sidewalk, a bike lane, young trees. Natural colors, 35mm lens, eye level.
    2. Right of center: a freestanding backlit city poster frame on a dark grey post, with a plain
       frame and no operator name or logo.
    3. The poster is flat #013BFF. Top half, bold white sans-serif, left aligned, three lines:
       "Geen app." / "Je mail en je agenda" / "zijn genoeg."
       Bottom half: a large white Buddy with blue eyes, matching the attached mascot.
       Bottom right of the poster, small white text: "betaalbuddy.nl".
    4. Two young women walk past on the left, seen from behind, one carrying a plastic shopping bag,
       with slight motion blur. A parked bicycle in the background.
  </instructions>
  <output_format>4:5 portrait (1080×1350), photoreal street photograph, poster text sharp and legible.</output_format>
  <constraints>
    Render only the quoted text on the poster, spelled exactly. No other ads, shop signs or logos
    readable in the scene. No faces visible.
  </constraints>
</prompt>
```

**Notes**
- Mensen van achteren: geen gezichten die als echte personen kunnen worden gezien, en de poster blijft de held.
- Zet in de caption niet dat de poster echt in de stad hangt. Het is een beeld, geen nieuws.

---

### S7 · Rust in je rekeningen

**USP:** `agenda` (rust, zelf kiezen; doelgroep "weer zelf betalen" en "vol hoofd") · **Voorbeeld:** Auren "Get paid every month" · **utm_content:** `bb_s7_rust` · **Landingspagina:** homepage

**Waarom het werkt:** een echt gezicht dat ontspannen is zegt meer dan elke uitleg. De drie chips vertellen
het product in drie woorden.

| Veld | Tekst |
|---|---|
| In beeld | "Rust in je rekeningen." · "Stuur door. Jij kiest wanneer je een seintje krijgt." · chips: Doorgestuurd ✓ / In je agenda ✓ / Betaald ✓ |
| Primaire tekst | Geen wilskracht nodig. Stuur je rekening door en jij kiest wanneer Buddy je eraan herinnert. |
| Kop (≤40) | Rust in je rekeningen |
| Knop | Meer informatie |

```xml
<prompt id="PM-158">
  <role>
    You are a lifestyle photographer and art director for a calm, premium fintech campaign.
  </role>
  <context>
    Brand: BetaalBuddy, a Dutch bill reminder service. The feeling: relief and calm, not excitement.
    Brand blue #013BFF, deep navy #0A1A4F.
  </context>
  <instructions>
    1. Photo: a woman in her early thirties with curly dark hair, a warm, genuine, relaxed smile,
       sitting at a wooden kitchen table by a window in late-afternoon light, looking at her phone.
       She wears a cobalt blue knit sweater. A laptop and a mug are softly out of focus. Natural skin
       texture, shallow depth of field, framed slightly right of center.
    2. A smooth dark navy gradient rises from the bottom left so the text there is readable.
    3. Right side, stacked vertically, three white pill-shaped chips with soft shadows and blue text,
       each with a small blue checkmark: "Doorgestuurd", "In je agenda", "Betaald".
    4. Bottom left, white text, left aligned: a small blue round icon with a white calendar symbol,
       then a large bold headline on two lines: "Rust in je" / "rekeningen."
       Below it, small regular text on two lines: "Stuur door. Jij kiest wanneer" /
       "je een seintje krijgt."
    5. Very bottom left: small white lowercase text "betaalbuddy".
  </instructions>
  <output_format>4:5 portrait (1080×1350), photoreal lifestyle photo with clean UI overlays.</output_format>
  <constraints>
    Render only the quoted text, spelled exactly. No logos or brand names on the phone, laptop or mug.
    No speech bubbles or quotation marks: this is not a testimonial.
  </constraints>
</prompt>
```

**Notes**
- "Not a testimonial": een gezicht met tekst ernaast leest snel als klantquote, en quotes staan op de weglijst.
- Voor een tweede variant: zelfde prompt met een man van rond de 50 (fase 3 gaat tot 65 jaar).

---

### S8 · Alleen wat jij doorstuurt

**USP:** `geen-koppeling` · **Voorbeeld:** BestBank "Seu banco no bolso" · **utm_content:** `bb_s8_alleendoorsturen` · **Landingspagina:** privacy zonder mailboxkoppeling

**Waarom het werkt:** wit, rustig, één persoon in merkblauw, en twee kaartjes die over de rand steken. Die
kaartjes dragen de boodschap. Het ziet eruit als een bank, en dat geeft vertrouwen.

| Veld | Tekst |
|---|---|
| In beeld | "Buddy ziet alleen wat jij doorstuurt." · kaart 1: Doorgestuurd / 1 rekening · Energieleverancier · kaart 2: Geen koppeling / Niet met je mailbox, niet met je bank |
| Primaire tekst | Geen toegang tot je mailbox, geen koppeling met je bank. Buddy krijgt alleen de rekening die jij doorstuurt. |
| Kop (≤40) | Alleen wat jij doorstuurt |
| Knop | Meer informatie |

```xml
<prompt id="PM-159">
  <role>
    You are a fintech brand designer combining a studio portrait with clean interface elements.
  </role>
  <context>
    Brand: BetaalBuddy, a Dutch bill reminder service that only sees bills the user forwards by e-mail.
    It never connects to a mailbox or bank. Brand blue #013BFF, mascot blue #0046E2, light #FAFBFF.
    The attached image is the mascot "Buddy".
  </context>
  <instructions>
    1. Background: clean #FAFBFF.
    2. Top, centered, bold geometric sans-serif headline on two lines: "Buddy ziet alleen" in
       near-black, "wat jij doorstuurt." in #013BFF.
    3. Center: a large rounded rectangle (big corner radius) in #013BFF. Inside it, a young man in his
       mid-twenties with short curly hair, a light blue overshirt over a white T-shirt, shown from the
       waist up, smiling down at a phone held in both hands. His head breaks slightly out of the top
       edge of the rectangle.
    4. Two floating white notification cards with rounded corners and soft shadows, each overlapping
       the edge of the rectangle:
       Left, middle height: a small icon of Buddy (from the attached image), bold "Doorgestuurd",
       grey "1 rekening · Energieleverancier".
       Right, lower: a small blue lock icon, bold "Geen koppeling", grey
       "Niet met je mailbox, niet met je bank".
    5. Footer, small grey text in one row with thin vertical dividers:
       "betaalbuddy | doorsturen | onthouden | op tijd".
  </instructions>
  <output_format>4:5 portrait (1080×1350), studio portrait composited with crisp UI cards.</output_format>
  <constraints>
    Render only the quoted text, spelled exactly. No other logos, app icons or brand names. The phone
    screen faces away or is not readable.
  </constraints>
</prompt>
```

**Notes**
- Telefoonscherm niet leesbaar: anders verzint het model een app-scherm dat niet bestaat.
- De kaartjes zijn de boodschap. Houd de persoon dus neutraal en laat hem niet poseren.

---

### S9 · Drie posters in de metro

**USP:** `geen-app` + `geen-ai` + `geen-koppeling` · **Voorbeeld:** Stable (posters in een station) · **utm_content:** `bb_s9_metro` · **Landingspagina:** homepage

**Waarom het werkt:** een reeks posters leest als een echte campagne van een gevestigd merk. Drie keer
"geen" vat in één beeld samen wat BetaalBuddy anders maakt.

| Veld | Tekst |
|---|---|
| In beeld | "Geen app." · "Geen AI." (+ "Gewoon vaste regels.") · "Geen koppeling." |
| Primaire tekst | Geen app, geen AI en geen koppeling met je mailbox of bank. Stuur je rekening door, Buddy onthoudt de datum. |
| Kop (≤40) | Geen app. Geen AI. Geen koppeling. |
| Knop | Meer informatie |

```xml
<prompt id="PM-160">
  <role>
    You are an architectural and advertising photographer shooting a poster campaign in a metro station.
  </role>
  <context>
    Brand: BetaalBuddy, a Dutch bill reminder service. Campaign idea: three posters, each stating one
    thing the service does not need. Brand blue #013BFF, soft blue #B6C7FF.
  </context>
  <instructions>
    1. Scene: a clean underground metro corridor with raw concrete walls, a bright rectangular
       fluorescent light panel in the ceiling and a polished grey floor with soft reflections.
       Symmetrical, eye-level, wide lens.
    2. Three identical backlit poster frames on the back wall. The middle one is fully visible and
       frontal; the left and right ones are partly cropped by the image edges.
    3. Every poster: background #013BFF, small white lowercase text "betaalbuddy" top left, a large
       bold white headline, a photo of a person, and small white text "betaalbuddy.nl" bottom right.
       Left poster: headline "Geen app.", a smiling woman looking at her phone.
       Middle poster: headline "Geen AI." with the smaller line "Gewoon vaste regels." in #B6C7FF,
       a young woman with braids holding a phone, laughing with relief.
       Right poster: headline "Geen koppeling.", two friends looking at one phone together.
    4. The posters glow slightly and reflect on the floor.
  </instructions>
  <output_format>4:5 portrait (1080×1350), photoreal photograph, middle poster sharp and legible.</output_format>
  <constraints>
    Render only the quoted text, spelled exactly. No metro operator logos, signs, maps or other ads.
    No app store badges or other brand names on the posters.
  </constraints>
</prompt>
```

**Notes**
- Het middelste poster draagt de meeste tekst. De zijposters mogen half wegvallen; dat maakt de tekst ook makkelijker.
- Als carrousel: daarna elk poster los in close-up (dezelfde prompt met "show only the left poster, frontal, filling the frame").

---

### S10 · Gewoon geregeld

**USP:** `agenda` (zo werkt het: doorsturen, agenda) · **Voorbeeld:** Avon "Loans Built on Clarity" · **utm_content:** `bb_s10_geregeld` · **Landingspagina:** homepage

**Waarom het werkt:** zilver en chroom voelen premium en technisch zonder druk. De telefoon toont het echte
resultaat (een afspraak in je agenda) en de kop belooft rust.

| Veld | Tekst |
|---|---|
| In beeld | "Rekeningen. Gewoon geregeld." · "Stuur door naar je Buddy-adres. De vervaldatum staat in je agenda." · agenda-item "Betalen: Energieleverancier · €84,20 · vervalt vandaag" |
| Primaire tekst | Stuur je rekening door naar je eigen Buddy-adres. Bedrag en vervaldatum komen in je agenda, op het moment dat jij kiest. |
| Kop (≤40) | Rekeningen. Gewoon geregeld. |
| Knop | Aanmelden |

```xml
<prompt id="PM-161">
  <role>
    You are a 3D product visualizer creating a premium, silver-toned fintech hero image.
  </role>
  <context>
    Brand: BetaalBuddy, a Dutch bill reminder service: users forward a bill by e-mail and the due date
    appears in their own calendar. There is no app. Brand blue #013BFF. The attached image is the
    mascot "Buddy" (lowercase-b body, two eyes, no mouth, no arms).
  </context>
  <instructions>
    1. Background: soft vertical gradient from light silver-grey #EEF1F6 to white. Faint scattered
       monospace characters (digits, "€", "@") at very low opacity across the top half.
    2. Top, centered, large bold sans-serif headline on two lines with a metallic gradient from
       graphite to #013BFF: "Rekeningen." / "Gewoon geregeld."
    3. Below it, centered, two lines of small text in dark grey:
       "Stuur door naar je Buddy-adres." / "De vervaldatum staat in je agenda."
    4. Lower center: a modern generic smartphone, frontal, cropped by the bottom edge. The screen shows
       a light, generic calendar day view with hour lines. One event block in #013BFF with white text:
       "Betalen: Energieleverancier" and below it "€84,20 · vervalt vandaag".
    5. Floating around the phone with depth of field: brushed-chrome 3D euro coins, one chrome
       envelope, and a polished chrome Buddy figure with blue eyes matching the attached mascot.
  </instructions>
  <output_format>4:5 portrait (1080×1350), photoreal 3D render, silver and chrome with blue accents.</output_format>
  <constraints>
    Render only the quoted text, spelled exactly. The calendar must look like a generic calendar,
    not a branded app. No other logos, no app store badges, no dollar signs.
  </constraints>
</prompt>
```

**Notes**
- "No dollar signs": het voorbeeld zit vol dollarmunten en het model neemt die anders over.
- De agenda is "generic": een herkenbare agenda-app van Google of Apple zou een merknaam in beeld brengen.

---

## 4. Testplan

Sluit aan op fase 1 van het campagneplan (koud €4 per dag, 3 tot 5 ads tegelijk, elke twee weken de slechtste eruit).

- **Ronde 1, koud (vanaf de volgende wissel):** S1 (prijs), S4 (geen AI) en S8 (geen koppeling) erbij. Ze
  vervangen de twee zwakste video's, zodat je op maximaal 5 ads blijft. Zo test je statisch-serieus tegen
  animatie in dezelfde ad set.
- **Warm:** S3 (dossier, carrousel) naast W1 "Zo werkt het". S10 als reserve.
- **Ronde 2:** de beste statische stijl uit ronde 1 houden, aangevuld met S2, S5 of S7.
- **Oordeel:** kosten per Initiate checkout per `utm_content`, na minstens €30 per ad. Klanten per ad zie je in Mollie.
- **Merkbeelden:** S6 en S9 (abri, metro) zijn ook geschikt voor organische posts en de homepage.

## 5. Open punten

1. **Vijf voorbeelden ontbreken.** Er kwamen er 10 van de 15 binnen. Die vijf worden S11 t/m S15.
2. **S3:** wat wordt er precies bewaard, behalve bedrag, vervaldatum, betaallink en kenmerk (e-mailadres, afzender)? Pas dia 3 aan als dat meer is.
3. **S5:** hoe ziet het wekelijks overzicht er echt uit, en in welk pakket zit het? Zit het alleen in Buddy en Pro, noem het dan niet in een ad voor iedereen.
4. **S10:** het woord "Buddy-adres" is een eigen term. Check of de onboarding hetzelfde woord gebruikt ("doorstuuradres").
5. **Landingspagina's:** welke instappagina live komt voor de CTA (zie brand §2); die van privacy wordt nu drie keer gebruikt (S3, S4, S8).
6. **Woordmerk:** vervang de door het model getypte "betaalbuddy" door het echte logo als het niet strak genoeg is.
