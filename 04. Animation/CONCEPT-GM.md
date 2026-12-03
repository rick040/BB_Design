# GM-ads: aanbodversies voor BB_MaandGratis_2612 (eerste maand gratis)

Gemaakt 4 december 2026. Plan en zes invalshoeken: project-doc `docs/META-CAMPAGNE-GRATIS-MAAND-2026-12.md` (Claude-project BetaalBuddy). Campagne-opzet: `07. Groei/advertenties/CAMPAGNE-MAAND-GRATIS-2612.md`, sectie 3b.

Besluiten Rick (4 dec): aanmelden kan t/m 10 januari 2027; niet betalen na de gratis maand = het stopt kosteloos; campagne als concept klaarzetten, pas publiceren als de gratis route en de StartTrial-meting live zijn.

Idee: elke GM-ad geeft eerst het probleem of de uitleg en daarna het aanbod. GM1 en GM2 hergebruiken de bewezen scènes van K2 en K1 (code in `src/twaalf-52` en `src/achteraf-bf`, niet aangepast) en eindigen met de aanbod-eindkaart van M1 (`src/maand-gratis/scenes/CtaScene.tsx`, niet aangepast). Zo meet je welke ingang werkt, met het aanbod gelijk.

## GM1 "Twaalf wordt tweeënvijftig" (incasso, aanbodversie van K2)
- Composities `BB-GM1Incasso-Reel` (1080×1920) en `BB-GM1Incasso-Feed` (1080×1350), 12,5 s (375 frames).
- Scènes: 1 vergeten €12 (2,4 s) · 2 aanmaning, veertien dagen (2,9 s) · 3 €12 kan €52 worden, "Er kan €40 incassokosten bij." (2,9 s) · 4 terugspoelen, "Of: een seintje vooraf." (2,9 s) · 5 aanbod: Buddy met strik, woordmerk, knop "Start je gratis maand", "Daarna €3,49 per maand. Geen incasso. / Aanmelden kan t/m 10 januari." (3,0 s).
- Cover: frame 30.

## GM2 "December gekocht, januari betalen" (achteraf betalen, aanbodversie van K1)
- Composities `BB-GM2December-Reel` en `BB-GM2December-Feed`, 12,5 s (375 frames).
- Scènes: 1+2 kalender 14 dec t/m 24 jan, pakketjes vallen op za 19 dec ("Cadeaus"), "Gekocht in december." en daarna "Betalen in januari." met zeven betaaldatums in januari (6,4 s) · 3 "Stuur de betaalmail door. / Buddy zet elke datum in je agenda." (3,9 s) · 4 aanbod, zelfde eindkaart als GM1 (3,0 s).
- Betaaldatums zijn voorbeelden, geen statistiek. Afzender generiek ("Webshop").
- Cover: frame 40. Inzetten tot ongeveer 28 december; daarna vervangen door GM5.

## GM4 "Een maand gratis. Geen addertje." (static, Us vs. Them)
- Composities `BB-GM4Addertje-Static-Feed` (4:5) en `BB-GM4Addertje-Static-Story` (9:16), laatste frame (39).
- Links grijs "Gratis proberen, meestal": kaart invullen, vergeten op te zeggen, toch betalen (doorgestreept). Rechts blauw "Bij Buddy": geen incasso, factuur na een maand, niet betalen? dan stopt het. Buddy zit op de blauwe kaart. Onderaan: "Daarna €3,49 per maand. / Aanmelden kan t/m 10 januari."
- Leunt op het besluit "niet betalen = kosteloos stoppen"; moet ook in de voorwaarden staan vóór livegang.

## Bestanden (renders/)
- `BB_GM1_Incasso_reel.mp4`, `BB_GM1_Incasso_feed.mp4`, `BB_GM1_Incasso_cover.png`
- `BB_GM2_December_reel.mp4`, `BB_GM2_December_feed.mp4`, `BB_GM2_December_cover.png`
- `BB_GM4_Addertje_static_feed.png`, `BB_GM4_Addertje_static_story.png`
- Video's zonder stem (zoals K1 en K2). npm-scripts: `render:gratis-maand-gm`, `render:gratis-maand-gm:feed`, `still:gratis-maand-gm`, `still:gratis-maand-gm:statics`.
- Code en bewerkbare teksten: `src/gratis-maand-gm/schema.ts` (Studio-map `Campagne2612-GM-GratisMaand`).

## Ads Manager-teksten
<!-- copycheck:off -->
| Ad | Primaire tekst | Kop | Beschrijving | utm_content |
|---|---|---|---|---|
| BB_GM1_Incasso | Een vergeten rekening van €12 kan €52 worden. Buddy geeft je vooraf een seintje. Je eerste maand is gratis. | Seintje vóór de aanmaning | Daarna €3,49 p/m. Geen incasso. | gm1_incasso |
| BB_GM2_December | Gekocht in december, betalen in januari. Stuur de betaalmails door, Buddy zet elke datum in je agenda. Eerste maand gratis. | December gekocht, januari betalen | Daarna €3,49 p/m. Geen incasso. | gm2_december |
| BB_GM4_Addertje | Een maand gratis, zonder incasso. Daarna een factuur van €3,49. Betaal je die niet, dan stopt het gewoon. | Een maand gratis, geen addertje | Aanmelden kan t/m 10 januari | gm4_addertje |
<!-- copycheck:on -->
Knop: Aanmelden. URL: gratis route (voorlopig `https://betaalbuddy.nl/start-met-betaalbuddy/?aanbod=maand-gratis`) plus `utm_source=meta&utm_medium=paid_social&utm_campaign=bb_maandgratis_2612&utm_content=<code>`.

## Open
- Gratis route, voorwaarden (gratis maand en kosteloos stoppen) en StartTrial-meting live zetten vóór publicatie.
- Voice-over optioneel; GM1 en GM2 werken zonder geluid.
