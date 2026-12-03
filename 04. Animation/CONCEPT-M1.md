# BetaalBuddy · Meta-ad M1 (campagne `BB_MaandGratis_2612`)

## "Een maand op ons."

**In één zin:** je eerste maand Buddy is een cadeau: Buddy trekt het lint los, de maand vult zich met doorgestuurde rekeningen die op hun dag een seintje geven, en een bon laat eerlijk zien wat het daarna kost (€3,49 per maand, geen automatische incasso).

| | |
|---|---|
| Formaat | 9:16 Reels/Stories 1080×1920 (`BB-M1MaandGratis-Reel`) · 4:5 feed 1080×1350 (`BB-M1MaandGratis-Feed`) |
| Statics | `BB-M1Cadeau-Static-Feed` / `-Story` en `BB-M1Bon-Static-Feed` / `-Story` (exporteer frame 59) |
| Lengte | 12,8 s (4 scènes, 30 fps, 384 frames), alles aan te passen in Remotion Studio |
| Doel | Aanmelden voor de gratis maand (Meta-event StartTrial), aanbodcampagne naast koud en warm |
| Geluid | Werkt zonder geluid. Voice-over en caption staan onderaan |
| adSafeZone | Aan (betaalde Reels): koppen, bon en knop blijven tussen y 280 en 1250 |

### Hoe dit verschilt van de eerdere concepten

| | K2 Twaalf | K3 Eigen huis | W1 Zo werkt het | A1 Vol hoofd | **M1 Een maand op ons** |
|---|---|---|---|---|---|
| Invalshoek (USP) | prijs: aanmaning | doelgroep: op jezelf | uitleg | vol hoofd | **aanbod: eerste maand gratis, met eerlijke voorwaarden** |
| Visueel systeem | rollend bedrag | kaarten worden tegels | telefoon-mockup | browsertabbladen | **cadeauverpakte kalenderpagina, daarna een bon** |
| Rol van Buddy | springt op rekening | vangt en gooit kaarten | kijkt mee | vangt tab | **trekt het lint los, hupt bij elk seintje, hangt aan de bon zodat die uitrolt** |
| Einde | terugspoelen | volle maand | actie + prijs | opluchting | **de voorwaarden: daarna €3,49, geen incasso** |
| Slotbeeld (CTA) | Buddy naast €12 | sleutel op hoofd | springt over stappen | leunt tegen knop | **Buddy is zelf het cadeau: de strik valt op zijn hoofd** |
| Overgangen | rol-cut | deuren, flip | sheet, slide | tab-open, tab-dicht | **lint-kruis (scène opent uit het lint), afscheuren (scheurkalender)** |

---

## Storyboard (gemeten)

### 1 · Hook: "Een maand lang niks vergeten." (0,0 tot 3,4 s) · licht
- Frame 0: kop staat, kalenderpagina "Jouw eerste maand" ingepakt met geel lint en strik, label **Gratis · eerste maand** wiebelt, blauwe Buddy houdt een uiteinde van het lint vast.
- 0,33 s Buddy kijkt van het label naar de kijker · 1,0 s subregel "Je eerste maand Buddy is gratis."
- 2,33 s Buddy trekt aan het lint, strik gaat los · 2,47 s label valt eraf.

### 2 · "Stuur ze door. Buddy zet ze klaar." (3,0 tot 7,4 s) · lint-kruis naar blauw
- 3,0 s de nieuwe scène opent uit het kruis van het lint (precies op de knoop).
- 3,47 s drie doorgestuurde rekeningen vallen in hun dag: Telefoonprovider €22,50 (8), Zorgverzekeraar €128,95 (18), Energieleverancier €87,60 (26).
- 4,6 tot 6,7 s een gele ring loopt dag voor dag door de maand; op elke rekeningdag een vinkje, een seintje "BetaalBuddy · Zorgverzekeraar · €128,95 · jij kiest", en Buddy hupt.

### 3 · "En na die maand?" (7,0 tot 10,4 s) · afscheuren naar licht
- 7,0 s de maand scheurt af als een kalenderblaadje.
- 7,27 s Buddy hangt aan de bon en trekt hem met zijn gewicht uit de gleuf: Eerste maand €0,00 · Betalen Per factuur · Opzeggen Eén mail · **Daarna per maand €3,49**.
- 9,0 s gele stempel **Geen incasso** ernaast · 9,73 s Buddy knippert.
- De bon beantwoordt de kop "En na die maand?": daarom staat hier de prijs ná de gratis maand groot, en geen "Gratis"-stempel (aangepast op feedback van Rick, 4 dec). De Bon-static houdt "Vandaag betaal je €0,00" met de stempel Gratis, want daar is dat de kop.

### 4 · CTA (10,0 tot 12,8 s) · lint-kruis naar blauw
- 10,13 s witte Buddy · 10,47 s woordmerk · 10,6 s de gele strik valt op Buddy's hoofd, ogen blij.
- 10,87 s knop **Start je gratis maand** · 11,27 s "Daarna €3,49 per maand. Geen app. Geen bankkoppeling."

### Statics
- **Cadeau** (feed en story): kop "Je eerste maand Buddy is gratis.", ingepakte maand met label, subregel "Daarna €3,49 per maand. Geen automatische incasso."
- **Bon** (feed en story): kop "Vandaag betaal je €0,00.", de bon met "Vandaag betaal je €0,00" en stempel Gratis (eigen bon-props in `defaultBonStatic`), subregel "Je eerste maand is gratis. Geen app. Geen bankkoppeling."

---

<!-- copycheck:off -->
## Copyregels
- **Nieuw besluit (Rick, 3 dec 2026):** de eerste maand is gratis. "gratis" mag daarom in deze campagne, alleen als "eerste maand gratis" en altijd met de voorwaarden in beeld of tekst: daarna €3,49 per maand, geen automatische incasso, opzeggen met één mail. Nooit "probeer gratis", "gratis app" of "altijd gratis".
- Prijs €3,49 (pakket Buddy, met reminder in je agenda); nooit "vanaf €2,99".
- Geen rood (accent geel), geen merknamen, geen "7 en 2 dagen", geen "30 dagen geld terug", geen gedachtestreepjes.
- Copycheck: alle treffers zijn "gratis" (dit aanbod) en "€3,49 per maand" (prijs hoort bij het aanbod). Geen andere treffers.
<!-- copycheck:on -->

## Voice-over (ElevenLabs, Multilingual v2, Speed 1.0)

Doellengte mp3: ca. 12,2 s (video 12,8 s). De beeldmomenten zijn gemeten, de spreektijden geschat.

```
<break time="0.2s" /> Je eerste maand Buddy is gratis. <break time="0.9s" /> Stuur je rekening door. Buddy zet hem in je agenda. <break time="0.5s" /> Daarna drie euro negenenveertig per maand. Geen incasso. <break time="0.1s" /> Start je gratis maand.
```

**Opgenomen (4 dec):** ElevenLabs, stem Roos, model eleven_v4 (11,39 s). v4 negeert de breaks, dus elke zin is uit de opname geknipt en op zijn beeldmoment gezet (`public/vo/maand-gratis/timing.json`, bron `elevenlabs-raw.mp3`), daarna -16 LUFS. Staat als `voiceOver` in het schema en zit in beide MP4's.

| Start (s, gemeten) | Zin | Beeld (frame-exact) |
|---|---|---|
| 0,24 | Je eerste maand Buddy is gratis. | Kop en cadeau met label Gratis, subregel op 1,0 s |
| 3,12 | Stuur je rekening door. | Lint gaat open (3,0 s), kop "Stuur ze door." |
| 4,60 | Buddy zet hem in je agenda. | Rekeningen in de maand, de dagen lopen, seintjes vanaf 4,6 s |
| 7,11 | Daarna drie euro negenenveertig per maand. | Kalender scheurt af (7,0 s), bon rolt uit tot €3,49 |
| 9,94 | Geen incasso. | Stempel Geen incasso staat (9,0 s) |
| 11,05 | Start je gratis maand. | Strik op Buddy (10,6 s), knop (10,9 s) |

Nieuwe opname? Zet de mp3 in `public/vo/maand-gratis/`, pas de knippunten in `timing.json` aan en bouw `voice-over.mp3` opnieuw (de stappen staan in de commit van 4 dec), of zet `voiceOver` in Studio op een eigen bestand.

## Caption (Reels, organisch)

```
Je eerste maand Buddy is gratis. 🎁 Een maand lang kijken of het bij je past, zonder dat je iets betaalt.

📩 Stuur je rekening door naar je eigen Buddy-adres
📅 Buddy zet de betaaldatum in je agenda
🔔 Je krijgt een seintje op het moment dat jij kiest

Daarna €3,49 per maand. Geen automatische incasso: je krijgt elke maand een factuur. Opzeggen doe je met één mail.

Geen app. Geen bankkoppeling.

👉 Start je gratis maand via de link in bio.

Betaalbuddy is geen schuldhulp en betaalt niets voor je. Zorgen over geld? Bel gratis en anoniem met Geldfit: 0800-8115.

#betaalbuddy #rekeningen #geldzaken #opjezelfwonen #administratie
```

## Advertenties (Ads Manager)

Volledige instellingen: `07. Groei/advertenties/CAMPAGNE-MAAND-GRATIS-2612.md`.

| Advertentie | Media | Primaire tekst | Kop | Beschrijving | Knop | utm_content |
|---|---|---|---|---|---|---|
| `BB_M1_MaandGratis` | `BB_M1_MaandGratis_reel.mp4` / `_feed.mp4` | Je eerste maand Buddy is gratis. Stuur je rekening door, Buddy zet hem in je agenda met een seintje wanneer jij wilt. (117) | Eerste maand gratis | Daarna €3,49 p/m. Geen incasso. | Aanmelden | `m1_video` |
| `BB_M1_Cadeau` | `BB_M1_Cadeau_static_story.png` / `_feed.png` | Een maand lang niks vergeten, en het kost je niks. Stuur je rekeningen door, Buddy zet ze in je agenda. (103) | Je eerste maand is gratis | Daarna €3,49 p/m. Geen incasso. | Aanmelden | `m1_cadeau` |
| `BB_M1_Bon` | `BB_M1_Bon_static_story.png` / `_feed.png` | Vandaag betaal je €0,00. Daarna €3,49 per maand, zonder automatische incasso. Opzeggen doe je met één mail. (107) | Eerste maand gratis, daarna €3,49 | Geen app. Geen bankkoppeling. | Aanmelden | `m1_bon` |

## Code
`src/maand-gratis/`: `schema.ts`, `MaandGratisAd.tsx` (video en statics), `wipes.tsx` (lint-kruis en afscheuren), `components/Gift.tsx`, `scenes/{Hook,Maand,Bon,Cta}Scene.tsx`. Geen gedeelde code aangepast. Scripts: `npm run render:maand-gratis`, `render:maand-gratis:feed`, `still:maand-gratis:statics`. Cover: frame 30.

## Open controles
- **Gratis route op de site** moet live zijn vóór de advertenties aangaan: aanmelden zonder te betalen, eerste factuur na 30 dagen. De onboarding zegt nu nog "Nu €3,49 voor je eerste maand".
- **Geen automatische incasso** staat in beeld en tekst. Kiest Rick alsnog voor incasso, dan bon, statics, caption en advertentieteksten aanpassen.
- **Opzeggen met één mail** (stop@) en **elke maand een factuur**: kloppen met de onboarding v5.4/v5.5.
- **Geldfit-regel** in de caption: akkoord van Rick staat nog open.
