"""Combineert twee bestaande prognoses per maand, jan 2027 t/m dec 2028.

B2C: Betaalbuddy_Forecast.xlsx (pitch, scenario's Low/Base/High), waarden zoals berekend.
B2B: prognose.json uit het dashboard 'Betaalbuddy prognose gemeentenspoor 2027-2028'
     (scenario's Voorzichtig/Basis/Ambitieus).
Er komen geen nieuwe aannames bij: de getallen worden alleen naast elkaar gezet en opgeteld.
Voorzichtig hoort bij Low, Basis bij Base, Ambitieus bij High.

Variant op verzoek van Rick (29 nov): alleen marketingkosten en geen investering.
- B2C resultaat = brutomarge (rij 23: omzet min serverkosten en Mollie per klant) min
  advertentiebudget (rij 9, het advertentieplan uit de deck). Activatie, juridisch en
  tooling (rij 30) vallen weg, net als de €15k: het opgebouwde resultaat begint op nul.
- B2B resultaat = omzet min kosten per plek (hosting en mail) min acquisitiekosten.
  Tools (€15 per maand) en de eenmalige kosten (€450) vallen weg.
De kosten per klant blijven staan: die gaan automatisch van de omzet af.
"""
import json
import sys
from pathlib import Path

from openpyxl import load_workbook
from openpyxl.utils import get_column_letter

xlsx, b2b_json, out = sys.argv[1], sys.argv[2], sys.argv[3]
wb = load_workbook(xlsx, data_only=True)
b2b = json.load(open(b2b_json, encoding="utf-8"))["rows"]

KOPPEL = {"Voorzichtig": "Low", "Basis": "Base", "Ambitieus": "High"}
MND = ["jan", "feb", "mrt", "apr", "mei", "jun", "jul", "aug", "sep", "okt", "nov", "dec"]

rows = []
for scen, b2c_naam in KOPPEL.items():
    ws = wb[f"Calc {b2c_naam}"]
    # Kolom C is dec 2026 (modelmaand 1); jan 2027 is kolom D.
    res_c_dec = ws["C23"].value - ws["C9"].value
    cum_b2c = res_c_dec  # resultaat dec 2026 telt mee in het opgebouwde resultaat
    cum_b2b = 0.0
    b2b_s = {r["maand_nr"]: r for r in b2b if r["scenario"] == scen}
    for m in range(1, 25):
        col = get_column_letter(3 + m)
        klanten = ws[f"{col}15"].value
        omzet_c = ws[f"{col}20"].value
        mkt_c = ws[f"{col}9"].value
        kp_c = ws[f"{col}21"].value + ws[f"{col}22"].value
        res_c = ws[f"{col}23"].value - mkt_c
        cum_b2c += res_c
        r = b2b_s[m]
        res_b = r["omzet"] - r["kosten_variabel"] - r["kosten_acquisitie"]
        cum_b2b += res_b
        jaar = 2027 + (m - 1) // 12
        rows.append({
            "scenario": scen,
            "b2c_scenario": b2c_naam,
            "maand_nr": m,
            "maand": f"{MND[(m - 1) % 12]} {jaar}",
            "datum": f"{jaar}-{(m - 1) % 12 + 1:02d}-01",
            "jaar": jaar,
            "b2c_klanten": round(klanten),
            "b2c_omzet": round(omzet_c, 2),
            "b2c_marketing": round(mkt_c, 2),
            "b2c_kosten_per_klant": round(kp_c, 2),
            "b2c_resultaat": round(res_c, 2),
            "b2b_organisaties": r["organisaties_betalend"],
            "b2b_inwoners": r["inwoners_totaal"],
            "b2b_omzet": r["omzet"],
            "b2b_marketing": r["kosten_acquisitie"],
            "b2b_kosten_per_plek": r["kosten_variabel"],
            "b2b_resultaat": round(res_b, 2),
            "b2b_uren_per_week": r["uren_per_week"],
            "omzet_totaal": round(omzet_c + r["omzet"], 2),
            "marketing_totaal": round(mkt_c + r["kosten_acquisitie"], 2),
            "resultaat_totaal": round(res_c + res_b, 2),
            "resultaat_opgebouwd": round(cum_b2c + cum_b2b, 2),
        })

meta = [
    {"label": "combine.py", "value": Path(__file__).read_text(encoding="utf-8"), "type": "code", "lang": "python"},
    {"label": "Invoer B2C", "value": "Betaalbuddy_Forecast.xlsx (BB_Design, map 05. Pitch), bladen Calc Low/Base/High, rijen 9, 15, 20, 21, 22 en 23"},
    {"label": "Kosten", "value": "Alleen marketing (advertenties B2C, acquisitie B2B) plus kosten per klant of plek. Geen vaste kosten, geen investering."},
    {"label": "Invoer B2B", "value": "prognose.json uit het dashboard 'Betaalbuddy prognose gemeentenspoor 2027-2028' (29 nov 2026)"},
    {"label": "Gemaakt", "value": "29 nov 2026; beide modellen rekenen met aannames, niet met gemeten cijfers"},
]
json.dump({"rows": rows, "meta": meta}, open(out, "w", encoding="utf-8"), ensure_ascii=False)
print(len(rows), "rijen")
