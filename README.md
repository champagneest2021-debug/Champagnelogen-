# Champagnelogen

Logens hjemmeside: Champagneloggen, kort over Champagne, medlemsprofiler, regler (Magnum Dogma Potus Aurei) og bøder (Liber Poenarum).

## Filerne

| Fil | Indhold |
|---|---|
| `index.html` | Selve hjemmesiden |
| `champagner.csv` | Alle champagner, logen har smagt |
| `kaaringer.csv` | Årets Champagne Connaisseur og Årets Champagne pr. sæson |

## Medlemmernes indtastninger og forslag

Alle medlemmer kan tilføje champagner og forslag under **+ Tilføj** på hjemmesiden. Indtastningerne gemmes i Google-regnearket *Champagnelogen – indtastninger* i Patricks Google Drev via et lille Apps Script (`apps-script.gs`). Webadressen til scriptet står øverst i `index.html` ved `apiUrl`.

- Fejl rettes eller slettes direkte i regnearket. Siden opdateres med det samme.
- Rækker med status `forslag` vises kun som medlemsforslag og tæller ikke med som smagt.

## Sådan opdateres den historiske log

### Mulighed A – direkte her på GitHub (enklest)

1. Åbn `champagner.csv` og tryk på blyanten (Edit).
2. Tilføj én linje nederst pr. champagne, fx:
   `6,1,Bollinger,Special Cuvée,NV,Brut,Andreas,Aÿ,512,6,100,ja,ja,`
3. Tryk **Commit changes**. Siden er opdateret efter 1–2 minutter.

Årets kåringer tilføjes på samme måde i `kaaringer.csv`.

### Mulighed B – fra et Google-regneark

1. Opret et Google-regneark og importér `champagner.csv` (Filer > Importér > Upload).
2. Vælg **Filer > Del > Udgiv på nettet**, vælg arket og formatet **CSV**, og kopiér linket.
3. Åbn `index.html` her på GitHub, tryk på blyanten, og indsæt linket mellem citationstegnene ved `champagnerCsv:''` øverst i filen. Gør det samme for kåringerne i et ekstra ark, hvis I vil (`kaaringerCsv`).
4. Indsæt evt. det almindelige link til regnearket ved `redigerLink:''`. Så viser siden knappen "Opdater loggen".
5. Tryk **Commit changes**. Fremover skal Andreas kun opdatere regnearket. Google kan være op til 5 minutter om at vise ændringerne.

## Kolonnerne i champagner.csv

| Kolonne | Forklaring |
|---|---|
| `saeson` | Sæsonnummer (0 = prøvesmagningen) |
| `moede` | Mødets nummer i sæsonen, 1–4 |
| `hus` | Champagnehuset, fx Bollinger |
| `cuvee` | Cuvée, fx Special Cuvée (må være tom) |
| `aargang` | Årgang eller NV |
| `type` | Fx Brut, Extra Brut, Blanc de Blancs |
| `medbragt_af` | Andreas, Patrick, Mia & Kristoffer, Victoria & Jacob, Tidligere medlem eller Gæst |
| `landsby` | Landsbyen huset ligger i – skal staves som på kortet, ellers vises huset ikke på kortet |
| `point_i_alt` | Champagnens samlede point |
| `antal_smagere` | Hvor mange der gav point |
| `maks_pr_smager` | Maks. point pr. smager (30 i sæson 1–3, 100 fra sæson 4) |
| `vinder` | `ja` hvis champagnen vandt aftenen |
| `blind` | `ja` hvis den var med i blindsmagningen |
| `note` | Fri tekst |

Champagnefaktoren regnes ud af siden: point i alt ÷ antal smagere ÷ maks. pr. smager × 100.

Tekst med komma skal stå i citationstegn, fx `"Blanc de Blancs, Grand Cru"`.
