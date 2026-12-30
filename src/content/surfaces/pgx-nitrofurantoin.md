---
title: "Nitrofurantoin and hemolysis"
license: cc0-1.0
diagram:
  summary: "Separate uncomplicated deficiency from chronic hemolysis before considering nitrofurantoin."
  topic: Pharmacogenetics
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Glucose-6-phosphate dehydrogenase deficiency"}, {"name": "Hemolysis"}, {"name": "G6PD"}, {"name": "Nitrofurantoin"}]
  specialties: ["Hematology", "Clinical pharmacology"]
  systems: ["Blood"]
  stages: ["Treatment"]
  patients: ["People with pharmacogenetic results"]
  boxes:
    result: ["cpic-2405438/r8738940", "cpic-2405438/r8738941", "cpic-2405438/r8738942", "cpic-2405438/r8738943", "cpic-2405438/r8738944"]
    action0x0: ["cpic-2405438/r8738940"]
    action0x1: ["cpic-2405438/r8738941"]
    action0x2: ["cpic-2405438/r8738942"]
    action0x3: ["cpic-2405438/r8738943"]
    action0x4: ["cpic-2405438/r8738944"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Nitrofurantoin and hemolysis" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    result{"Nitrofurantoin and hemolysis •<br/>G6PD result?"}
    action0x0["No reason to avoid on G6PD<br/>grounds alone"]
    result -->|"Normal"| action0x0
    action0x1["Use standard doses cautiously<br/>and monitor closely for anemia"]
    result -->|"Deficient"| action0x1
    action0x2["Avoid nitrofurantoin"]
    result -->|"Deficient with chronic<br/>hemolysis (CNSHA)"| action0x2
    action0x3["Measure enzyme activity if<br/>clarification is needed"]
    result -->|"Variable"| action0x3
    action0x4["Measure enzyme activity and<br/>follow the resulting risk<br/>category"]
    result -->|"Indeterminate"| action0x4
```

CNSHA means chronic nonspherocytic hemolytic anemia. Check the exact medicine, dose, other oxidative exposures and infection status.

Confirm eligibility for the specific medicine, age and indication. Review the full prescribing information, other medicines and organ function before applying any dose recommendation.

[ClinPGx data, version 69](https://www.clinpgx.org/guideline/PA166251450), accessed 30 December 2026. Related PubMed records 24787449, 36049896.
