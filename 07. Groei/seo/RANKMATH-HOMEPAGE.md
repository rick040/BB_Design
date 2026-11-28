# Rank Math: homepage betaalbuddy.nl

Invullen in WordPress: pagina **BetaalBuddy home** → Rank Math-paneel (rechtsboven of onder de editor).

## 1. Algemeen (tab "General" → "Edit Snippet")

| Veld | Invullen | Lengte |
|---|---|---|
| **Title** | `Betaalherinnering voor je rekeningen per mail \| Betaalbuddy` | 59 tekens (max. 60) |
| **Permalink** | laat leeg (homepage) | |
| **Description** | `Stuur je rekening door en krijg 7 en 2 dagen vooraf een betaalherinnering per mail en in je agenda. Geen app, geen AI, niemand leest je inbox. €3,49 p/m.` | 153 tekens (max. 160) |

Alternatieve titel als je liever de belofte voorop zet: `Nooit meer een rekening vergeten | Betaalbuddy` (46 tekens).

## 2. Focus keyword

- **Focus keyword:** `betaalherinnering`
- **Extra keywords** (komma-gescheiden, Rank Math laat er vier toe in de gratis versie):
  `rekening vergeten, herinnering rekening betalen, incassokosten voorkomen, facturen in agenda`

Rank Math wil het focus keyword ook in de paginatekst zien. In de homepage staat nu "seintje" en "herinnering", niet letterlijk "betaalherinnering". Zie punt 7.

## 3. Social (tab "Social")

**Facebook (Open Graph), wordt ook gebruikt door WhatsApp, LinkedIn en iMessage**

| Veld | Invullen |
|---|---|
| Title | `Je rekeningen op tijd betaald. Zonder dat iemand je inbox leest.` |
| Description | `Stuur je rekening door naar je eigen Buddy-adres. Je krijgt 7 en 2 dagen vooraf een seintje per mail en in je agenda. Probeer gratis met je eigen rekening.` |
| Image | `betaalbuddy-og-1200x630.jpg` (1200 × 630, upload in de mediabibliotheek) |
| Image alt-tekst (in de mediabibliotheek) | `Betaalbuddy: je rekeningen op tijd betaald, zonder dat iemand je inbox leest` |

**Twitter / X**: zet "Use Data from Facebook Tab" aan, kaarttype **Summary Card with Large Image**.

## 4. Schema (tab "Schema" → Schema Generator)

Kies **Software Application** en vul in:

| Veld | Invullen |
|---|---|
| Headline / Name | `Betaalbuddy` |
| Description | `Betaalherinnering voor rekeningen die per mail binnenkomen. Je stuurt een rekening door naar je eigen adres en krijgt 7 en 2 dagen vooraf een mail, en de vervaldatum in je agenda. Zonder app, zonder AI, zonder toegang tot je inbox.` |
| Operating System | `Web` |
| Application Category | `FinanceApplication` |
| Price | `3.49` |
| Price Currency | `EUR` |
| Rating / reviews | **Leeg laten.** Er zijn nog geen echte reviews; verzonnen sterren zijn in strijd met de regels van Google. |

Onder Rank Math → Titels & Meta → **Local SEO / Knowledge Graph** (één keer voor de hele site):

| Veld | Invullen |
|---|---|
| Person or Company | Organization |
| Name | `Betaalbuddy` |
| Logo | het logo (vierkant, minimaal 112 × 112 px) |
| URL | `https://betaalbuddy.nl` |
| Social profiles | `https://www.instagram.com/betaalbuddy/`, `https://www.linkedin.com/company/betaal-buddy/` |

## 5. Vragen als FAQ-schema (optioneel)

Rank Math leest de inhoud van een Oxygen Code Block niet, dus het FAQ-blok van Rank Math werkt hier niet. Wil je de vragen toch als gestructureerde data aanbieden, plak dan onderstaand stuk **onderaan in het Code Block** van de homepage (na de `</script>` en vóór `EINDE HOMEPAGE`).

Let op: Google toont sinds 2023 FAQ-uitklappers in de zoekresultaten bijna alleen nog voor overheids- en zorgsites. Het kan geen kwaad, maar verwacht er geen zichtbare winst van.

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {"@type": "Question", "name": "Moet ik mijn bankgegevens of inlog delen?",
     "acceptedAnswer": {"@type": "Answer", "text": "Nee. Betaalbuddy koppelt niet met je bank en vraagt geen inlog of PSD2-toestemming. Je stuurt zelf een mail door naar je eigen Buddy-adres. Dat is het enige wat wij zien."}},
    {"@type": "Question", "name": "Werkt het met Gmail, Outlook, iCloud of Proton?",
     "acceptedAnswer": {"@type": "Answer", "text": "Ja, met elk mailprogramma dat kan doorsturen."}},
    {"@type": "Question", "name": "Wat als Buddy mijn rekening niet goed leest?",
     "acceptedAnswer": {"@type": "Answer", "text": "Dan zetten we niets in je agenda, maar krijg je een korte mail met de vraag of je het bedrag of de datum zelf wilt doorgeven. Je antwoordt gewoon op die mail. We raden nooit."}},
    {"@type": "Question", "name": "Moet ik een app installeren of een account maken?",
     "acceptedAnswer": {"@type": "Answer", "text": "Nee. Er is geen app, geen inlogscherm en geen wachtwoord. Alles gaat per mail."}},
    {"@type": "Question", "name": "Hoe komt het in mijn agenda?",
     "acceptedAnswer": {"@type": "Answer", "text": "Bij je aanmelding krijg je een agendalink. Die voeg je één keer toe in Google Agenda, Apple Agenda of Outlook. Daarna verschijnen de vervaldatums er vanzelf in, ook op je telefoon."}},
    {"@type": "Question", "name": "Leest er een AI mee?",
     "acceptedAnswer": {"@type": "Answer", "text": "Nee. Een vast regelsysteem zoekt naar het bedrag en de vervaldatum. Het doet elke dag hetzelfde en verzint niets. Je mail gaat nooit naar een externe AI- of OCR-dienst."}},
    {"@type": "Question", "name": "Wat kost het, en hoe zeg ik op?",
     "acceptedAnswer": {"@type": "Answer", "text": "€3,49 per maand. Je betaalt de eerste maand bij het aanmelden, daarna krijg je elke maand een factuur per mail. Opzeggen doe je met één mailtje. Ben je binnen 30 dagen niet tevreden, dan krijg je je geld terug."}}
  ]
}
</script>
```

## 6. Geavanceerd (tab "Advanced")

| Veld | Invullen |
|---|---|
| Robots Meta | **Index**, Follow (geen noindex aanvinken) |
| Advanced Robots | Max Snippet `-1`, Max Video Preview `-1`, Max Image Preview `Large` |
| Canonical URL | leeg laten (Rank Math vult `https://betaalbuddy.nl/` zelf in) |

Controleer ook dat `www.betaalbuddy.nl` doorstuurt naar `betaalbuddy.nl`. Dat doet hij nu al (gecontroleerd), dus er is maar één versie van de homepage.

## 7. Waarom de Rank Math-score laag kan blijven

Rank Math beoordeelt de tekst in de WordPress-editor. Wat in een Oxygen Code Block staat, ziet de analyse vaak niet. Een rode of oranje score zegt dan niets over wat Google ziet, want Google leest de pagina zoals die wordt weergegeven. Vertrouw op de velden hierboven in plaats van op het cijfer.

Wil je het focus keyword ook in de tekst, dan is één kleine aanpassing genoeg. Bijvoorbeeld de eerste zin onder de kop:
> Stuur je rekening door naar je eigen Buddy-adres. Je krijgt **een betaalherinnering per mail**, 7 en 2 dagen vooraf, en de datum staat in je agenda.
