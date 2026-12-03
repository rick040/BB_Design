Campagnecode: W2b · Campagne: bb_warm_2612

# BetaalBuddy · Instagram Reel-ad, Meta-campagne 2612, W2b

## "Herinneringen zonder AI"

**In één zin:** voor mensen die Buddy al zagen en twijfelen wat er met hun rekening gebeurt: er leest geen AI mee, Buddy pakt met vaste regels alleen bedrag en datum, de mail gaat weg, en het komt van een klein Nederlands bedrijf.

Vervangt W2 "Brief van de maker" in de warme laag (besluit Rick, 3 dec 2026: liever de AI-vraag plus "Nederlands bedrijf" dan "wie zit hierachter").

| | |
|---|---|
| Formaat | 9:16 Reels 1080×1920 (`BB-W2bGeenAI-Reel`) · 4:5 feed 1080×1350 (`BB-W2bGeenAI-Feed`) |
| Lengte | 12,6 s (4 scènes, 30 fps), alles aan te passen in Remotion Studio |
| Laag | Warm, campagne bb_warm_2612, retargeting |
| USP | `geen-ai` (nog nooit gebruikt volgens CONCEPTEN.md) |
| Safe zone | `adSafeZone` aan (default) |
| Geluid | Werkt zonder geluid. Voice-over is een extra laag |
| Code | `src/geen-ai/` · Studio-map `Campagne2612-W2b-GeenAI` · eigen overgang `src/geen-ai/ruleWipe.tsx` |

Hergebruik-check: geen bestaand concept gaat over AI. Concept 3 en W3 gaan over toegang (geen koppeling), niet over hoe de rekening gelezen wordt. Nieuw gebouwd.

### Hoe dit verschilt van de eerdere concepten

| | Concept 3 | W1 | W2 (brief) | **W2b** |
|---|---|---|---|---|
| Invalshoek | Privacy: geen mailboxkoppeling | Uitleg in drie stappen | Wie zit erachter | **Leest er AI mee? Nee: vaste regels, Nederlands bedrijf** |
| Visueel systeem | Wazig tegenover scherp | Telefoon-mockup | Typende brief | **Document met markeerstift, chips die eruit springen, postzegel met poststempel** |
| Rol van Buddy | Slaapmasker | Kijkt mee, loopt stappen af | Klein in de hoek | **Duwt het AI-label weg; kijkt mee als de regels het bedrag en de datum aanstrepen; springt bij het poststempel** |
| Einde | Regie | Start met Buddy | Handtekening | **Vertrouwen: geen AI, geen bankkoppeling** |
| Slotbeeld | Op knop | Springt over 1, 2, 3 | Hoek | **Buddy valt van boven op de knop, knop veert in** |
| Overgangen | wipe, focus pull | sheet omhoog, slide | geen | **liniaal-wipe omlaag en omhoog (gele lijn = "vaste regel")** |

---

## Storyboard (gemeten tijden)

### 1 · Hook: "Leest er AI mee met je rekening?" (0,00 tot 3,30 s) · licht
- Frame 0: kop, een rekening (Zorgverzekeraar, €128,95, vervalt vr 18 dec) en een zwart label "✦ AI-model" dat over de rekening scant (grijze scanbalk).
- 1,13 s: Buddy springt van linksonder op de rekening.
- 1,67 s: Buddy landt en duwt het AI-label weg; de scan stopt.
- 1,87 s: gele streep door het label; 2,33 s: het label valt van het scherm.

### 2 · "Buddy leest met vaste regels." (2,90 tot 7,30 s) · liniaal-wipe omlaag naar blauw
- De doorgestuurde mail met "Te betalen €128,95" en "Vervaldatum 18-12-2026".
- 3,70 s: gele markeerstreep onder het bedrag; 4,17 s: chip "Bedrag €128,95" springt eruit.
- 4,50 s: markeerstreep onder de datum; 4,97 s: chip "Datum vr 18 dec".
- 5,57 s: de mail valt weg; de chips schuiven naar het midden, Buddy springt eronder.
- 6,23 s: subregel "Bedrag en datum eruit. Mail weg."

### 3 · "Van een klein Nederlands bedrijf." (6,90 tot 10,20 s) · liniaal-wipe omhoog naar licht
- 7,03 s: postzegel "Gemaakt in Geldrop · Nederland" valt op zijn plek.
- 8,03 s: rond poststempel "GELDROP · NEDERLAND · NL" slaat erop; Buddy springt mee.
- 8,63 s: chip "KvK 89078802".

### 4 · CTA (9,80 tot 12,60 s) · liniaal-wipe omlaag naar blauw
- Woordmerk, knop "Activeer Buddy", Buddy valt van boven op de knop; subregel "Geen AI. Geen bankkoppeling."

---

## Copyregels en open controles
- Geen gratis, geen prijs in beeld, geen rood (accent geel), geen merknamen. Copycheck: zie onderaan.
- "Geen AI" klopt met de README van EmailTool: geen aanroep naar een externe AI-dienst, gecontroleerd door `scripts/check_no_ai.py` bij elke release.
- "Nederlands bedrijf": PRJCT Agency, Geldrop, KvK 89078802. **Niet** zeggen dat gegevens in Nederland blijven: Postmark (VS) ontvangt de mail en houdt bezorglogs.
- Niet zeggen dat het nauwkeuriger is dan AI; zonder AI komen er juist vaker terugvragen.
- Open: bestemmings-URL (zie Ads Manager).

## Voice-over (ElevenLabs, Multilingual v2)

Doellengte mp3: ±10,5 tot 11,5 s. Schrijf "AI" als "A.I." zodat de stem "aa-ie" zegt.

```
Leest er A.I. mee met je rekening? Bij Buddy niet. Vaste regels: alleen het bedrag en de datum. De mail gaat weg. Gemaakt door een klein Nederlands bedrijf. Activeer Buddy.
```

| Start (s) | Zin | Beeld (frame-exact) |
|---|---|---|
| 0,1 | Leest er A.I. mee met je rekening? | Kop + scannend AI-label (frame 0) |
| 2,3 | Bij Buddy niet. | Streep door het label 1,87 s, label valt 2,33 s |
| 3,4 | Vaste regels: alleen het bedrag en de datum. | Markeerstreep bedrag 3,70 s, datum 4,50 s |
| 6,2 | De mail gaat weg. | Mail valt weg 5,57 s, subregel 6,23 s |
| 7,4 | Gemaakt door een klein Nederlands bedrijf. | Postzegel 7,03 s, poststempel 8,03 s |
| 10,3 | Activeer Buddy. | Knop 10,40 s |

Spreektijden zijn een schatting. Te lang: speed 1,05 tot 1,1. Te kort: zet `<break time="0.3s" />` na "niet." en na "weg.".

## Caption (Reels, organisch)

```
Leest er AI mee met je rekening? Bij Buddy niet. 🙅

Buddy zoekt met vaste regels alleen het bedrag en de datum ✍️
📩 Jij stuurt je rekening door
📅 Buddy zet de datum in je agenda
🗑️ De mail gaat daarna weg

Geen app. Geen bankkoppeling. Gemaakt door een klein bedrijf uit Geldrop.

👉 Activeer je Buddy via de link in bio

#betaalbuddy #privacy #rekeningen #geldzaken #budgetteren
```

## Ads Manager
- **Primaire tekst:** Leest er AI mee met je rekening? Bij Buddy niet. Vaste regels pakken het bedrag en de datum, de mail gaat weg. (108 tekens)
- **Kop:** Herinneringen zonder AI
- **Beschrijving:** Geen AI. Geen bankkoppeling.
- **Knop:** Meer informatie
- **URL:** een pagina die uitlegt dat het zonder AI werkt (bijvoorbeeld /docs/wat-wij-lezen als die live staat), anders `https://betaalbuddy.nl/start-met-betaalbuddy/?utm_source=meta&utm_medium=paid_social&utm_campaign=bb_warm_2612&utm_content=w2b_geenai`

## Bestanden
`renders/BB_W2b_GeenAI_reel.mp4` · `renders/BB_W2b_GeenAI_feed.mp4` · `renders/BB_W2b_GeenAI_cover.png` (frame 58)
npm: `render:geen-ai`, `render:geen-ai:feed`, `still:geen-ai`
