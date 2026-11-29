# Handleiding voor coaches

Eén A4 voor de coach van een organisatie, plus een tweede vel met vier kaartjes (A6) om aan inwoners mee te geven.

| Bestand | Wat |
|---|---|
| `handleiding-coaches.pdf` | Printklaar, met lege vakjes voor de code en de einddatum |
| `handleiding-coaches.html` | Bron; hier pas je de tekst aan |
| `preview-pagina1.png`, `preview-pagina2.png` | Hoe de lege versie eruitziet |
| `preview-pagina*-voorbeeld.png` | Voorbeeld met een ingevulde code |

## Versie met de code van een organisatie

Open de HTML in Chrome met de code en einddatum in de adresbalk:

```
handleiding-coaches.html?code=VERDER-7K2Q&tot=31-12-2027
```

Daarna Ctrl/Cmd+P: papier A4, marges "Geen", achtergrondafbeeldingen aan, opslaan als pdf. De code staat dan op de handleiding en op alle vier de kaartjes.

De code zelf maak je in EmailTool met `python -m app.cli org-nieuw "Naam" PLEKKEN JJJJ-MM-DD`.

## Wat er in staat, en waar het vandaan komt

Alles is nagelopen tegen de code van EmailTool (29 november 2026):

- startadres `start@in.betaalbuddy.nl`, bevestigingslink 60 minuten geldig (`CONFIRM_TTL_MINUTES`)
- herinneringen 7 en 2 dagen vooraf (`reminder_days`), weekoverzicht op maandag
- geen bevestiging na het doorsturen van een rekening; wel een vraag als er iets ontbreekt
- papier en foto's worden niet gelezen (geen OCR)
- respijt van 30 dagen na de einddatum (`RESPIJT_DAGEN`)

Verandert een van deze dingen in het product, pas dan ook deze handleiding aan.
