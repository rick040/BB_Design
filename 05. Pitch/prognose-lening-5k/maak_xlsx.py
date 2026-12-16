import json
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.comments import Comment
from openpyxl.chart import LineChart, Reference
from openpyxl.utils import get_column_letter as L

BASE = "/home/user/BB_Design/05. Pitch/"
b2b = json.load(open(BASE + "prognose-b2c-b2b/prognose-b2c-b2b.json"))["rows"]
lening = json.load(open(BASE + "prognose-lening-5k/prognose-lening-5k.json"))["rows"]
OUT = BASE + "prognose-lening-5k/Betaalbuddy_prognose_lening_5k.xlsx"

F = "Arial"
f_norm = Font(name=F, size=10)
f_in = Font(name=F, size=10, color="0000FF")
f_link = Font(name=F, size=10, color="008000")
f_b = Font(name=F, size=10, bold=True)
f_h = Font(name=F, size=10, bold=True, color="FFFFFF")
f_title = Font(name=F, size=16, bold=True, color="013BFF")
f_sub = Font(name=F, size=10, italic=True, color="646B78")
fill_h = PatternFill("solid", fgColor="013BFF")
fill_key = PatternFill("solid", fgColor="FFFF00")
fill_soft = PatternFill("solid", fgColor="EEF2FF")
thin = Side(style="thin", color="D0D5E2")
bot = Border(bottom=thin)
EUR = '€ #,##0;(€ #,##0);-'
EUR2 = '€ #,##0.00;(€ #,##0.00);-'
NUM = '#,##0;(#,##0);-'
NUM1 = '#,##0.0;(#,##0.0);-'
PCT = '0.0%;(0.0%);-'

wb = Workbook()
ov = wb.active; ov.title = "Overzicht"
aa = wb.create_sheet("Aannames")
pr = wb.create_sheet("Prognose")
gm = wb.create_sheet("Gemeenten")
al = wb.create_sheet("Alle scenario's")

def put(ws, ref, val, font=f_norm, fmt=None, fill=None, al_=None):
    c = ws[ref]; c.value = val; c.font = font
    if fmt: c.number_format = fmt
    if fill: c.fill = fill
    if al_: c.alignment = al_
    return c

def header(ws, row, cols, start=1):
    for i, t in enumerate(cols):
        c = ws.cell(row=row, column=start + i, value=t)
        c.font = f_h; c.fill = fill_h
        c.alignment = Alignment(wrap_text=True, vertical="center", horizontal="center")
    ws.row_dimensions[row].height = 30

# ---------------- Aannames ----------------
put(aa, "A1", "Aannames", f_title)
put(aa, "A2", "Blauwe cijfers mag je aanpassen. Zwart = formule. Alles in de tabbladen Prognose en Overzicht rekent mee.", f_sub)
algemeen = [
    ("Lening van familie", 5000, EUR, "Renteloos, afgesproken met familie. Bron: Rick, 30 nov 2026."),
    ("Eigen geld bij start", 0, EUR, "Bron: Rick, 30 nov 2026."),
    ("Prijs per maand incl. btw", 3.49, EUR2, "Buddy-abonnement. Bron: besluit prijs, nov 2026."),
    ("Btw", 0.21, PCT, "Digitale dienst NL."),
    ("Prijs per maand excl. btw", "=B6/(1+B7)", EUR2, None),
    ("Serverkosten per klant per maand", 0.25, EUR2, "Railway, Supabase, Postmark samen, aanname uit pitchprognose."),
    ("Mollie-kosten per klant per maand", 0.29, EUR2, "Transactiekosten iDEAL, aanname uit pitchprognose."),
    ("Kosten per klant per maand", "=B9+B10", EUR2, None),
    ("Vaste kosten per maand", 0, EUR, "0 = alleen marketing (afspraak 29 nov). Zet op 200 voor tooling, domeinen en boekhouding."),
    ("Aflossing begint in modelmaand", 14, NUM, "Modelmaand 1 = dec 2026, dus 14 = jan 2028."),
    ("Aantal termijnen", 12, NUM, "Jan t/m dec 2028."),
    ("Termijn per maand", "=B4/B14", EUR2, None),
]
header(aa, 3, ["Algemeen", "Waarde", "Toelichting"])
r = 4
for lab, val, fmt, note in algemeen:
    put(aa, f"A{r}", lab)
    put(aa, f"B{r}", val, f_norm if isinstance(val, str) else f_in, fmt,
        fill_key if lab in ("Vaste kosten per maand", "Lening van familie") else None)
    if note: put(aa, f"C{r}", note, f_sub)
    r += 1
# r now 16
put(aa, "A18", "Scenario's", f_b)
scen = ["Voorzichtig", "Basis", "Ambitieus", "Tegenvaller"]
vals = {
    "Voorzichtig": (15, 0.12, 10, 0.01, 180, 180, 180, 180, "Voorzichtig"),
    "Basis": (12, 0.08, 30, 0.02, 180, 1000, 2000, 2000, "Basis"),
    "Ambitieus": (9, 0.05, 75, 0.03, 180, 1500, 3000, 3000, "Ambitieus"),
    "Tegenvaller": (20, 0.10, 5, 0.01, 180, 1000, 2000, 2000, "Voorzichtig"),
}
header(aa, 19, ["Kenmerk"] + scen + ["Toelichting"])
rows_s = [
    ("Kosten per nieuwe klant via ads (CAC)", 0, EUR, "Uit Inputs van Betaalbuddy_Forecast.xlsx. Tegenvaller: ads presteren slecht."),
    ("Opzeggers per maand (churn)", 1, PCT, "Deel van de klanten dat elke maand stopt."),
    ("Nieuwe klanten per maand zonder ads (organisch)", 2, NUM, "Mond-tot-mond, social, LinkedIn."),
    ("Doorverwijzing per bestaande klant per maand", 3, PCT, "Extra nieuwe klanten als deel van het klantenbestand."),
    ("Advertentiebudget fase 1 (per maand)", 4, EUR, "Plan uit de deck. Nooit meer dan wat er op de rekening staat."),
    ("Advertentiebudget fase 2 (per maand)", 5, EUR, None),
    ("Advertentiebudget fase 3 (per maand)", 6, EUR, None),
    ("Advertentiebudget fase 4 (per maand)", 7, EUR, None),
    ("Cijfers gemeenten volgen scenario", 8, None, "Tegenvaller gebruikt de voorzichtige cijfers voor gemeenten."),
]
for i, (lab, k, fmt, note) in enumerate(rows_s):
    rr = 20 + i
    put(aa, f"A{rr}", lab)
    for j, s in enumerate(scen):
        c = put(aa, f"{L(2+j)}{rr}", vals[s][k], f_in, fmt)
    if note: put(aa, f"F{rr}", note, f_sub)
# fase grenzen
put(aa, "A31", "Fasen (modelmaanden)", f_b)
header(aa, 32, ["Fase", "Vanaf maand", "Tot en met maand", "Periode"])
fasen = [(1, 1, 3, "dec 2026 – feb 2027"), (2, 4, 9, "mrt – aug 2027"), (3, 10, 18, "sep 2027 – mei 2028"), (4, 19, 25, "jun – dec 2028")]
for i, (f_, a, b, p) in enumerate(fasen):
    rr = 33 + i
    put(aa, f"A{rr}", f_); put(aa, f"B{rr}", a, f_in); put(aa, f"C{rr}", b, f_in); put(aa, f"D{rr}", p, f_sub)
aa.column_dimensions["A"].width = 44
for col in "BCDE": aa.column_dimensions[col].width = 14
aa.column_dimensions["F"].width = 60
aa.column_dimensions["C"].width = 16
for rr in range(4, 16): pass

# ---------------- Gemeenten ----------------
put(gm, "A1", "Gemeenten en organisaties per maand", f_title)
put(gm, "A2", "Bron: prognose gemeentenspoor 2027-2028 (05. Pitch/prognose-b2c-b2b). Start jan 2027 = modelmaand 2. Vaste invoer, geen formules.", f_sub)
gscen = ["Voorzichtig", "Basis", "Ambitieus"]
gcols = ["Organisaties", "Inwoners", "Omzet", "Marketing", "Kosten per plek"]
gm.cell(row=3, column=1, value="").font = f_b
for j, s in enumerate(gscen):
    c = gm.cell(row=3, column=3 + j * 5, value=s); c.font = f_b
header(gm, 4, ["Modelmaand", "Maand"] + gcols * 3)
MND = ["jan", "feb", "mrt", "apr", "mei", "jun", "jul", "aug", "sep", "okt", "nov", "dec"]
def maandnaam(m):
    jaar = 2026 + (m + 10) // 12; mi = (m + 10) % 12
    return f"{MND[mi]} {jaar}", jaar
idx = {(x["scenario"], x["maand_nr"]): x for x in b2b}
keys = ["b2b_organisaties", "b2b_inwoners", "b2b_omzet", "b2b_marketing", "b2b_kosten_per_plek"]
fmts = [NUM, NUM, EUR, EUR, EUR]
for m in range(1, 26):
    rr = 4 + m
    gm.cell(row=rr, column=1, value=m).font = f_norm
    gm.cell(row=rr, column=2, value=maandnaam(m)[0]).font = f_norm
    for j, s in enumerate(gscen):
        x = idx.get((s, m - 1))
        for k, key in enumerate(keys):
            c = gm.cell(row=rr, column=3 + j * 5 + k, value=(x[key] if x else 0))
            c.font = f_in; c.number_format = fmts[k]
gm.column_dimensions["A"].width = 11; gm.column_dimensions["B"].width = 10
for c in range(3, 18): gm.column_dimensions[L(c)].width = 12
gm.freeze_panes = "C5"

# ---------------- Overzicht (selector first, prognose refers to it) ----------------
put(ov, "A1", "Betaalbuddy: prognose met € 5.000 lening van familie", f_title)
put(ov, "A2", "Dec 2026 t/m dec 2028. € 0 eigen geld, geen salaris. Advertenties nooit meer dan het saldo. Aannames, geen gemeten cijfers.", f_sub)
put(ov, "A4", "Kies scenario", f_b)
put(ov, "B4", "Basis", f_in, fill=fill_key)
dv = DataValidation(type="list", formula1='"Voorzichtig,Basis,Ambitieus,Tegenvaller"', allow_blank=False)
ov.add_data_validation(dv); dv.add(ov["B4"])
put(ov, "C4", "Kies in de gele cel. Vaste kosten pas je aan in Aannames (B12).", f_sub)
put(ov, "A5", "Vaste kosten per maand")
put(ov, "B5", "=Aannames!B12", f_link, EUR)
put(ov, "A6", "Scenario-nummer (hulpcel)", f_sub)
put(ov, "B6", '=MATCH(B4,Aannames!$B$19:$E$19,0)', f_norm, NUM)
put(ov, "A7", "Gemeenten-scenario (hulpcel)", f_sub)
put(ov, "B7", '=MATCH(INDEX(Aannames!$B$28:$E$28,B6),Aannames!$B$19:$D$19,0)', f_norm, NUM)

# ---------------- Prognose ----------------
put(pr, "A1", "Prognose per maand", f_title)
put(pr, "A2", '="Scenario: "&Overzicht!B4&"   |   vaste kosten € "&TEXT(Aannames!B12,"0")&" per maand"', f_link)
cols = ["Maand-nr", "Maand", "Jaar", "Fase", "Ads volgens plan", "Aflossing", "Marketing gemeenten", "Vaste kosten",
        "Ruimte voor ads", "Ads uitgegeven", "Ads tekort", "Klanten begin", "Nieuw via ads", "Nieuw organisch + doorverwijzing",
        "Opzeggers", "Klanten eind", "Omzet B2C (excl. btw)", "Kosten per klant", "Organisaties", "Inwoners via organisaties",
        "Omzet gemeenten", "Kosten per plek", "Omzet totaal", "Resultaat", "Saldo eind maand", "Schuld lening", "MRR (incl. btw)"]
header(pr, 4, cols)
S = "Overzicht!$B$6"; G = "Overzicht!$B$7"
for m in range(1, 26):
    rr = 4 + m
    prev = rr - 1
    naam, jaar = maandnaam(m)
    f = {}
    f["A"] = m
    f["B"] = naam
    f["C"] = str(jaar)
    f["D"] = f'=IF(A{rr}<=Aannames!$C$33,1,IF(A{rr}<=Aannames!$C$34,2,IF(A{rr}<=Aannames!$C$35,3,4)))'
    f["E"] = f'=INDEX(Aannames!$B$24:$E$27,D{rr},{S})'
    f["F"] = f'=IF(AND(A{rr}>=Aannames!$B$13,A{rr}<Aannames!$B$13+Aannames!$B$14),ROUND(Aannames!$B$15,2),0)'
    f["G"] = f'=INDEX(Gemeenten!$C{rr}:$Q{rr},1,({G}-1)*5+4)'
    f["H"] = '=Aannames!$B$12'
    saldo_prev = "(Aannames!$B$4+Aannames!$B$5)" if m == 1 else f"Y{prev}"
    f["I"] = f'=MAX(0,{saldo_prev}-F{rr}-G{rr}-H{rr})'
    f["J"] = f'=MIN(E{rr},I{rr})'
    f["K"] = f'=E{rr}-J{rr}'
    f["L"] = 0 if m == 1 else f"=P{prev}"
    f["M"] = f'=J{rr}/INDEX(Aannames!$B$20:$E$20,{S})'
    f["N"] = f'=INDEX(Aannames!$B$22:$E$22,{S})+L{rr}*INDEX(Aannames!$B$23:$E$23,{S})'
    f["O"] = f'=L{rr}*INDEX(Aannames!$B$21:$E$21,{S})'
    f["P"] = f'=L{rr}+M{rr}+N{rr}-O{rr}'
    f["Q"] = f'=P{rr}*Aannames!$B$8'
    f["R"] = f'=P{rr}*Aannames!$B$11'
    f["S"] = f'=INDEX(Gemeenten!$C{rr}:$Q{rr},1,({G}-1)*5+1)'
    f["T"] = f'=INDEX(Gemeenten!$C{rr}:$Q{rr},1,({G}-1)*5+2)'
    f["U"] = f'=INDEX(Gemeenten!$C{rr}:$Q{rr},1,({G}-1)*5+3)'
    f["V"] = f'=INDEX(Gemeenten!$C{rr}:$Q{rr},1,({G}-1)*5+5)'
    f["W"] = f'=Q{rr}+U{rr}'
    f["X"] = f'=Q{rr}-R{rr}-J{rr}+U{rr}-V{rr}-G{rr}-H{rr}'
    f["Y"] = f'={saldo_prev}+X{rr}-F{rr}'
    f["Z"] = f'=MAX(0,ROUND(Aannames!$B$4-SUM($F$5:F{rr}),0))'
    f["AA"] = f'=P{rr}*Aannames!$B$6+U{rr}'
    fm = {"A": NUM, "D": NUM, "E": EUR, "F": EUR, "G": EUR, "H": EUR, "I": EUR, "J": EUR, "K": EUR, "L": NUM, "M": NUM1, "N": NUM1,
          "O": NUM1, "P": NUM, "Q": EUR, "R": EUR, "S": NUM, "T": NUM, "U": EUR, "V": EUR, "W": EUR, "X": EUR, "Y": EUR, "Z": EUR, "AA": EUR}
    for col, v in f.items():
        c = pr[f"{col}{rr}"]; c.value = v
        c.font = f_link if (isinstance(v, str) and ("Gemeenten!" in v or v == "=Aannames!$B$12")) else f_norm
        if col in fm: c.number_format = fm[col]
        c.border = bot
    pr[f"Y{rr}"].font = f_b
# totals per year
tr = 31
put(pr, f"A{tr}", "Totalen", f_b)
for i, (jaar, a, b) in enumerate([("2027", 6, 17), ("2028", 18, 29)]):
    rr = tr + 1 + i
    put(pr, f"B{rr}", jaar, f_b)
    for col in ["J", "Q", "R", "U", "V", "G", "W", "X", "F"]:
        put(pr, f"{col}{rr}", f"=SUM({col}{a}:{col}{b})", f_b, EUR)
    put(pr, f"P{rr}", f"=P{b}", f_b, NUM)
    put(pr, f"Y{rr}", f"=Y{b}", f_b, EUR)
put(pr, "A35", "Jaar 2027 = rijen jan t/m dec 2027, 2028 = jan t/m dec 2028. Klanten en saldo: stand eind december.", f_sub)
widths = {"A": 8, "B": 10, "C": 7, "D": 6}
for c in range(1, 28):
    pr.column_dimensions[L(c)].width = widths.get(L(c), 12)
pr.freeze_panes = "C5"

# ---------------- Overzicht outputs ----------------
put(ov, "A9", "Uitkomsten gekozen scenario", f_b)
header(ov, 10, ["Kengetal", "Waarde", "Toelichting"])
outs = [
    ("Laagste saldo", "=MIN(Prognose!Y5:Y29)", EUR, "Zakt dit onder € 0, dan is de lening niet genoeg."),
    ("Maand met laagste saldo", "=INDEX(Prognose!B5:B29,MATCH(MIN(Prognose!Y5:Y29),Prognose!Y5:Y29,0))", None, None),
    ("Deel van de lening echt nodig", "=MAX(0,Aannames!B4-B11)", EUR, "Lening min laagste saldo."),
    ("Saldo eind 2027", "=Prognose!Y17", EUR, None),
    ("Saldo eind 2028 (na aflossen)", "=Prognose!Y29", EUR, None),
    ("Betalende klanten eind 2028", "=Prognose!P29", NUM, None),
    ("Organisaties eind 2028", "=Prognose!S29", NUM, None),
    ("Omzet 2027", "=Prognose!W32", EUR, "Excl. btw, B2C plus gemeenten."),
    ("Omzet 2028", "=Prognose!W33", EUR, None),
    ("Resultaat 2028", "=Prognose!X33", EUR, None),
    ("MRR december 2028 (incl. btw)", "=Prognose!AA29", EUR, None),
    ("Advertenties die niet konden (tekort)", "=SUM(Prognose!K5:K29)", EUR, "Plan min wat het saldo toeliet."),
    ("Lening nog open eind 2028", "=Prognose!Z29", EUR, None),
]
for i, (lab, fml, fmt, note) in enumerate(outs):
    rr = 11 + i
    put(ov, f"A{rr}", lab)
    c = put(ov, f"B{rr}", fml, f_link, fmt)
    if note: put(ov, f"C{rr}", note, f_sub)
ov["B11"].font = Font(name=F, size=10, bold=True, color="008000")

# static comparison
cr = 26
put(ov, f"A{cr}", "Alle scenario's naast elkaar (vastgelegd, berekend met lening.py op 30 nov 2026)", f_b)
put(ov, f"A{cr+1}", "Deze tabel rekent niet mee als je aannames wijzigt. Gebruik daarvoor de keuze hierboven.", f_sub)
header(ov, cr + 2, ["Variant | scenario", "Laagste saldo", "Maand laagste", "Saldo eind 2027", "Saldo eind 2028", "Klanten eind 2028", "Omzet 2028"])
combos = []
for v in ("Alleen marketing", "Met vaste kosten"):
    for s in scen:
        rows = [x for x in lening if x["variant"] == v and x["scenario"] == s]
        mn = min(rows, key=lambda x: x["saldo"])
        e27 = [x for x in rows if x["maand"] == "dec 2027"][0]
        e28 = rows[-1]
        om28 = sum(x["omzet_totaal"] for x in rows if x["jaar"] == 2028)
        combos.append((f"{v} | {s}", mn["saldo"], mn["maand"], e27["saldo"], e28["saldo"], e28["b2c_klanten"], om28))
for i, row in enumerate(combos):
    rr = cr + 3 + i
    for j, v in enumerate(row):
        c = ov.cell(row=rr, column=1 + j, value=v)
        c.font = f_in if j else f_norm
        c.number_format = [None, EUR, None, EUR, EUR, NUM, EUR][j] or "General"
        c.border = bot
ov.column_dimensions["A"].width = 38
ov.column_dimensions["B"].width = 16
ov.column_dimensions["C"].width = 44
for col in "DEFG": ov.column_dimensions[col].width = 16
put(ov, "A40", "Legenda: blauw = invoer, zwart = formule, groen = verwijzing naar ander tabblad, geel = keuze of belangrijkste aanname.", f_sub)

# chart
ch = LineChart()
ch.title = "Saldo eind van de maand (gekozen scenario)"
ch.y_axis.title = "€"; ch.x_axis.title = None
ch.height = 7.5; ch.width = 18
data = Reference(pr, min_col=25, min_row=4, max_row=29)
cats = Reference(pr, min_col=2, min_row=5, max_row=29)
ch.add_data(data, titles_from_data=True); ch.set_categories(cats)
ch.roundedCorners = False
ch.legend = None
ch.title.overlay = False
ch.y_axis.title.overlay = False
ch.x_axis.delete = False; ch.y_axis.delete = False
ch.y_axis.numFmt = '€ #,##0'
ov.add_chart(ch, "E9")

# ---------------- Alle scenario's (values) ----------------
put(al, "A1", "Alle scenario's per maand (vastgelegd)", f_title)
put(al, "A2", "Uitvoer van lening.py, 30 nov 2026. Vaste waarden om te vergelijken of te filteren; rekent niet mee.", f_sub)
acols = [("variant", "Variant", None), ("scenario", "Scenario", None), ("maand_nr", "Maand-nr", NUM), ("maand", "Maand", None),
         ("ads_plan", "Ads plan", EUR), ("ads", "Ads", EUR), ("b2c_klanten", "Klanten", NUM), ("b2c_omzet", "Omzet B2C", EUR),
         ("b2b_organisaties", "Organisaties", NUM), ("b2b_omzet", "Omzet gemeenten", EUR), ("omzet_totaal", "Omzet totaal", EUR),
         ("marketing_totaal", "Marketing", EUR), ("vaste_kosten", "Vaste kosten", EUR), ("resultaat", "Resultaat", EUR),
         ("aflossing", "Aflossing", EUR), ("saldo", "Saldo", EUR), ("schuld", "Schuld", EUR), ("mrr", "MRR", EUR)]
header(al, 4, [c[1] for c in acols])
for i, x in enumerate(lening):
    for j, (k, _, fmt) in enumerate(acols):
        c = al.cell(row=5 + i, column=1 + j, value=x[k]); c.font = f_in if j > 3 else f_norm
        if fmt: c.number_format = fmt
al.auto_filter.ref = f"A4:{L(len(acols))}{4 + len(lening)}"
al.column_dimensions["A"].width = 18; al.column_dimensions["B"].width = 13
for c in range(3, len(acols) + 1): al.column_dimensions[L(c)].width = 12
al.freeze_panes = "E5"

for ws in wb.worksheets:
    ws.sheet_view.showGridLines = False
wb.save(OUT)
print(OUT)
