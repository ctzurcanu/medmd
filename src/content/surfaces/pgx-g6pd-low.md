---
title: "G6PD and low to no risk medicines"
license: cc0-1.0
diagram:
  summary: "Only the listed medicines at standard doses are covered. Aspirin is limited to 1 g per day or less."
  topic: Pharmacogenetics
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Glucose-6-phosphate dehydrogenase deficiency"}, {"name": "Hemolysis"}, {"name": "G6PD"}, {"name": "Aminosalicylic acid"}, {"name": "Aspirin"}, {"name": "Chloramphenicol"}, {"name": "Chloroquine"}, {"name": "Ciprofloxacin"}, {"name": "Dimercaprol"}, {"name": "Doxorubicin"}, {"name": "Furazolidone"}, {"name": "Glyburide"}, {"name": "Hydroxychloroquine"}, {"name": "Mafenide"}, {"name": "Nalidixic acid"}, {"name": "Norfloxacin"}, {"name": "Ofloxacin"}, {"name": "Phenazopyridine"}, {"name": "Quinine"}, {"name": "Sulfadiazine"}, {"name": "Sulfadimidine"}, {"name": "Sulfamethoxazole / trimethoprim"}, {"name": "Sulfanilamide"}, {"name": "Sulfasalazine"}, {"name": "Sulfisoxazole"}, {"name": "Tolbutamide"}, {"name": "Vitamin c"}, {"name": "Vitamin k"}]
  specialties: ["Hematology", "Clinical pharmacology"]
  systems: ["Blood"]
  stages: ["Treatment"]
  patients: ["People with pharmacogenetic results"]
  boxes:
    result: ["cpic-2405438/r8737548", "cpic-2405438/r8737804", "cpic-2405438/r8737549", "cpic-2405438/r8737805", "cpic-2405438/r8737947", "cpic-2405438/r8737551", "cpic-2405438/r8737807", "cpic-2405438/r8737550", "cpic-2405438/r8737806", "cpic-2405438/r8737948", "cpic-2405438/r8737552", "cpic-2405438/r8737808"]
    action0x0: ["cpic-2405438/r8737548", "cpic-2405438/r8737804"]
    action0x1: ["cpic-2405438/r8737549", "cpic-2405438/r8737805", "cpic-2405438/r8737947", "cpic-2405438/r8737551", "cpic-2405438/r8737807"]
    action0x2: ["cpic-2405438/r8737550", "cpic-2405438/r8737806", "cpic-2405438/r8737948"]
    action0x3: ["cpic-2405438/r8737552", "cpic-2405438/r8737808"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "G6PD and low to no risk medicines" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    result{"G6PD and low to no risk<br/>medicines • G6PD result?"}
    action0x0["No reason to avoid on G6PD<br/>grounds alone"]
    result -->|"Normal"| action0x0
    action0x1["No G6PD reason to avoid at<br/>standard doses"]
    result -->|"Deficient or Variable"| action0x1
    action0x2["Use cautiously with close<br/>monitoring for acute worsening<br/>of hemolysis"]
    result -->|"Deficient with chronic<br/>hemolysis (CNSHA)"| action0x2
    action0x3["Measure enzyme activity and<br/>follow the resulting risk<br/>category"]
    result -->|"Indeterminate"| action0x3
```

This diagram covers only aminosalicylic acid, aspirin, chloramphenicol, chloroquine, ciprofloxacin, dimercaprol, doxorubicin, furazolidone, glyburide, hydroxychloroquine, mafenide, nalidixic acid, norfloxacin, ofloxacin, phenazopyridine, quinine, sulfadiazine, sulfadimidine, sulfamethoxazole / trimethoprim, sulfanilamide, sulfasalazine, sulfisoxazole, tolbutamide, vitamin C, vitamin K.

CNSHA means chronic nonspherocytic hemolytic anemia. Check the exact medicine, dose, other oxidative exposures and infection status.

Confirm eligibility for the specific medicine, age and indication. Review the full prescribing information, other medicines and organ function before applying any dose recommendation.

[ClinPGx data, version 69](https://www.clinpgx.org/guideline/PA166251450), accessed 30 December 2026. Related PubMed records 24787449, 36049896.
