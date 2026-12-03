Campagnecode: W3 · Campagne: bb_warm_2612

# BetaalBuddy · Instagram Reel-ad, Meta-campagne 2612, W3

## "Niks koppelen"

**In één zin:** voor wie geen app in zijn bank of mailbox wil: de twee toegangsknoppen worden doorgestreept en vallen weg, je stuurt alleen de rekening door die je wilt onthouden, Buddy pakt de datum en de mail verdwijnt.

Brief uit PM-150 (sprint 2), op 3 dec 2026 naar voren gehaald.

| | |
|---|---|
| Formaat | 9:16 Reels 1080×1920 (`BB-W3NiksKoppelen-Reel`) · 4:5 feed 1080×1350 (`BB-W3NiksKoppelen-Feed`) |
| Lengte | 10,8 s (3 scènes, 30 fps) |
| Laag | Warm, campagne bb_warm_2612, retargeting |
| USP | `geen-koppeling` |
| Safe zone | `adSafeZone` aan (default) |
| Geluid | Werkt zonder geluid. Voice-over (ElevenLabs, stem Roos) zit erin: `public/vo/niks-koppelen/voice-over.mp3`, prop `music` |
| Code | `src/niks-koppelen/` · Studio-map `Campagne2612-W3-NiksKoppelen` · eigen overgang `src/niks-koppelen/zoomThrough.tsx` |

### Afwijkingen van de brief
- Scène 1 en 2 uit de brief zijn één scène van 4,6 s: de vraag "Je bank koppelen? Je mailbox delen?" staat op frame 0 (de pijn moet er meteen zijn), daarna wordt de kop "Niet bij Buddy." zodra de knoppen weg zijn.
- De knoppen zijn nagebouwd in de vorm van asset 34, maar blauw op licht, met een bank- en een mail-icoon.
- De datumchip is "vervalt vr 18 dec" (zelfde voorbeeldrekening als W2b).

### Hoe dit verschilt van concept 3 (ook geen-koppeling)
| | Concept 3 | **W3** |
|---|---|---|
| Visueel systeem | Wazig tegenover scherp, toestemmingsvenster | **Toegangsknoppen die worden doorgestreept en wegvallen; mail die oplost tot één datumchip** |
| Rol van Buddy | Slaapmasker omlaag/omhoog | **Komt op als de knoppen weg zijn; kijkt omhoog naar de mail, ogen dicht van plezier als alleen de datum overblijft; gluurt aan het eind achter de knop vandaan** |
| Overgangen | wipe, focus pull | **zoom-through (nieuw), slide omhoog** |

---

## Storyboard (gemeten tijden)

### 1 · Hook (0,00 tot 4,60 s) · licht
- Frame 0: kop "Je bank koppelen? Je mailbox delen?" met twee knoppen "Koppel je bank" en "Geef toegang tot je mailbox" die zacht pulseren.
- 1,20 s: gele streep door de bankknop; 1,60 s: door de mailboxknop.
- 2,07 s en 2,27 s: de knoppen vallen weg.
- 2,80 s: kop "Niet bij Buddy."; 3,00 s: Buddy springt op.

### 2 · "Je stuurt alleen wat je wilt onthouden." (4,20 tot 8,60 s) · zoom-through naar blauw
- 4,47 s: mailrij Zorgverzekeraar schuift in; 4,93 s: pill "→ jouwcode@in.betaalbuddy.nl".
- 5,53 s: de mail gaat naar Buddy, Buddy kijkt omhoog.
- 6,27 s: gele chip "vervalt vr 18 dec" springt eruit.
- 6,60 s: de mail lost op; 6,87 s: subregel "Buddy pakt de datum. De mail gaat weg."; Buddy knijpt zijn ogen blij dicht.

### 3 · CTA (8,20 tot 10,80 s) · slide omhoog
- Woordmerk, knop "Zo werkt het", Buddy gluurt achter de knop vandaan; subregel "Geen bankkoppeling. Geen mailbox."

---

## Copyregels en open controles
- Geen gratis, geen prijs in beeld, geen rood, geen merknamen. Geen "inbox scannen".
- "€3,49 per maand, 30 dagen geld terug" alleen in de Ads Manager-beschrijving (PM-150).
- Open: staat https://betaalbuddy.nl/privacy-geen-mailboxkoppeling/ live?

## Voice-over (ElevenLabs, Multilingual v2)

Opgenomen mp3: 9,9 s (stem Roos, 3 dec 2026), staat onder de video. Gemeten starttijden in de tabel.

```
Je bank koppelen? Je mailbox delen? <break time="0.4s" /> Niet bij Buddy. <break time="0.7s" /> Je stuurt alleen wat je wilt onthouden. Buddy pakt de datum, de mail gaat weg. Zo werkt het.
```

| Start (s) | Zin | Beeld (frame-exact) |
|---|---|---|
| 0,0 | Je bank koppelen? Je mailbox delen? | Kop + knoppen (frame 0), strepen 1,20 en 1,60 s |
| 2,8 | Niet bij Buddy. | Kop wisselt 2,80 s, Buddy 3,00 s |
| 4,1 | Je stuurt alleen wat je wilt onthouden. | Mail schuift in 4,47 s, doorstuur-pill 4,93 s |
| 6,4 | Buddy pakt de datum, de mail gaat weg. | Datumchip 6,27 s, mail lost op 6,60 s |
| 9,0 | Zo werkt het. | Knop 8,73 s |

Starttijden gemeten uit de opgenomen mp3.

## Caption (Reels, organisch)

```
Een app die in je bank of je mailbox meekijkt? Hoeft niet. 🔒

Bij Buddy stuur je alleen de rekening door die je wilt onthouden 📩
📅 Buddy zet de datum in je agenda
🔔 Jij kiest wanneer je een seintje krijgt
🗑️ De mail gaat daarna weg

Geen app. Geen bankkoppeling. Buddy ziet alleen wat jij doorstuurt.

👉 Activeer je Buddy via de link in bio

#betaalbuddy #privacy #rekeningen #geldzaken #budgetteren
```

## Ads Manager (uit PM-150)
- **Primaire tekst:** Je wilt geen app die in je bank of je mailbox meekijkt. Snap ik. Bij Buddy stuur je alleen de rekening door die je wilt onthouden. Buddy zet hem in je agenda, geeft je op tijd een seintje en gooit de mail daarna weg. Meer niet.
- **Kop:** Herinneringen zonder koppelingen
- **Beschrijving:** €3,49 per maand, 30 dagen geld terug
- **Knop:** Meer informatie
- **URL:** https://betaalbuddy.nl/privacy-geen-mailboxkoppeling/?utm_source=meta&utm_medium=paid_social&utm_campaign=bb_warm_2612&utm_content=w3_nikskoppelen

## Bestanden
`renders/BB_W3_NiksKoppelen_reel.mp4` · `renders/BB_W3_NiksKoppelen_feed.mp4` · `renders/BB_W3_NiksKoppelen_cover.png` (frame 50)
npm: `render:niks-koppelen`, `render:niks-koppelen:feed`, `still:niks-koppelen`
