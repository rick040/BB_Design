# Advertentieplan Betaalbuddy, dec 2026 t/m 2028

Hoort bij de prognose met €5.000 lening (dashboard "Betaalbuddy prognose met €5k lening",
script `05. Pitch/prognose-lening-5k/lening.py`). De budgetten hieronder zijn precies die van het
Basis-scenario. Alles staat of valt met één getal: **een betalende klant via advertenties kost
hoogstens €12 (CAC)**. Daarom is het plan in drie fasen opgedeeld, met een beslismoment ertussen.

> **Aanvulling 3 december 2026:** de eerste maand is gratis. Naast koud en warm loopt een
> aanbodcampagne van €2 per dag (`BB_MaandGratis_2612`, optimaliseert op gratis aanmeldingen).
> Opzet, voorwaarden vóór livegang en beslisregels: `CAMPAGNE-MAAND-GRATIS-2612.md`. Met een
> gratis maand telt de CAC pas als de eerste factuur betaald is.

## In één oogopslag

| Fase | Periode | Budget per maand | Per dag | Doel nieuwe betalende klanten via ads | Verder als |
|---|---|---|---|---|---|
| 1 Bewijzen | dec 2026 t/m feb 2027 | €180 | €6 | 15 per maand (45 in totaal) | CAC ≤ €12 over minstens 30 klanten |
| 2 Herhalen | mrt t/m aug 2027 | €1.000 | ca. €33 | 83 per maand | CAC 2 maanden op rij ≤ €12 |
| 3 Opschalen | vanaf sep 2027 | €2.000 | ca. €66 | 167 per maand | CAC blijft ≤ €12, saldo laat het toe |

Daarnaast rekent de prognose op **30 aanmeldingen per maand zonder advertenties** (organisch).
Dat komt niet vanzelf: zie "Organisch" onderaan.

## Wat €12 per klant betekent voor de trechter

€3,49 per maand en een klant blijft gemiddeld ruim een jaar (8% opzeggers per maand). Om op
€12 uit te komen moet ongeveer dit gelden. Kijk wekelijks waar het lekt.

| Stap | Richtwaarde | Waar te zien |
|---|---|---|
| Kosten per 1.000 vertoningen (CPM) | ≤ €7 | Ads Manager |
| Klikken op de link (CTR, link) | ≥ 1,0% | Ads Manager |
| Kosten per klik op de link | ≤ €0,60 | Ads Manager |
| Klik → start onboarding (InitiateCheckout) | ≥ 25% | GA4 / pixel |
| Start onboarding → betaald | ≥ 20% | Mollie |
| Klik → betaald (samen) | ≥ 5% | €0,60 / 5% = €12 |

Ligt de CPC hoger, dan moet de pagina beter converteren, en andersom. De echte CAC is altijd:
advertentie-uitgaven van de maand gedeeld door nieuwe betalende klanten met `utm_source=meta`
in Mollie. Die twee getallen gaan elke maand in de koersmeter.

## Fase 1: Bewijzen (dec 2026 t/m feb 2027, €6 per dag)

Doel: met weinig geld leren welke boodschap klanten oplevert en wat een klant echt kost.

**December.** Campagne 2612 loopt tot 10 januari met €1 + €1 per dag. Verhoog naar €6 per dag in
totaal: koud €4, warm €2. K1 (Black Friday) stopt half december; laat K2 en K3 draaien.

**Januari en februari.** Na 10 januari één vaste opzet, die je daarna alleen opschaalt:

1. **Koud: `BB_Koud_Verkoop_2701`**, doel Verkoop, optimaliseren op **Initiate checkout**
   (start onboarding). Met €4 per dag komen er te weinig aankopen om op Purchase te sturen.
   - Eén ad set: heel Nederland, 21 tot 55, Advantage+ doelgroep aan, Instagram én Facebook,
     plaatsingen Reels, Stories en feed. Bezoekers van de laatste 30 dagen uitsluiten.
   - 3 tot 5 advertenties tegelijk, nooit meer. Start: K2 (incasso), K3 (eigen huis) en twee uit
     "Rustig op tijd" (G1 navi, G7 verjaardagskalender). De betaalde test `bb_rustig_2701`
     (€2 per dag, 4 t/m 24 januari) gaat hierin op in plaats van een eigen campagne: één ad set
     leert sneller dan twee kleine.
   - Elke twee weken: de slechtste advertentie (hoogste kosten per Initiate checkout) eruit, een
     nieuwe uit de conceptenbibliotheek erin.
2. **Warm: `BB_Warm_Retarget_2701`**, doel Verkoop, optimaliseren op **Purchase** (val terug op
   Initiate checkout als er minder dan 10 aankopen per maand zijn).
   - Doelgroep: websitebezoekers 30 dagen, Instagram-interactie 60 dagen, wie 50% van een
     video zag in 30 dagen. Betalende klanten uitsluiten (klantlijst uit Mollie, maandelijks).
   - Advertenties: W1 "Zo werkt het" en G4 "Gewoon duidelijk" (de enige met de prijs).
   - Frequentie boven 4 per week: een nieuwe advertentie erbij.

**Beslismoment eind februari** (ongeveer €540 uitgegeven):

| Uitkomst | Wat je doet |
|---|---|
| CAC ≤ €12 over minstens 30 klanten | Naar fase 2 |
| CAC tussen €12 en €15 | Nog één maand €180. Eerst de pagina en de advertenties verbeteren |
| CAC boven €15, of minder dan 20 klanten | Niet opschalen. Blijf op €180 en leg de tijd in organisch en gemeenten (scenario Voorzichtig) |

Dit is de stopregel uit de pitch. Met deze regel raak je de lening nauwelijks aan; zonder deze
regel (scenario Tegenvaller) gaat er tot €4.242 van de lening op.

## Fase 2: Herhalen (mrt t/m aug 2027, €1.000 per maand)

Doel: laten zien dat €12 per klant ook bij vijf keer zoveel budget blijft staan.

- **Opbouwen in stappen**, niet in één keer: week 1 €15 per dag, week 2 €22, vanaf week 3 €33.
  Daarna hoogstens 20% per keer verhogen, en niet vaker dan elke 3 dagen.
- **Verdeling per dag:** koud €25, warm €5, test €3.
- **Koud:** blijft één ad set. Zodra er 50 aankopen per maand via de pixel binnenkomen, het
  optimalisatie-event van Initiate checkout naar Purchase zetten (of een Advantage+-
  verkoopcampagne starten naast de oude en na twee weken de beste houden).
- **Test (`BB_Test_ABO`):** een aparte ad set van €3 per dag met vast budget per advertentie, voor
  2 nieuwe concepten per maand. Een concept dat na €30 minstens zo goedkoop een Initiate checkout
  oplevert als de beste in koud, gaat naar koud.
- **Warm:** zoals fase 1, met meer variatie (W1, G4, G10 vliegtuigje, G2 draaiknop).
- **Seizoenshaken** inplannen: januari zorgpremie en nieuwe jaar, maart/april
  belastingaangifte, juni vakantie ("rekening komt terwijl je weg bent"), september
  terug naar school, november Black Friday en achteraf betalen.
- **Meten:** controleer of de Conversions API (server-side) echt aanstaat; zonder die mist
  Meta een deel van de aankopen en stuurt het slechter.

## Fase 3: Opschalen (vanaf sep 2027, €2.000 per maand)

Alleen als de CAC in fase 2 twee maanden op rij op €12 of lager bleef.

- **Verdeling per dag:** koud €52, warm €8, test €6.
- **Breder:** leeftijd tot 65 erbij (voor "Rustig op tijd"), klantlijst als suggestie in de
  Advantage+ doelgroep, Facebook-feed meer ruimte.
- **Tweede kanaal, klein:** €200 per maand Google Search op zoektermen als "rekeningen vergeten",
  "aanmaning voorkomen", "herinnering rekening betalen". Na twee maanden houden als de CAC
  ≤ €12 is.
- **Elke maand** 2 tot 4 nieuwe advertenties; meer dan 3 tegelijk in koud blijft het maximum per
  boodschap.
- **Remmen:** CAC 4 weken boven €15, dan een fase terug.

## Doelgroepen testen: via de advertentie, niet via de targeting

Groepen als mensen met ADHD of mensen in een schuldtraject kun je bij Meta niet apart targeten:
interesses over gezondheid en financiële situatie zijn grotendeels weggehaald, en een advertentie
mag niet zeggen of suggereren dat de kijker zo'n kenmerk heeft ("Heb jij ADHD?", "Zit je in de
schulden?"). Met €4 per dag levert opsplitsen in losse advertentiesets ook geen betrouwbare uitslag
op: elke set krijgt te weinig geld om de leerfase uit te komen.

Daarom: één brede advertentieset, en elke advertentie spreekt één groep aan met een eigen hoek.
Meta zoekt zelf wie erop reageert. Per `utm_content` zie je in Mollie welke hoek klanten oplevert.

| Groep | Hoek in de advertentie (zonder de groep te benoemen) | Advertentie |
|---|---|---|
| Starters, op jezelf wonen | Zeven nieuwe rekeningen na één huurcontract | K3 |
| Bang voor kosten | Rekening van €12 kan €52 worden | K2 |
| Weer zelf betalen na een traject | Rust, regie, jij kiest wanneer | G1, G7 (reserve G3, G5, G9, G12) |
| Vol hoofd, uitstellen, vergeten (o.a. ADHD) | "Niet vergeten, je hoofd zat gewoon vol"; geen wilskracht nodig | Nog te maken |

Bereik bij deze groepen verder via wat wel mag:
- ADHD: creators en coaches die zelf over ADHD praten, met een eigen code; organisch.
- Schuldtraject: via coaches en organisaties (het gemeentenspoor) en de Geldfit-regel in captions.

Een echte A/B-test (Meta-experiment) pas in fase 2, in de test-advertentieset: twee hoeken tegen
elkaar, elk minstens €100, uitslag op kosten per Initiate checkout. Leeftijd (21–30 tegen 31–55) mag
wel als aparte test.

## Regels die altijd gelden

- Spreek de kijker nooit aan op zijn financiële situatie ("heb jij schulden?"). Meta keurt dat
  af en het past niet bij de toon. Geen beloftes over schulden of kosten.
- Geen AI-uitbreidingen of automatische tekstvarianten van Meta: het merk en de feiten moeten
  kloppen.
- Elke advertentie heeft een eigen `utm_content`, zodat je in Mollie per advertentie de klanten
  ziet.
- Nooit meer uitgeven dan er die maand op de rekening staat (zo rekent de prognose ook).

## Organisch: de 30 aanmeldingen per maand zonder advertenties

De prognose rekent op 30 per maand vanaf de eerste maand. Dat is de grootste aanname in het
plan. Het komt uit:

- 3 tot 4 Reels per week organisch op Instagram en TikTok (de dagelijkse concepten zijn er al).
- De gratis route (`?try=1`) en een uitlegvideo om door te sturen.
- Creator-codes: 3 tot 5 kleine creators (geld, studenten, op jezelf wonen) met een eigen code.
- Doorverwijzen: "stuur door naar iemand die dit ook vergeet".
- Organisaties: elke coach die het laat zien, brengt ook mensen die zelf betalen.

Meet het apart: nieuwe betalende klanten zonder `utm_source=meta`. Blijft dat in februari ver
onder de 30, dan zit je eerder op Voorzichtig dan op Basis, ook als de CAC klopt.

## Maandelijks budget naast de prognose (Basis)

| Maand | Advertenties | Waarvan koud / warm / test | Nieuwe klanten via ads |
|---|---|---|---|
| dec 2026 | €180 | 120 / 60 / 0 | 15 |
| jan 2027 | €180 | 120 / 60 / 0 | 15 |
| feb 2027 | €180 | 120 / 60 / 0 | 15 |
| mrt 2027 | €1.000 (opbouw) | 760 / 150 / 90 | 83 |
| apr t/m aug 2027 | €1.000 | 760 / 150 / 90 | 83 |
| vanaf sep 2027 | €2.000 | 1.560 / 240 / 200 | 167 |

In het dashboard staat per maand wat dit oplevert aan klanten en saldo.
