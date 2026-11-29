Campagnecode: G11 · Campagne: bb_rustig_2701

# BetaalBuddy · Instagram Reel-ad, campagne "Rustig op tijd", G11

## "Vanaf nu zelf" (de map "Afgerond")

**In één zin:** een verhaal in de derde persoon: aan een ronde tafel van bovenaf klapt een blauwe map dicht met het label "Afgerond", Noor (verzonnen, een vlakke vorm zonder gezicht) neemt de map mee en op haar telefoon komen mails binnen; de map klapt weer open, Buddy springt eruit ("Ik onthoud de datums."), de agenda vult zich en elk item krijgt een seintje een week vooraf.

| | |
|---|---|
| Formaat | 9:16 Reels 1080×1920 (`BB-G11VanafNuZelf-Reel`) · 4:5 feed 1080×1350 (`BB-G11VanafNuZelf-Feed`) |
| Lengte | 15,0 s (450 frames, 30 fps; scène 1 en 2 zijn één doorlopend shot), alles aan te passen in Remotion Studio |
| Laag | Koud, knop Meer informatie, utm_content `g11_zelf` |
| Safe zone | `adSafeZone` aan (default): koppen, ondertitel, labels en knop tussen y=280 en y=1250 in 9:16 |
| Geluid | Werkt zonder geluid. Voice-over zegt alleen wat in beeld staat |
| Code | `src/vanaf-nu-zelf/` · Studio-map `Rustig-G11-VanafNuZelf` · overgang `src/vanaf-nu-zelf/folderFlap.tsx` · map, figuren en kopjes in `src/vanaf-nu-zelf/Folder.tsx` |

### Uniciteitstoets
Vergeleken met de 82 CONCEPT-bestanden op alle branches (gezocht op map, koffie, tafel, gesprek, verhaal, derde persoon, coach, afgerond) en met de campagnebriefs. De dichtstbijzijnde: 37 (Naambord, net op jezelf), 79 (Eigen huis, nieuwe start), G10 (zelfde productstappen) en C1 (nog niet gebouwd, ook tafel met koffie van bovenaf).

| | 37 Naambord | 79 Eigen huis | G10 Vliegtuigje | C1 Samen instellen (brief) | **G11** |
|---|---|---|---|---|---|
| Invalshoek | Rekeningen van je huisgenoot op jouw naam | Net op jezelf wonen | Uitleg in drie stappen | Coach stelt samen in | **Na het laatste gesprek weer zelf, zonder alles zelf te onthouden (derde persoon)** |
| Visueel systeem | Labeltape, naambordje | Plattegrond van bovenaf | Rekening vouwt tot vliegtuigje | Rechthoekige tafel, koffie zakt, telefoon in het midden | **Ronde tafel van bovenaf met een blauwe map "Afgerond" als hoofdobject; figuren zonder gezicht; koffie staat stil** |
| Rol van Buddy | Schrijft met stift | Veegt voeten op de deurmat | Vangt en vouwt open | Geen hoofdrol | **Springt uit de map, belooft "Ik onthoud de datums."** |
| Einde | "Op jouw naam." | "Meteen op orde." | Vliegtuigje landt als knop | Pilot aanvragen | **Map klapt weer dicht met alles erin; "Jij betaalt. Buddy onthoudt wanneer."** |
| Overgangen | Stickerpeel, labelprint | Camerabeweging | Vliegtuig-wipe, fade | Dalend koffieniveau | **Map-openklap en map-dichtklap (nieuw)** |

Verschilt van elk op minstens 4 van 5 punten. De overgang staat niet in de lijst van §2 en is anders dan wolkenschuif (G3), golfkrimp (G9), hangkaartje-flip (G4) en seintje-uitklap (G12): alleen de kaft van de map draait in 3D om zijn rug, het beeld zelf draait niet (geen page-curl, bladzijde, deur of flip); de binnenkant van de map groeit uit tot de volgende scène, en aan het eind krimpt de scène terug in de map. Ten opzichte van C1: ronde tafel in plaats van een rechthoekige, de map is het hoofdobject, geen telefoon in het midden en de koffie zakt niet.

---

## Storyboard (gemeten tijden, `timeline.py`)

### 1 · Hook: "Het laatste gesprek." (0,00 tot 3,00 s) · licht
- Frame 0: kop, ondertitel "Noor regelt haar rekeningen vanaf nu weer zelf." en de tafel van bovenaf: twee figuren zonder gezicht (Noor in blauw linksonder met knotje, de andere persoon neutraal grijsblauw rechts), twee koffiekopjes, de blauwe map ligt open in het midden.
- 0,33 tot 1,13 s: de kaft klapt dicht (3D om de rug). 1,20 s: het vinkje op het label "Afgerond" tekent zich.
- Sterkste hookframe: 2,00 s (frame 60), gebruikt als cover.

### 2 · "Vanaf nu doet ze het zelf." (3,00 tot 7,50 s) · licht, zelfde shot
- 3,03 s: kop wisselt, de ondertitel schuift weg; de camera schuift iets naar beneden.
- 3,07 tot 3,93 s: de andere persoon en haar kopje schuiven uit beeld. 3,20 tot 4,13 s: de map schuift naar Noor.
- 3,60 s: Noors telefoon landt op tafel (Inbox). Mails komen binnen met een zachte zoem: Energie (4,47 s), Huur (5,00 s), Zorgverzekeraar (5,53 s).

### 3 · "Zelf doen. Niet alles zelf onthouden." (6,80 tot 12,40 s) · map-openklap naar blauw
- 6,80 tot 7,50 s: de kaft van Noors map zwaait open, de binnenkant groeit uit tot de blauwe scène; de map ligt daarna open op dezelfde plek.
- 7,27 s: kop. 7,67 s: Buddy springt uit de map en landt (squash). 8,33 s: tekstballon "Ik onthoud de datums."
- 8,73, 9,20 en 9,67 s: drie doorgestuurde mails (pijl-chip met Energie, Zorgverzekeraar, Huur) vliegen in een boog boven de ballon naar de agenda; rijen 12 jan Energie (9,33 s), 20 jan Zorgverzekeraar (9,80 s), 1 feb Huur (10,27 s), elk met een geel belletje en "1 week vooraf". Buddy wipt bij elke rij.
- 10,47 s: de belletjes tikken één keer zacht. 10,60 s: seintje onderin de telefoon: "Agenda · Energie · over 7 dagen", "Betaal vóór 12 jan".

### 4 · CTA (11,70 tot 15,00 s) · map-dichtklap, blauw
- 11,70 tot 12,40 s: de scène krimpt terug in de map, de kaft klapt dicht, de dichte map verdwijnt.
- 12,23 s: woordmerk. 12,57 s: knop "Start met Buddy". 12,97 s: regel "Jij betaalt. Buddy onthoudt wanneer." Buddy wipt één keer.

**Afwijkingen van de brief**
- Scène 1 en 2 zijn één doorlopend shot op de tafel (geen fade of slide, die zijn al gebruikt); de wissel zit in kop, camera en de persoon die vertrekt.
- De overgang map-openklap zit tussen scène 2 en 3 (waar Buddy uit de map springt), en wordt gespiegeld herhaald als map-dichtklap naar de CTA, zodat de video op de map begint en eindigt.
- De map klapt open naast Noor, nadat ze hem heeft meegenomen, niet midden op tafel; zo komt Buddy echt uit háár map.
- Noor is van bovenaf getekend (haar en schouders, onderarmen op tafel): geen gezicht mogelijk, en het past bij het bovenaanzicht van de brief.
- Na de belletjes komt één seintje in beeld ("Energie · over 7 dagen"), zodat "seintje een week vooraf" ook zonder geluid duidelijk is.
- CTA heeft een subregel met de campagneregel "Jij betaalt. Buddy onthoudt wanneer."; de brief noemde alleen woordmerk en knop.

<!-- copycheck:off -->
## Copyregels
- Het woord "schuld" staat nergens in beeld, in de props of in de voice-over. Alleen de verplichte Geldfit-regel onder de caption bevat "schuldhulp" (campagneregel §2, niet in de video).
- Noor is verzonnen: geen quote van Noor, geen klantverhaal, geen gezicht. De tekstballon is van Buddy, niet van Noor. De andere persoon aan tafel is neutraal (geen naam, logo, organisatie of rol bij Buddy) en vertrekt voordat Buddy verschijnt.
- Label "Afgerond" op de map is toegestaan; er staat verder geen tekst op de map of de papieren (alleen grijze lijnen), dus geen nagemaakte brief.
- Geen prijs in beeld (alleen G4). "€3,49 per maand" alleen in de Ads Manager-beschrijving uit de brief.
- Geen rood: urgentie-accent (belletjes) in geel, map in merkblauw. Afzenders generiek: Energie, Huur, Zorgverzekeraar.
- Seintje komt van "Agenda" met een generiek agenda-icoon (geen app). "1 week vooraf" en "over 7 dagen" zijn voorbeelden van een zelfgekozen moment (props `buddy.reminder`, `buddy.notice`).
- Geen tekst die de kijker aanspreekt op zijn financiële situatie: de video vertelt in de derde persoon.
<!-- copycheck:on -->

## Voice-over (ElevenLabs, Multilingual v2, Speed 0,95, rustige stem)

Derde persoon, alleen wat in beeld staat. Stem niet gegenereerd.

```
<break time="0.2s" /> Het laatste gesprek. <break time="0.3s" /> Noor regelt haar rekeningen vanaf nu weer zelf. <break time="0.2s" /> Energie. Huur. Zorgverzekeraar. <break time="0.4s" /> Zelf doen. Niet alles zelf onthouden. <break time="0.3s" /> Buddy onthoudt de datums. Met een seintje, een week vooraf. <break time="0.6s" /> Start met Buddy.
```

| Start (s) | Zin | Beeld (frame-exact) |
|---|---|---|
| 0,2 | Het laatste gesprek. | Kop en tafel (frame 0), map klapt dicht (0,33 s) |
| 1,9 | Noor regelt haar rekeningen vanaf nu weer zelf. | Ondertitel (frame 0), kop 2 (3,03 s), map naar Noor (3,20 s) |
| 4,9 | Energie. Huur. Zorgverzekeraar. | Mails 4,47 / 5,00 / 5,53 s |
| 7,4 | Zelf doen. Niet alles zelf onthouden. | Kop 3 (7,27 s), Buddy springt (7,67 s) |
| 9,8 | Buddy onthoudt de datums. Met een seintje, een week vooraf. | Rijen 9,33 tot 10,27 s, belletjes 10,47 s, seintje 10,60 s |
| 12,7 | Start met Buddy. | Knop (12,57 s) |

Doellengte mp3: ~13,8 s (35 woorden). Klopt hij niet: breaks korter of langer maken, of per zin genereren en op de cue-tijden zetten (de zin op 9,8 s mag tot ~12,2 s doorlopen, de map-dichtklap begint op 11,70 s). Zet de mp3 in `public/` en de bestandsnaam in de prop `music` (`musicVolume` 1).

## Ads Manager (bb_rustig_2701, koud)

| Veld | Tekst (uit de brief) |
|---|---|
| Primaire tekst | Na een lange periode weer zelf je rekeningen doen is een grote stap. Buddy helpt met onthouden: stuur je rekening door, de betaaldatum staat in je agenda en je krijgt een seintje wanneer jij wilt. Betalen doe je zelf. Geen bankkoppeling, niemand kijkt mee. |
| Kop | Zelf doen. Niet alles zelf onthouden. |
| Beschrijving | Buddy, €3,49 per maand |
| Knop | Meer informatie |
| URL | https://betaalbuddy.nl/rustig-op-tijd/?utm_source=meta&utm_medium=paid_social&utm_campaign=bb_rustig_2701&utm_content=g11_zelf (tot de hoekpagina live is: `https://betaalbuddy.nl/start-met-betaalbuddy/` met dezelfde parameters) |

Klopt met beeld en changelog; geen voorstel tot wijziging.

## Caption (organisch)

```
Het laatste gesprek is geweest. Vanaf nu weer zelf je rekeningen doen is een grote stap. 📁

Zelf doen hoeft niet te betekenen dat je alles zelf onthoudt:
1️⃣ Stuur een rekening door naar je eigen Buddy-adres
2️⃣ Buddy zet de betaaldatum in je agenda
3️⃣ Je krijgt een seintje op je telefoon, bijvoorbeeld een week vooraf

Betalen doe je zelf. Geen bankkoppeling, niemand kijkt mee.

👉 Start met Buddy via de link in bio

#betaalbuddy #rekeningen #geldzaken #rustigoptijd #zelfdoen

Betaalbuddy is geen schuldhulp en betaalt niets voor je. Zorgen over geld? Bel gratis en anoniem met Geldfit: 0800-8115.
```

## Open controles
- **Gevoeligheid:** laat Rick de figuren en de vertrekkende tweede persoon bekijken (waardig, niet zielig; geen suggestie van een coach of organisatie die Buddy aanraadt). De tweede persoon verlaat het beeld al op 3,1 s, ruim voor Buddy verschijnt.
- **Seintje-momenten:** "1 week vooraf" en "over 7 dagen" staan als voorbeeld in beeld; welke keuzes er precies zijn, is nog niet bevestigd.
- **Datums:** 12 jan, 20 jan en 1 feb zonder weekdag (geen kalenderfout mogelijk); "Betaal vóór 12 jan" is een voorbeeld.
- **Hoekpagina** `/rustig-op-tijd/` bestaat nog niet.
- **Geldfit-regel** in de caption: akkoord van Rick staat nog open. "gratis" in die regel slaat op Geldfit, niet op Buddy; de regel staat alleen in de caption, niet in de video.
- **Stem** niet gegenereerd (ElevenLabs-credits zijn op); cue-tijden hierboven zijn een schatting tot de mp3 er is.
- **C1** krijgt later ook een tafel met koffie: houd daar de rechthoekige tafel en het dalende koffieniveau aan, dan blijven ze uit elkaar.
