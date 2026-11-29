"""Plan en mijlpalen voor de Betaalbuddy koersmeter.

Schrijft drie bestanden:
- plan.json: per scenario en maand (dec 2026 t/m dec 2028) wat de prognose verwacht.
  B2C uit Betaalbuddy_Forecast.xlsx (Calc Low/Base/High), B2B uit de gemeentenprognose
  2027-2028. Kosten: alleen marketing, zonder investering (zoals het dashboard
  'Betaalbuddy prognose B2C + gemeenten').
- mijlpalen.json: de mijlpalen, met doel en deadline. Doelen zijn ronde getallen op of
  onder de basisprognose; het script controleert dat.
- taken.json: wat er per mijlpaal moet gebeuren.
"""
import json
import sys
from pathlib import Path

from openpyxl import load_workbook
from openpyxl.utils import get_column_letter

xlsx, b2b_json, outdir = sys.argv[1], sys.argv[2], Path(sys.argv[3])
wb = load_workbook(xlsx, data_only=True)
b2b = json.load(open(b2b_json, encoding="utf-8"))["rows"]
KOPPEL = {"Voorzichtig": "Low", "Basis": "Base", "Ambitieus": "High"}
MND = ["jan", "feb", "mrt", "apr", "mei", "jun", "jul", "aug", "sep", "okt", "nov", "dec"]

plan = []
for scen, naam in KOPPEL.items():
    ws = wb[f"Calc {naam}"]
    b2b_s = {r["maand_nr"]: r for r in b2b if r["scenario"] == scen}
    opgebouwd = 0.0
    for mm in range(1, 26):  # modelmaand 1 = dec 2026, 25 = dec 2028
        col = get_column_letter(2 + mm)
        jaar, maand = (2026, 12) if mm == 1 else (2027 + (mm - 2) // 12, (mm - 2) % 12 + 1)
        r = b2b_s.get(mm - 1)  # gemeentenprognose begint in jan 2027
        mkt_c = ws[f"{col}9"].value
        nieuw = ws[f"{col}12"].value
        res_c = ws[f"{col}23"].value - mkt_c
        res_b = (r["omzet"] - r["kosten_variabel"] - r["kosten_acquisitie"]) if r else 0
        opgebouwd += res_c + res_b
        plan.append({
            "sleutel": f"{scen} {jaar}-{maand:02d}",
            "scenario": scen,
            "maand_key": f"{jaar}-{maand:02d}",
            "maand": f"{MND[maand - 1]} {jaar}",
            "b2c_klanten": round(ws[f"{col}15"].value),
            "b2c_nieuw": round(nieuw),
            "b2c_marketing": round(mkt_c),
            "b2c_kosten_per_nieuwe_klant": round(mkt_c / nieuw, 2) if nieuw else 0,
            "b2c_omzet": round(ws[f"{col}20"].value),
            "b2b_benaderd": r["benaderd"] if r else 0,
            "b2b_organisaties": r["organisaties_betalend"] if r else 0,
            "b2b_inwoners": r["inwoners_totaal"] if r else 0,
            "b2b_omzet": r["omzet"] if r else 0,
            "omzet_totaal": round(ws[f"{col}20"].value + (r["omzet"] if r else 0)),
            "resultaat_opgebouwd": round(opgebouwd),
        })

# --- Mijlpalen -------------------------------------------------------------------------
# metric: klanten | organisaties | cac | (leeg = alleen taken). richting: min (minstens) of max (hoogstens)
M = [
    ("m01", "Klaar voor de start", "Fundament live", "2026-12-14", "", None, "min",
     "Alles staat klaar voordat de eerste advertentie loopt."),
    ("m02", "Bewijzen (dec 2026 tot en met feb 2027)", "Eerste 25 betalende klanten", "2026-12-31", "klanten", 25, "min",
     "Plan Basis: 45 eind december."),
    ("m03", "Bewijzen (dec 2026 tot en met feb 2027)", "Eerste organisaties benaderd", "2027-01-31", "", None, "min",
     "Prio 1 gemaild in de eerste week van januari."),
    ("m04", "Bewijzen (dec 2026 tot en met feb 2027)", "100 betalende klanten", "2027-02-28", "klanten", 100, "min",
     "Plan Basis: 127 eind februari."),
    ("m05", "Bewijzen (dec 2026 tot en met feb 2027)", "Bewezen: kosten per nieuwe klant hoogstens €12", "2027-02-28", "cac", 12, "max",
     "Pas dan gaat het advertentiebudget in maart naar €1.000 per maand. Hoger? Dan blijft het €180 (stopregel)."),
    ("m06", "Herhalen (mrt tot en met aug 2027)", "Eerste betalende organisatie", "2027-04-30", "organisaties", 1, "min",
     "Plan Basis: 1 in april, uit de pilot."),
    ("m07", "Herhalen (mrt tot en met aug 2027)", "500 betalende klanten", "2027-06-30", "klanten", 500, "min",
     "Plan Basis: 513 eind juni."),
    ("m08", "Herhalen (mrt tot en met aug 2027)", "5 betalende organisaties", "2027-08-31", "organisaties", 5, "min",
     "Plan Basis: 5 eind augustus, met 20 organisaties per maand benaderd vanaf mei."),
    ("m09", "Opschalen (sep 2027 tot en met 2028)", "1.000 betalende klanten", "2027-11-30", "klanten", 1000, "min",
     "Plan Basis: 1.115 eind november, met €2.000 per maand advertenties vanaf september."),
    ("m10", "Opschalen (sep 2027 tot en met 2028)", "12 betalende organisaties", "2027-12-31", "organisaties", 12, "min",
     "Plan Basis: 12 eind 2027."),
    ("m11", "Opschalen (sep 2027 tot en met 2028)", "2.000 betalende klanten", "2028-09-30", "klanten", 2000, "min",
     "Plan Basis: 2.113 eind september 2028, 2.310 eind 2028."),
    ("m12", "Opschalen (sep 2027 tot en met 2028)", "32 betalende organisaties", "2028-12-31", "organisaties", 32, "min",
     "Plan Basis: 32 organisaties en 778 inwoners eind 2028."),
]
T = {
    "m01": [
        "Migratie 0008_organisaties.sql draaien in Supabase",
        "EmailTool-branch met de activatiecodes nalezen en naar main zetten",
        "PR 5 in BB_Design nalezen en mergen",
        "Onboarding v5.3 in Oxygen plaatsen en Mollie-formulieren 36 en 143 uitzetten",
        "Nieuwe homepage in Oxygen plaatsen; CJIB- en BKR-tekst controleren of weghalen",
        "Rank Math-velden en de OG-afbeelding invullen",
        "Tag Manager: site_cta en faq_open aan de trigger toevoegen",
        "Privacyverklaring v2.0 publiceren op /privacy/ en de link terugzetten",
        "Postmark-bewaartermijn zo kort mogelijk zetten",
        "Btw-behandeling van de abonnementsprijs checken met de boekhouder",
        "Aantal betalende klanten uit Mollie halen en als startpunt invullen",
    ],
    "m02": [
        "Tien persoonlijke berichten per dag sturen en het scorebord bijhouden (EERSTE-25.md)",
        "Organisch posten 'Rustig op tijd' van 14 december tot en met 3 januari",
        "Drie Meta-tests op €2 per dag starten",
        "Elke week in METEN.md kijken waar de onboarding afhaakt",
    ],
    "m03": [
        "Contactpersonen zoeken bij Verder, gemeente Geldrop-Mierlo en WIJeindhoven",
        "Prijs (€750 opstart plus €150 per 25 plekken) en het jaarcontract bevestigen",
        "Landingspagina /betaalbuddy-voor-gemeenten/ invullen en live zetten",
        "Mails aan prio 1 versturen in de eerste week van januari",
        "Uitvoerder schuldhulp in Nuenen en Waalre navragen",
        "Status per organisatie bijhouden in de prospectlijst",
    ],
    "m04": [
        "Betaalde test bb_rustig_2701 draaien van 4 tot en met 24 januari",
        "Hoekpagina /rustig-op-tijd/ maken",
        "ElevenLabs-credits aanvullen en de voice-overs genereren",
        "Referral voor huisgenoten aanzetten",
    ],
    "m05": [
        "Kosten per nieuwe klant per advertentie bijhouden uit Meta en Mollie",
        "Eind februari beslissen: naar €1.000 per maand of op €180 blijven",
    ],
    "m06": [
        "Verwerkersovereenkomst laten checken door een jurist",
        "Privacyblad voor de DPIA van de organisatie klaarzetten",
        "Contactregel in demovideo C3 invullen en opnieuw renderen",
        "Code aanmaken met org-nieuw en de handleiding printen met die code",
        "Kantoorbezoek: één keer samen doorlopen met de coach",
        "Testafspraak op A4 (10 inwoners, 2 maanden) laten tekenen",
    ],
    "m07": [
        "Advertentiebudget op €1.000 per maand, alleen zolang de kosten per klant hoogstens €12 zijn",
        "Creatorcodes inzetten en meten",
        "Opzeggers bellen of mailen: waarom stoppen ze?",
    ],
    "m08": [
        "Vanaf mei elke maand 20 organisaties benaderen, ook buiten de regio",
        "Invulscherm voor papieren rekeningen bouwen (belofte in de one-pager)",
        "Eerste kwartaaloverzicht met org-rapport naar de pilotorganisatie sturen",
        "Pilotorganisatie om een referentie vragen",
    ],
    "m09": [
        "Advertentiebudget vanaf september naar €2.000 per maand als de kosten per klant hoogstens €12 blijven",
        "Jaarabonnement (€34,90) overwegen en testen",
        "Prognose bijwerken met de echte cijfers van het eerste jaar",
    ],
    "m10": [
        "Contracten van de eerste organisaties verlengen (org-verleng)",
        "Paragraaf over organisaties toevoegen aan de privacyverklaring",
    ],
    "m11": [
        "Advertentiebudget op €2.000 per maand houden zolang de kosten per klant kloppen",
        "Bekijken of sms of WhatsApp (Buddy pro) nu de moeite waard is",
    ],
    "m12": [
        "Elke maand 20 organisaties blijven benaderen",
        "Uren per week aan organisaties bewaken (plan: 17 in de drukste maand)",
    ],
}

basis = {r["maand_key"]: r for r in plan if r["scenario"] == "Basis"}
mijlpalen, taken = [], []
for i, (mid, fase, naam, deadline, metric, doel, richting, toelichting) in enumerate(M):
    pk = deadline[:7]
    plan_waarde = None
    if metric == "klanten":
        plan_waarde = basis[pk]["b2c_klanten"]
    elif metric == "organisaties":
        plan_waarde = basis[pk]["b2b_organisaties"]
    if plan_waarde is not None:
        assert doel <= plan_waarde, (mid, doel, plan_waarde)
    mijlpalen.append({
        "id": mid, "volgorde": i + 1, "fase": fase, "mijlpaal": naam, "deadline": deadline,
        "metric": metric, "doel": doel if doel is not None else "", "richting": richting,
        "plan_basis_op_deadline": plan_waarde if plan_waarde is not None else "",
        "toelichting": toelichting,
    })
    for j, t in enumerate(T[mid]):
        taken.append({"taak_id": f"{mid}-t{j + 1:02d}", "mijlpaal_id": mid, "volgorde": j + 1, "taak": t})

code = Path(__file__).read_text(encoding="utf-8")
def schrijf(naam, rows, extra):
    meta = [{"label": "koers.py", "value": code, "type": "code", "lang": "python"}] + extra
    json.dump({"rows": rows, "meta": meta}, open(outdir / naam, "w", encoding="utf-8"), ensure_ascii=False)

schrijf("plan.json", plan, [
    {"label": "Invoer B2C", "value": "Betaalbuddy_Forecast.xlsx, Calc Low/Base/High, rijen 9, 12, 15, 20 en 23"},
    {"label": "Invoer B2B", "value": "prognose.json uit 'Betaalbuddy prognose gemeentenspoor 2027-2028'"},
    {"label": "Kosten", "value": "Alleen marketing plus kosten per klant; geen vaste kosten, geen investering"},
])
schrijf("mijlpalen.json", mijlpalen, [{"label": "Gemaakt", "value": "29 nov 2026, op basis van de basisprognose"}])
schrijf("taken.json", taken, [{"label": "Gemaakt", "value": "29 nov 2026, uit de open punten van de chats over Betaalbuddy"}])
print(len(plan), "planrijen,", len(mijlpalen), "mijlpalen,", len(taken), "taken")
