"""Combineert twee bestaande prognoses per maand, jan 2027 t/m dec 2028.

B2C: Betaalbuddy_Forecast.xlsx (pitch, scenario's Low/Base/High), waarden zoals berekend.
B2B: prognose.json uit het dashboard 'Betaalbuddy prognose gemeentenspoor 2027-2028'
     (scenario's Voorzichtig/Basis/Ambitieus).
Er komen geen nieuwe aannames bij: de getallen worden alleen naast elkaar gezet en opgeteld.
Voorzichtig hoort bij Low, Basis bij Base, Ambitieus bij High.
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
    cum_b2c = ws["C32"].value  # resultaat dec 2026 telt mee in het opgebouwde resultaat
    b2b_s = {r["maand_nr"]: r for r in b2b if r["scenario"] == scen}
    for m in range(1, 25):
        col = get_column_letter(3 + m)
        klanten = ws[f"{col}15"].value
        omzet_c = ws[f"{col}20"].value
        res_c = ws[f"{col}32"].value
        cum_b2c += res_c
        r = b2b_s[m]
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
            "b2c_resultaat": round(res_c, 2),
            "b2b_organisaties": r["organisaties_betalend"],
            "b2b_inwoners": r["inwoners_totaal"],
            "b2b_omzet": r["omzet"],
            "b2b_resultaat": r["winst"],
            "b2b_uren_per_week": r["uren_per_week"],
            "omzet_totaal": round(omzet_c + r["omzet"], 2),
            "resultaat_totaal": round(res_c + r["winst"], 2),
            "resultaat_opgebouwd": round(cum_b2c + r["winst_cumulatief"], 2),
        })

meta = [
    {"label": "combine.py", "value": Path(__file__).read_text(encoding="utf-8"), "type": "code", "lang": "python"},
    {"label": "Invoer B2C", "value": "Betaalbuddy_Forecast.xlsx (BB_Design, map 05. Pitch), bladen Calc Low/Base/High, rijen 15, 20 en 32"},
    {"label": "Invoer B2B", "value": "prognose.json uit het dashboard 'Betaalbuddy prognose gemeentenspoor 2027-2028' (29 nov 2026)"},
    {"label": "Gemaakt", "value": "29 nov 2026; beide modellen rekenen met aannames, niet met gemeten cijfers"},
]
json.dump({"rows": rows, "meta": meta}, open(out, "w", encoding="utf-8"), ensure_ascii=False)
print(len(rows), "rijen")
