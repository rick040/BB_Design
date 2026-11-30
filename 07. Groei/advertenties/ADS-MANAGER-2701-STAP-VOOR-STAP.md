# Ads Manager-instellingen vanaf 10 januari 2027, stap voor stap

Hoort bij fase 1 van `CAMPAGNEPLAN-2026-12-tot-2028.md`: €6 per dag, koud €4 en warm €2.
Campagne 2612 stopt vanzelf op 10 januari 23:59; zet de nieuwe campagnes klaar met start
**11 januari 00:00**, dan sluiten ze aan zonder dubbel budget.

Video's staan in `04. Animation/renders/` (`_reel.mp4` is 9:16, `_feed.mp4` is 4:5,
`_cover.png` is de omslag). Gebruik dezelfde H.264-versies onder 3,7 MB als bij 2612 als de upload
weer zeurt.

---

## Stap 0. Voorbereiding (één keer, vóór 10 januari)

### 0.1 Meting controleren in Events Manager

1. Events Manager → databron **BetaalBuddy Data** → Overzicht.
2. Kijk of deze twee gebeurtenissen de afgelopen 7 dagen binnenkwamen:
   - **InitiateCheckout** (start onboarding). Volgens de changelog actief.
   - **Purchase** met waarde **3,49** en valuta **EUR**.
3. Ontbreekt Purchase: in Google Tag Manager een tag *Meta Pixel – Purchase* toevoegen die afgaat
   op het dataLayer-event `purchase` (staat in `06. Onboarding/METEN.md`), met `value: 3.49`,
   `currency: 'EUR'` en `eventID` = de `transaction_id`. Testen met **Gebeurtenissen testen**.
4. Kijk bij **Instellingen → Conversions API** of die aanstaat. Zo niet: noteer het. In fase 1 is
   het geen blokkade (je meet de echte klanten in Mollie), vóór fase 2 wel regelen. Zonder CAPI
   mist Meta vooral kopers die vanuit de Instagram-browser in een andere browser terugkomen.

### 0.2 Doelgroepen maken (Doelgroepen → Doelgroep maken → Aangepaste doelgroep)

| Naam | Bron | Instelling | Bestaat al? |
|---|---|---|---|
| `BB_Bezoekers_30d` | Website | Alle websitebezoekers, 30 dagen | Ja (2612) |
| `BB_IG-interactie_60d` | Instagram-account | Iedereen die met je account interactie had, 60 dagen | Ja (2612) |
| `BB_Videokijkers50_30d` | Video | Mensen die minstens 50% bekeken, 30 dagen. Kies alle video's van 2612 en 2701 (voeg die van 2701 na een week opnieuw toe) | Nieuw |
| `BB_Kopers_180d` | Website | Gebeurtenis **Purchase**, 180 dagen | Nieuw |

`BB_Kopers_180d` gebruik je om betalende klanten uit te sluiten. Een klantlijst uit Mollie
uploaden kan ook, maar alleen als de privacyverklaring dat noemt; de website-doelgroep heeft
dat niet nodig.

---

## Stap 1. Campagne KOUD

**Ads Manager → + Maken**

| Scherm | Veld | Instelling |
|---|---|---|
| Campagne | Doel | **Verkoop** |
| | Opzet | Handmatige verkoopcampagne (niet Advantage+ verkoop) |
| | Naam | `BB_Koud_Verkoop_IC_2701` |
| | Speciale advertentiecategorie | Geen (controleer of Meta er toch om vraagt; zo ja, kies **Financiële producten en diensten**) |
| | A/B-test | Uit |
| | Advantage-campagnebudget | **Uit** (budget op de advertentieset) |
| Advertentieset | Naam | `BB_Koud_NL21-55_IGFB` |
| | Conversielocatie | Website |
| | Pixel | BetaalBuddy Data |
| | Conversiegebeurtenis | **Initiate checkout** (start onboarding) |
| | Prestatiedoel | Aantal conversies maximaliseren |
| | Biedstrategie | Hoogste volume (geen bodlimiet) |
| | Budget | **Dagbudget €4,00** |
| | Planning | Start 11-01-2027 00:00, geen einddatum (je stopt of verhoogt op het beslismoment eind februari) |
| | Attributie | 7 dagen na klik **of** 1 dag na weergave; betrokken weergave uit |
| | Doelgroep | **Advantage+ doelgroep aan** |
| | Doelgroepcontroles | Locatie **Nederland** (wonen hier), minimumleeftijd **21**, taal Nederlands |
| | Doelgroepsuggestie | Leeftijd 21–55 |
| | Uitsluiten | `BB_Kopers_180d` en `BB_Bezoekers_30d` (die krijgen de warme campagne) |
| | Plaatsingen | **Handmatig**: Instagram Feed, Stories, Reels, Verkennen; Facebook Feed, Stories, Reels. Uit: Audience Network, Messenger, Threads, Facebook Marketplace, rechterkolom, zoekresultaten |
| | Merkveiligheid | Inventarisfilter **Beperkt** |
| Advertenties | Identiteit | Facebook-pagina Betaalbuddy en Instagram-account @betaalbuddy |
| | Indeling | Eén afbeelding of video |
| | Media | Per plaatsing aanpassen: `_reel.mp4` voor Stories en Reels, `_feed.mp4` voor de feeds. Omslag: `_cover.png` |
| | Advantage+ creatief | **Alles uit**, ook de "essentiële verbeteringen", muziek, tekstvarianten en vertaling |
| | Bestemming | Website, URL's zie tabel hieronder |
| | Tracking | Pixel BetaalBuddy Data aan |

Maak **5 advertenties** in deze advertentieset (dupliceer de eerste en vervang media, tekst en
URL).

### Advertenties koud

**1. `BB_K2_Incasso`** · video `BB_K2_Twaalf_reel.mp4` / `_feed.mp4`
- Primaire tekst: *Een rekening van €12 vergeten is zo gebeurd. Komt daarna de aanmaning en
  blijft die ook liggen, dan kan er minimaal €40 incassokosten bij. Stuur je rekening door naar
  Buddy en je krijgt een seintje in je agenda, op het moment dat jij kiest. Geen app, geen
  bankkoppeling.*
- Kop: *Een rekening van €12 kan €52 worden*
- Beschrijving: *Buddy, €3,49 per maand. 30 dagen geld terug.*
- Knop: **Meer informatie**
- URL: `https://betaalbuddy.nl/start-met-betaalbuddy/?utm_source=meta&utm_medium=paid_social&utm_campaign=bb_koud_2701&utm_content=k2_incasso`

**2. `BB_K3_Eigenhuis`** · video `BB_K3_EigenHuis_reel.mp4` / `_feed.mp4`
- Primaire tekst: *Je tekent één huurcontract en krijgt er zeven rekeningen bij. Allemaal van
  een andere afzender, met een andere datum, in een andere mail. Stuur ze door naar je eigen
  Buddy-adres en Buddy zet ze in je agenda, met een seintje op het moment dat jij kiest. Geen
  bankkoppeling, Buddy leest je inbox niet.*
- Kop: *Eerste eigen huis, zeven nieuwe rekeningen*
- Beschrijving: *Buddy, €3,49 per maand*
- Knop: **Meer informatie**
- URL: `https://betaalbuddy.nl/start-met-betaalbuddy/?utm_source=meta&utm_medium=paid_social&utm_campaign=bb_koud_2701&utm_content=k3_eigenhuis`

**3. `BB_G1_Navi`** · video `BB_G1_Navi_reel.mp4` / `_feed.mp4`
- Primaire tekst: *Jij betaalt je rekeningen. Buddy kijkt vooruit. Stuur een rekening door naar
  je eigen Buddy-adres en de betaaldatum staat in je agenda, met een seintje op je telefoon
  wanneer jij wilt. Geen app, geen bankkoppeling.*
- Kop: *Jij rijdt. Buddy kijkt vooruit.*
- Beschrijving: *Buddy, €3,49 per maand*
- Knop: **Meer informatie**
- URL: `https://betaalbuddy.nl/start-met-betaalbuddy/?utm_source=meta&utm_medium=paid_social&utm_campaign=bb_koud_2701&utm_content=g1_navi`

**4. `BB_G7_Verjaardag`** · video `BB_G7_Verjaardagskalender_reel.mp4` / `_feed.mp4`
- Primaire tekst: *Verjaardagen vergeet je niet, want ze hangen waar je elke dag kijkt. Buddy
  doet hetzelfde met je rekeningen: stuur ze door en de betaaldatum staat in je agenda, met een
  seintje op je telefoon wanneer jij wilt. Geen app, geen bankkoppeling.*
- Kop: *Zet je rekeningen waar je toch al kijkt*
- Beschrijving: *Buddy, €3,49 per maand*
- Knop: **Meer informatie**
- URL: `https://betaalbuddy.nl/start-met-betaalbuddy/?utm_source=meta&utm_medium=paid_social&utm_campaign=bb_koud_2701&utm_content=g7_verjaardag`

**5. `BB_A1_VolHoofd`** · video `BB_A1_VolHoofd_reel.mp4` / `_feed.mp4` (zie `04. Animation/CONCEPT-A1.md`)
- Primaire tekst: *Te veel tabbladen open in je hoofd? Stuur je rekening door. Buddy zet hem in je
  agenda, jij kiest het seintje.*
- Kop: *Eén tabblad minder in je hoofd*
- Beschrijving: *Geen app. Geen bankkoppeling.*
- Knop: **Meer informatie**
- URL: `https://betaalbuddy.nl/start-met-betaalbuddy/?utm_source=meta&utm_medium=paid_social&utm_campaign=bb_koud_2701&utm_content=a1_volhoofd`

Waarom geen `?try=1`: hier tel je betalende klanten. De gratis route is later een eigen test
(zie stap 5).

---

## Stap 2. Campagne WARM

| Scherm | Veld | Instelling |
|---|---|---|
| Campagne | Doel | **Verkoop** |
| | Naam | `BB_Warm_Retarget_Purchase_2701` |
| | Advantage-campagnebudget | Uit |
| Advertentieset | Naam | `BB_Warm_Kijkers-Volgers-Bezoekers_IGFB` |
| | Conversiegebeurtenis | **Purchase**. Komen er na 2 weken minder dan 10 aankopen per maand binnen bij Meta, zet hem op **Initiate checkout** |
| | Budget | **Dagbudget €2,00** |
| | Planning | Start 11-01-2027 00:00, geen einddatum |
| | Attributie | 7 dagen na klik of 1 dag na weergave; betrokken weergave uit |
| | Doelgroep | **Advantage+ doelgroep uit** (oorspronkelijke doelgroepopties) |
| | Opnemen | `BB_Bezoekers_30d`, `BB_IG-interactie_60d`, `BB_Videokijkers50_30d` |
| | Uitsluiten | `BB_Kopers_180d` |
| | Leeftijd en locatie | 21–55, Nederland |
| | Plaatsingen | Zoals koud |
| Advertenties | Instellingen | Zoals koud, Advantage+ creatief alles uit |

### Advertenties warm

**1. `BB_W1_Zowerkthet`** · dezelfde W1-video als in 2612 (10,7 s, eindigt op "Jij kiest
wanneer"), feed-versie `BB_W1_ZoWerktHet_feed.mp4`
- Primaire tekst: *Zo werkt Buddy. Je krijgt een rekening per mail. Je stuurt hem door naar je
  eigen Buddy-adres. Buddy zet de betaaldatum in je agenda, met een seintje op het moment dat jij
  kiest. Geen app, geen bankkoppeling, en Buddy leest je inbox niet: hij pakt de datum en gooit de
  mail weg. Niet blij? Binnen 30 dagen krijg je je geld terug.*
- Kop: *Doorsturen. Buddy onthoudt de rest.*
- Beschrijving: *€3,49 per maand, 30 dagen geld terug*
- Knop: **Aanmelden**
- URL: `https://betaalbuddy.nl/start-met-betaalbuddy/?utm_source=meta&utm_medium=paid_social&utm_campaign=bb_warm_2701&utm_content=w1_zowerkthet`

**2. `BB_G4_Prijs`** · video `BB_G4_Prijskaartje_reel.mp4` / `_feed.mp4`
- **Eerst checken:** de tekst zegt dat er niets automatisch van de rekening afgaat en dat je
  elke maand een factuur krijgt. Klopt dat niet met hoe Mollie nu incasseert, zet deze advertentie
  dan niet aan (alleen W1 draaien).
- Primaire tekst: *Buddy kost €3,49 per maand. Er gaat niets automatisch van je rekening af: je
  krijgt elke maand gewoon een factuur. Opzeggen doe je met één mail, en Buddy koppelt nooit met
  je bank. Niet blij? Binnen 30 dagen je geld terug.*
- Kop: *€3,49 per maand. Verder niks.*
- Beschrijving: *30 dagen geld terug*
- Knop: **Aanmelden**
- URL: `https://betaalbuddy.nl/start-met-betaalbuddy/?utm_source=meta&utm_medium=paid_social&utm_campaign=bb_warm_2701&utm_content=g4_prijs`

---

## Stap 3. Voor je op Publiceren drukt

- [ ] Elke URL eenmaal openen: komt hij op de startpagina, en staat de UTM in de adresbalk?
- [ ] Voorbeeld per plaatsing bekijken: kop, bedragen en knop niet onder de Instagram-knoppen.
- [ ] Advantage+ creatief overal uit (het staat per advertentie, ook na dupliceren controleren).
- [ ] Startdatum 11 januari, geen einddatum, budgetten €4 en €2.
- [ ] Campagne 2612 heeft einddatum 10 januari 23:59.

## Stap 4. Na het publiceren

**Eerste 48 uur:** alleen kijken of alles wordt geleverd en of er afkeuringen zijn. Niets
aanpassen: elke wijziging start de leerfase opnieuw.

**Elke maandag (15 minuten):**

| Kijk naar | Richtwaarde | Waar |
|---|---|---|
| Kosten per 1.000 vertoningen | ≤ €7 | Ads Manager, kolom CPM |
| CTR (link) | ≥ 1% | Ads Manager |
| Kosten per klik op de link | ≤ €0,60 | Ads Manager |
| Kosten per Initiate checkout | ≤ €2,40 | Ads Manager (bij 20% van start naar betaald) |
| Nieuwe betalende klanten met `utm_source=meta` | 15 per maand | Mollie / GA4 |
| Frequentie warm | ≤ 4 per week | Ads Manager |

Handig: maak in Ads Manager een kolomset **BB Wekelijks** met precies deze kolommen.

**Elke twee weken (koud):** de advertentie met de hoogste kosten per Initiate checkout uitzetten
als hij minstens €15 heeft uitgegeven, en er één nieuwe uit de conceptenbibliotheek bij zetten
(klaar in `renders/`: koud G5 portemonnee, G3 wolkje, G9 zacht seintje, G12 domino; warm G10
vliegtuigje en G2 draaiknop). Nooit meer dan 5 tegelijk. Concepten 127 tot 130 staan nog op losse
branches of als patch in Drive en zijn pas bruikbaar na het samenvoegen.

**Automatische regels** (Ads Manager → Regels → Nieuwe regel), op de koude advertenties:
- Uitgegeven ≥ €10 en 0 Initiate checkouts → advertentie uitzetten, melding sturen.
- Kosten per Initiate checkout > €5 over de afgelopen 7 dagen en uitgegeven ≥ €15 → melding
  sturen (niet automatisch uitzetten).

**Elke 1e van de maand:** advertentie-uitgaven van de vorige maand en nieuwe betalende klanten uit
Meta (Mollie) invullen in de koersmeter. CAC = uitgaven gedeeld door klanten.

## Stap 5. Beslismoment eind februari

Zie het campagneplan: ≤ €12 per klant over minstens 30 klanten is fase 2 (opbouwen naar €1.000 per
maand, eerst €15 per dag). Daarbij komt dan de test-advertentieset, waarin je ook de gratis route
(`?try=1`) tegen de directe route kunt testen.
