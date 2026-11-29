Campagnecode: G2 · Campagne: bb_rustig_2701 (warm, ook in bb_warm_2612)

# BetaalBuddy · Instagram Reel-ad, campagne "Rustig op tijd", G2

## "Zo vroeg als jij wilt" (draaiknop)

**In één zin:** een grote draaiknop met de keuzes voor je seintje; Buddy hangt eraan en draait hem klik voor klik naar twee weken, het belletje in je agenda schuift mee naar voren, en twee weken voor de vervaldatum komt het seintje.

| | |
|---|---|
| Formaat | 9:16 Reels 1080×1920 (`BB-G2Draaiknop-Reel`) · 4:5 feed 1080×1350 (`BB-G2Draaiknop-Feed`) |
| Lengte | 11,8 s (4 scènes, 30 fps), alles aan te passen in Remotion Studio |
| Laag | Warm, knop Nu aanmelden, utm_content `g2_draaiknop` |
| Safe zone | `adSafeZone` aan (default) |
| Geluid | Werkt zonder geluid |
| Code | `src/draaiknop/` · Studio-map `Rustig-G2-Draaiknop` |

### Uniciteitstoets
| | Concept 74 (broodrooster) | **G2** |
|---|---|---|
| Invalshoek | Jij kiest het moment | Jij kiest het moment (zelfde) |
| Visueel systeem | Broodrooster met knop, rekening brandt aan | **Eén losse grote knop met schaal, gekoppeld aan een agenda van drie weken** (deels anders) |
| Rol van Buddy | Springt op de broodrooster, stampt de knop eruit | **Hangt aan de knop en draait mee, squash bij elke klik** |
| Einde | Knop springt als toast uit de gleuf | **Mini-knop naast de knop, laatste klik** |
| Overgangen | Geen (camera) | **Kartel-iris vanuit de knop (nieuw, `src/draaiknop/knurlIris.tsx`), slide van onder** |

Verschilt op 3 van 5 punten: net genoeg. Geen probleemscène (geen aangebrande rekening), alleen regie. Daarom de brief aangehouden.

---

## Storyboard (gemeten tijden)

### 1 · Hook: "Hoe vroeg wil jij het weten?" (0,00 tot 2,80 s) · licht
- Frame 0: kop, de knop op "2 dagen" (geel gemarkeerd), schaal "2 dagen · 1 week · 2 weken · zelf kiezen", eronder december met vr 18 "Vervalt" en het gele belletje op wo 16.
- 1,00 s: keuze en belletje tikken één keer aan; 1,60 s de knop trilt een paar graden, alsof hij wil draaien.

### 2 · Buddy draait (2,40 tot 6,40 s) · kartel-iris vanuit de knop naar blauw
- Zelfde kop, nu wit. 2,73 s: Buddy valt op de rand van de knop en blijft eraan hangen (squash).
- 3,60 tot 4,00 s: draai naar "1 week", klik; het belletje schuift naar vr 11.
- 4,80 tot 5,20 s: draai naar "2 weken", klik; het belletje schuift naar vr 4 en tikt aan. Buddy knijpt zijn ogen blij dicht (5,60 s).

### 3 · "Jij kiest. Buddy zet het in je agenda." (6,00 tot 9,40 s) · kartel-iris, blauw
- Vergrendelscherm (vrijdag 4 december, 09:41). 6,47 s: grote melding van je agenda: "Zorgverzekeraar · over 14 dagen", "Betaal €148,95 · vr 18 dec". Zachte zoem. Buddy kijkt mee.

### 4 · CTA (9,00 tot 11,80 s) · slide van onder, blauw
- Woordmerk (9,27 s), knop "Start met Buddy" (9,60 s), mini-knop met Buddy; 10,33 s laatste klik, de pijl in de knop duwt mee. Subregel "Geen app · geen bankkoppeling" (10,53 s).

**Afwijkingen van de brief**
- Scène 2 heeft geen eigen kop in de brief; de hookvraag blijft staan (wit) zodat het één gedachte blijft.
- Totaal 11,8 s in plaats van 12 s.
- Het belletje staat in een agenda van drie weken onder de knop (in plaats van "op de achtergrond"), zodat je ziet dát het meeschuift.
- In de agenda staan 2 dagen = wo 16, 1 week = vr 11, 2 weken = vr 4. "zelf kiezen" staat in de prop `dial.daysBefore` op 10 dagen, maar wordt in deze versie niet gekozen.

<!-- copycheck:off -->
## Copyregels
- Geen prijs in beeld. Geen rood: markering en belletje in geel. Afzender generiek.
- Seintje van "Agenda" met een generiek icoon. Buddy zet het in je agenda; jij betaalt.
<!-- copycheck:on -->

## Voice-over (ElevenLabs, Multilingual v2, Speed 0,95, rustige stem)

```
<break time="0.2s" /> Hoe vroeg wil jij het weten? <break time="1.7s" /> Een week. <break time="0.4s" /> Twee weken. Jij kiest. Buddy zet het in je agenda. <break time="0.4s" /> Start met Buddy.
```

| Start (s) | Zin | Beeld (frame-exact) |
|---|---|---|
| 0,2 | Hoe vroeg wil jij het weten? | Kop en knop (frame 0) |
| 4,1 | Een week. | Klik op 1 week (4,00 s) |
| 5,3 | Twee weken. | Klik op 2 weken (5,20 s) |
| 6,4 | Jij kiest. Buddy zet het in je agenda. | Kop 3 (6,07 s), melding (6,47 s) |
| 9,7 | Start met Buddy. | Knop (9,60 s) |

Doellengte mp3: ~10,7 s (19 woorden).

## Ads Manager (bb_rustig_2701, warm; ook bb_warm_2612)

| Veld | Tekst (uit de brief) |
|---|---|
| Primaire tekst | Jij bepaalt wanneer je het wilt weten. Stuur je rekening door naar Buddy en de betaaldatum staat in je agenda. Kies zelf wanneer je seintje komt: een week vooraf, twee weken, of een ander moment. Niet blij? Binnen 30 dagen je geld terug. |
| Kop | Zo vroeg als jij wilt |
| Beschrijving | €3,49 per maand, 30 dagen geld terug |
| Knop | Nu aanmelden |
| URL | https://betaalbuddy.nl/rustig-op-tijd/?utm_source=meta&utm_medium=paid_social&utm_campaign=bb_rustig_2701&utm_content=g2_draaiknop (tot de hoekpagina live is: `/start-met-betaalbuddy/`) |

**Voorstel ernaast**, alleen als de keuzes in het product anders blijken: "Kies zelf wanneer je seintje komt" zonder de opsomming. Verder klopt de tekst met beeld en changelog.

## Caption (organisch)

```
Twee dagen van tevoren is soms gewoon te laat. Hoe vroeg wil jij het weten? 🔔

Stuur je rekening door naar Buddy.
📅 De betaaldatum staat in je agenda
🎛️ Jij kiest wanneer je seintje komt: een week, twee weken of zelf kiezen
💸 Betalen doe je zelf, op tijd

Geen app. Geen bankkoppeling. Buddy ziet alleen wat jij doorstuurt.

👉 Start met Buddy via de link in bio

#betaalbuddy #rekeningen #geldzaken #rustigoptijd #agenda

Betaalbuddy is geen schuldhulp en betaalt niets voor je. Zorgen over geld? Bel gratis en anoniem met Geldfit: 0800-8115.
```

## Open controles
- **Belangrijkste:** welke seintje-momenten het Buddy-pakket echt heeft. De changelog bevestigt alleen "Jij kiest wanneer" (en noemde eerder "3 dagen eerder" als voorbeeld). De schaal staat nu op de keuzes uit de brief; pas `dial.choices` en `dial.daysBefore` aan als het anders is, en de caption en primaire tekst ook.
- Hoekpagina `/rustig-op-tijd/`, Geldfit-regel, stem: zie G10.
