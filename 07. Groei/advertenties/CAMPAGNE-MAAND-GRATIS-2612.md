# Campagne "Eerste maand gratis" (`BB_MaandGratis_2612`), €2 per dag

Besluit Rick, 3 december 2026: de eerste maand Buddy wordt gratis. Deze campagne brengt dat
aanbod naar Meta, naast de koude en de warme campagne die al lopen. Creatives: concept M1
"Een maand op ons" (`04. Animation/CONCEPT-M1.md`), één video en twee statics.

## 1. Hoe het aansluit op koud en warm

Drie lagen, elk met één taak. Koud en warm veranderen niet.

| Laag | Advertentieset (live) | Optimaliseert op | Budget | Taak |
|---|---|---|---|---|
| Koud | `BB_Koud_NL21-34_IG` (21–44) | ThruPlay | €2 | Aandacht. Goedkope kijkers, vult de kijkerspublieken |
| Warm | `BB_Warm_Kijkers-Volgers-Bezoekers_IG` | (zoals nu) | €1 | Uitleg en vertrouwen: W1 hoe het werkt, W2b geen AI, W3 niks koppelen |
| **Aanbod (nieuw)** | `BB_MaandGratis_NL21-44_IGFB` | **StartTrial** (gratis aanmelding) | **€2** | De afsluiter: van kijker of twijfelaar naar aanmelding |

Totaal €5 per dag, ongeveer €150 per maand. Dat past binnen de €180 van fase 1 in
`CAMPAGNEPLAN-2026-12-tot-2028.md`.

**Waarom een eigen campagne en niet in warm:** het aanbod stuurt op een ander event
(gratis aanmelding in plaats van ThruPlay of aankoop) en moet zelf leren. Warm houdt zijn taak.

**Waarom breed (21–44) en niet alleen de warme publieken:** het warme publiek is klein (onder
1.000 mensen bij 21–54, zie de changelog van 3 dec). Met optimalisatie op aanmeldingen zoekt Meta
zelf wie zich aanmeldt; de warme mensen zitten daar gewoon in, want ze worden niet uitgesloten.
Zo ziet wie koud een video keek of warm de uitleg zag, daarna het aanbod. Leeftijd gelijk aan
koud (21–44), zodat de cijfers vergelijkbaar blijven.

**Waarom een gratis maand helpt bij €2 per dag:** koud levert kijkers maar geen kliks. Een
aanmelding zonder betaling is een kleinere stap, dus er komen meer conversies binnen, en daar
leert Meta van. Met €2 per dag kom je niet uit de leerfase (daarvoor zijn ongeveer 50 conversies
per week nodig). Dat is bij dit budget normaal; beoordeel op weekcijfers, niet per dag.

## 2. Eerst regelen (blokkerend, anders niet aanzetten)

Een conversieadvertentie mag de site niet tegenspreken. Zet de campagne pas aan als dit klopt.

1. **Gratis route op de site.** Aanmelden zonder te betalen, eerste factuur na 30 dagen.
   Bijvoorbeeld `/start-met-betaalbuddy/?aanbod=maand-gratis` of een eigen pagina. De onboarding
   zegt nu nog "Nu €3,49 voor je eerste maand"; die regel moet voor deze route worden
   "Je eerste maand is gratis. Daarna €3,49 per maand, je krijgt elke maand een factuur."
   Ook de voorwaarden-pagina noemt de gratis maand.
2. **Na 30 dagen een factuur.** Verlengmail met betaallink (formulier 231 bestaat al). Spreek af
   wat er gebeurt als iemand niet betaalt (Buddy stopt) en zet dat in de voorwaarden.
3. **Meting.**
   - Bij de gratis aanmelding: Meta-standaardevent **StartTrial** (pixel en server-meting,
     zelfde `event_id`), GA4-event `start_trial`, met `value: 0` en `currency: EUR`.
   - De eerste betaalde factuur na de gratis maand moet als **Purchase** (waarde 3,49) tellen.
     De server-meting telt formulier 231 nu als `subscription_renewal`; voor de eerste betaling
     na een gratis maand moet dat `purchase` worden.
   - Testen in Events Manager → Gebeurtenissen testen.
4. **Doelgroepen** (Doelgroepen → Aangepaste doelgroep → Website):
   - `BB_Gratis_Gestart_90d`: event StartTrial, 90 dagen (nieuw).
   - `BB_Kopers_180d`: event Purchase, 180 dagen (staat al op de lijst van 3 dec).
5. **Automatische incasso.** De advertenties zeggen "Geen automatische incasso". Kies je alsnog
   voor incasso, pas dan de bon, de statics en de teksten aan vóór livegang.

## 3. Ads Manager, stap voor stap

| Scherm | Veld | Instelling |
|---|---|---|
| Campagne | Doel | **Verkoop** |
| | Opzet | Handmatige verkoopcampagne |
| | Naam | `BB_MaandGratis_2612` |
| | Speciale advertentiecategorie | Geen (vraagt Meta erom: Financiële producten en diensten) |
| | Advantage-campagnebudget | Uit |
| Advertentieset | Naam | `BB_MaandGratis_NL21-44_IGFB` |
| | Conversielocatie | Website, dataset BetaalBuddy Data |
| | Conversiegebeurtenis | **Start trial** (staat hij er nog niet tussen: maak een aangepaste conversie "Gratis aanmelding" op de bedankpagina van de gratis route) |
| | Prestatiedoel | Aantal conversies maximaliseren, geen bodlimiet |
| | Budget | **Dagbudget €2,00** |
| | Planning | Start zodra punt 2 klaar is, geen einddatum |
| | Attributie | 7 dagen na klik of 1 dag na weergave |
| | Doelgroep | Advantage+ doelgroep **uit**. Nederland, 21–44, taal Nederlands |
| | Uitsluiten | `BB_Kopers_180d`, `BB_Gratis_Gestart_90d` |
| | Plaatsingen | Handmatig: Instagram Feed, Stories, Reels, Verkennen; Facebook Feed, Stories, Reels. Uit: Audience Network, Messenger, Threads, rechterkolom, zoekresultaten |
| Advertenties | Identiteit | Pagina Betaalbuddy, Instagram @betaalbuddy |
| | Advantage+ creatief | **Alles uit**, ook muziek, tekstvarianten en vertaling |
| | Media per plaatsing | 9:16 voor Stories en Reels, 4:5 voor de feeds |
| | Knop | **Aanmelden** |

Bestanden staan in `04. Animation/renders/`.

### Advertentie 1: `BB_M1_MaandGratis` (video)
- Media: `BB_M1_MaandGratis_reel.mp4` (9:16) en `BB_M1_MaandGratis_feed.mp4` (4:5), omslag `BB_M1_MaandGratis_cover.png`
- Primaire tekst: *Je eerste maand Buddy is gratis. Stuur je rekening door, Buddy zet hem in je agenda met een seintje wanneer jij wilt.*
- Kop: *Eerste maand gratis*
- Beschrijving: *Daarna €3,49 p/m. Geen incasso.*
- URL: `<gratis route>?utm_source=meta&utm_medium=paid_social&utm_campaign=bb_maandgratis_2612&utm_content=m1_video`

### Advertentie 2: `BB_M1_Cadeau` (afbeelding)
- Media: `BB_M1_Cadeau_static_story.png` (9:16) en `BB_M1_Cadeau_static_feed.png` (4:5)
- Primaire tekst: *Een maand lang niks vergeten, en het kost je niks. Stuur je rekeningen door, Buddy zet ze in je agenda.*
- Kop: *Je eerste maand is gratis*
- Beschrijving: *Daarna €3,49 p/m. Geen incasso.*
- URL: `...&utm_content=m1_cadeau`

### Advertentie 3: `BB_M1_Bon` (afbeelding)
- Media: `BB_M1_Bon_static_story.png` (9:16) en `BB_M1_Bon_static_feed.png` (4:5)
- Primaire tekst: *Vandaag betaal je €0,00. Daarna €3,49 per maand, zonder automatische incasso. Opzeggen doe je met één mail.*
- Kop: *Eerste maand gratis, daarna €3,49*
- Beschrijving: *Geen app. Geen bankkoppeling.*
- URL: `...&utm_content=m1_bon`

Drie advertenties met elk een andere hoek (cadeau, uitleg, voorwaarden) in één advertentieset:
Meta kiest per persoon welke werkt. Meer dan drie heeft bij €2 per dag geen zin.

### 3b. GM-ads (4 dec 2026): probleem of uitleg eerst, daarna het aanbod

Besluiten Rick: aanmelden kan t/m 10 januari 2027, niet betalen na de gratis maand = kosteloos stoppen, campagne als concept tot de gratis route en StartTrial live zijn. Details in `04. Animation/CONCEPT-GM.md`.

**Startset in de advertentieset (max drie):** `BB_M1_MaandGratis` (video), `BB_GM1_Incasso`, `BB_GM2_December`. De M1-statics en `BB_GM4_Addertje` zijn de wissels voor sprint B (vanaf ongeveer 22 dec, samen met GM5).

#### Advertentie 4: `BB_GM1_Incasso` (video)
- Media: `BB_GM1_Incasso_reel.mp4` (9:16), `BB_GM1_Incasso_feed.mp4` (4:5), omslag `BB_GM1_Incasso_cover.png`
- Primaire tekst: *Een vergeten rekening van €12 kan €52 worden. Buddy geeft je vooraf een seintje. Je eerste maand is gratis.*
- Kop: *Seintje vóór de aanmaning*
- Beschrijving: *Daarna €3,49 p/m. Geen incasso.*
- URL: `...&utm_content=gm1_incasso`

#### Advertentie 5: `BB_GM2_December` (video)
- Media: `BB_GM2_December_reel.mp4`, `BB_GM2_December_feed.mp4`, omslag `BB_GM2_December_cover.png`
- Primaire tekst: *Gekocht in december, betalen in januari. Stuur de betaalmails door, Buddy zet elke datum in je agenda. Eerste maand gratis.*
- Kop: *December gekocht, januari betalen*
- Beschrijving: *Daarna €3,49 p/m. Geen incasso.*
- URL: `...&utm_content=gm2_december`

#### Advertentie 6: `BB_GM4_Addertje` (afbeelding, wissel sprint B)
- Media: `BB_GM4_Addertje_static_story.png` (9:16), `BB_GM4_Addertje_static_feed.png` (4:5)
- Primaire tekst: *Een maand gratis, zonder incasso. Daarna een factuur van €3,49. Betaal je die niet, dan stopt het gewoon.*
- Kop: *Een maand gratis, geen addertje*
- Beschrijving: *Aanmelden kan t/m 10 januari*
- URL: `...&utm_content=gm4_addertje`

Voorlopige URL van de gratis route: `https://betaalbuddy.nl/start-met-betaalbuddy/?aanbod=maand-gratis`. Pas aan als de route een eigen pagina krijgt.

## 4. Warm en koud laten meelopen

- **Koud:** niets veranderen. Blijft ThruPlay, vult de publieken.
- **Warm:** pas als de gratis route live is, in W1, W2b en W3 alleen de beschrijving veranderen in
  *Eerste maand gratis* en de URL naar de gratis route zetten. Doe het bij de volgende geplande
  wissel, niet midden in een goede week: elke wijziging start de leerfase van die advertentie
  opnieuw.
- **Organisch:** pin of story met de cadeau-static en "link in bio" naar de gratis route.

## 5. Meten en beslissen

**Het rekenkompas.** Het doel blijft hoogstens €12 per betalende klant (CAC). Met een gratis
maand betaalt niet iedereen daarna. De grens per gratis aanmelding is dus:
€12 × (deel dat na de gratis maand betaalt). Bij 40% is dat **€4,80 per gratis aanmelding**.
Dat percentage is nu een aanname; het eerste echte getal komt 30 tot 45 dagen na de start.

**Schatting, geen belofte:** bij een CPM van €6 tot €10 en een CTR van 1,2% geeft €2 per dag
ongeveer 2 tot 4 kliks per dag. Als een kwart daarvan zich gratis aanmeldt, is dat ongeveer 15 tot
25 gratis aanmeldingen per maand.

| Moment | Kijk naar | Doe |
|---|---|---|
| Eerste 48 uur | Levering, afkeuringen | Niets aanpassen |
| Elke maandag | CTR (link) ≥ 1%, kosten per klik ≤ €0,60, kosten per StartTrial | Noteer per advertentie (`utm_content`) |
| Na ca. €20 (10 dagen) | 0 of 1 StartTrial | CTR goed? Dan zit het op de pagina. CTR laag? Dan de advertentie |
| Na ca. €30 | Kosten per StartTrial > €8 | Slechtste advertentie uit, of de pagina verbeteren |
| Dag 30 tot 45 | Deel van de gratis aanmelders dat de eerste factuur betaalt (Mollie) | Onder 25%: aanbod stoppen of aanmelden strenger maken. Boven 40%: budget in stappen van 20% omhoog |

**Automatische regel** (Ads Manager → Regels): uitgegeven ≥ €10 en 0 StartTrial →
advertentie uitzetten, melding sturen.

**In de koersmeter**, elke 1e van de maand: uitgaven aanbodcampagne, gratis aanmeldingen,
betaald na de gratis maand, CAC = uitgaven gedeeld door betalende klanten uit deze campagne.

## 6. Regels die altijd gelden
- "Gratis" alleen als "eerste maand gratis", altijd met "daarna €3,49 per maand".
- Spreek de kijker nooit aan op zijn financiële situatie. Geen beloftes over schulden of kosten.
- Geen AI-uitbreidingen of automatische tekstvarianten van Meta.
- Elke advertentie een eigen `utm_content`.
