"""Prognose met EUR 5.000 lening van familie en EUR 0 eigen geld, dec 2026 t/m dec 2028.

Zelfde aannames als de gecombineerde prognose (05. Pitch/prognose-b2c-b2b), met één verschil:
er wordt alleen uitgegeven wat er op de rekening staat.

- Start: EUR 5.000 op de rekening (lening), verder niets.
- Kosten: alleen marketing (advertenties B2C, acquisitie gemeenten) plus kosten per klant
  (server EUR 0,25 en Mollie EUR 0,29 per betalende klant per maand) en kosten per plek (gemeenten).
  Geen salaris. Twee varianten: zonder vaste kosten (zoals afgesproken op 29 nov) en met
  EUR 200 vaste kosten per maand (EUR 100 tooling en domeinen, EUR 100 boekhouding en admin,
  de kolom 'No round' in Inputs), omdat die met EUR 0 eigen geld ook van de lening af gaan.
- Advertenties B2C volgen het plan uit de deck (Basis: EUR 180 per maand in maand 1-3, EUR 1.000 in
  maand 4-9, EUR 2.000 vanaf maand 10; Voorzichtig blijft EUR 180 door de stopregel, Ambitieus 1.500
  en 3.000), maar nooit meer dan het saldo aan het begin van de maand na de aflossing van die maand.
- Klanten B2C: nieuw = advertenties / CAC + organisch + doorverwijzing, min opzeggers (churn),
  per scenario zoals in Inputs van Betaalbuddy_Forecast.xlsx.
- Gemeenten: maandcijfers uit de prognose gemeentenspoor 2027-2028 (start jan 2027), ongewijzigd.
- Aflossing: EUR 5.000 renteloos terug in 12 termijnen van EUR 416,67, jan t/m dec 2028.
"""
import json
import sys
from pathlib import Path

HERE = Path(__file__).parent
B2B_SRC = HERE.parent / "prognose-b2c-b2b" / "prognose-b2c-b2b.json"
OUT = Path(sys.argv[1]) if len(sys.argv) > 1 else HERE / "prognose-lening-5k.json"

LENING = 5000.0
AFLOS_START = 14  # modelmaand 14 = jan 2028 (maand 1 = dec 2026)
AFLOS_TERMIJNEN = 12

PRIJS_EX = 3.49 / 1.21
KOST_KLANT = 0.25 + 0.29
SCEN = {
    # naam: (CAC, churn, organisch, referral, ads fase1, fase2, fase3, fase4)
    "Voorzichtig": (15, 0.12, 10, 0.01, 180, 180, 180, 180),
    "Basis": (12, 0.08, 30, 0.02, 180, 1000, 2000, 2000),
    "Ambitieus": (9, 0.05, 75, 0.03, 180, 1500, 3000, 3000),
    # Stresstest: advertenties presteren slecht (CAC EUR 20), weinig organisch, en je schaalt toch
    # op volgens het Basis-plan (dus zonder de stopregel van EUR 12). Gemeenten zoals Voorzichtig.
    "Tegenvaller": (20, 0.10, 5, 0.01, 180, 1000, 2000, 2000),
}
B2B_VAN = {"Voorzichtig": "Voorzichtig", "Basis": "Basis", "Ambitieus": "Ambitieus", "Tegenvaller": "Voorzichtig"}
MND = ["jan", "feb", "mrt", "apr", "mei", "jun", "jul", "aug", "sep", "okt", "nov", "dec"]

b2b_rows = json.load(open(B2B_SRC, encoding="utf-8"))["rows"]

rows = []
for variant, vast in (("Alleen marketing", 0.0), ("Met vaste kosten", 200.0)):
  for scen, (cac, churn, org, ref, a1, a2, a3, a4) in SCEN.items():
      b2b = {r["maand_nr"]: r for r in b2b_rows if r["scenario"] == B2B_VAN[scen]}
      klanten = 0.0
      saldo = LENING
      schuld = LENING
      for m in range(1, 26):  # dec 2026 .. dec 2028
          jaar = 2026 + (m + 10) // 12
          mi = (m + 10) % 12
          fase = 1 if m <= 3 else 2 if m <= 9 else 3 if m <= 18 else 4
          plan = (a1, a2, a3, a4)[fase - 1]
          aflossing = round(LENING / AFLOS_TERMIJNEN, 2) if AFLOS_START <= m < AFLOS_START + AFLOS_TERMIJNEN else 0.0
          r = b2b.get(m - 1)  # gemeenten start jan 2027 = modelmaand 2
          b_omzet = r["b2b_omzet"] if r else 0.0
          b_kost = r["b2b_kosten_per_plek"] if r else 0.0
          b_mkt = r["b2b_marketing"] if r else 0.0
          ruimte = max(0.0, saldo - aflossing - b_mkt - vast)
          ads = min(plan, ruimte)
          start = klanten
          nieuw_betaald = ads / cac
          nieuw_org = org + start * ref
          opzeg = start * churn
          klanten = start + nieuw_betaald + nieuw_org - opzeg
          omzet_c = klanten * PRIJS_EX
          kost_c = klanten * KOST_KLANT
          res = omzet_c - kost_c - ads + b_omzet - b_kost - b_mkt - vast
          saldo = saldo + res - aflossing
          schuld -= aflossing
          rows.append({
              "variant": variant,
                "scenario": scen,
                "sleutel": f"{variant} | {scen}",
                "rij": f"{variant} | {scen} | {m:02d}",
              "maand_nr": m,
              "maand": f"{MND[mi]} {jaar}",
              "datum": f"{jaar}-{mi + 1:02d}-01",
              "jaar": jaar,
              "ads_plan": plan,
              "ads": round(ads, 2),
              "ads_tekort": round(plan - ads, 2),
              "b2c_nieuw": round(nieuw_betaald + nieuw_org, 1),
              "b2c_klanten": round(klanten),
              "b2c_omzet": round(omzet_c, 2),
              "b2c_kosten_per_klant": round(kost_c, 2),
              "b2b_organisaties": r["b2b_organisaties"] if r else 0,
              "b2b_inwoners": r["b2b_inwoners"] if r else 0,
              "b2b_omzet": b_omzet,
              "b2b_marketing": b_mkt,
              "b2b_kosten_per_plek": b_kost,
              "omzet_totaal": round(omzet_c + b_omzet, 2),
              "marketing_totaal": round(ads + b_mkt, 2),
                "vaste_kosten": vast,
              "resultaat": round(res, 2),
              "aflossing": aflossing,
              "saldo": round(saldo, 2),
              "schuld": round(schuld, 2),
              "mrr": round(klanten * 3.49 + b_omzet, 2),
          })

meta = [
    {"label": "lening.py", "value": Path(__file__).read_text(encoding="utf-8"), "type": "code", "lang": "python"},
    {"label": "Start", "value": "EUR 5.000 lening, EUR 0 eigen geld; advertenties nooit meer dan het saldo"},
    {"label": "Aflossing", "value": "Renteloos, 12 x EUR 416,67, jan t/m dec 2028"},
    {"label": "Kosten", "value": "Marketing plus kosten per klant/plek; variant met EUR 200 vaste kosten per maand. Geen salaris."},
    {"label": "Gemaakt", "value": "30 nov 2026; aannames uit de pitchprognose, geen gemeten cijfers"},
]
json.dump({"rows": rows, "meta": meta}, open(OUT, "w", encoding="utf-8"), ensure_ascii=False)
print(len(rows), "rijen ->", OUT)
