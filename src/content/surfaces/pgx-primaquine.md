---
title: "Primaquine and hemolysis"
license: cc0-1.0
diagram:
  summary: "Review the G6PD phenotype and the precise malaria indication before considering primaquine."
  topic: Pharmacogenetics
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Glucose-6-phosphate dehydrogenase deficiency"}, {"name": "Hemolysis"}, {"name": "G6PD"}, {"name": "Primaquine"}]
  specialties: ["Hematology", "Clinical pharmacology"]
  systems: ["Blood"]
  stages: ["Treatment"]
  patients: ["People with pharmacogenetic results"]
  boxes:
    result: ["cpic-2405438/r8739182", "cpic-2405438/r8739183", "cpic-2405438/r8739184", "cpic-2405438/r8739185", "cpic-2405438/r8739186"]
    action0x0: ["cpic-2405438/r8739182"]
    action0x1: ["cpic-2405438/r8739183"]
    action0x2: ["cpic-2405438/r8739184"]
    action0x3: ["cpic-2405438/r8739185", "cpic-2405438/r8739186"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Primaquine and hemolysis" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    result{"Primaquine and hemolysis • G6PD<br/>result?"}
    action0x0["No reason to avoid on G6PD<br/>grounds alone"]
    result -->|"Normal"| action0x0
    action0x1["Avoid except for the specified<br/>malaria protocols under expert<br/>guidance"]
    result -->|"Deficient"| action0x1
    action0x2["Avoid primaquine"]
    result -->|"Deficient with chronic<br/>hemolysis (CNSHA)"| action0x2
    action0x3["Measure enzyme activity and<br/>follow the resulting risk<br/>category"]
    result -->|"Variable or Indeterminate"| action0x3
```

CNSHA means chronic nonspherocytic hemolytic anemia. Check the exact medicine, dose, other oxidative exposures and infection status. The malaria exceptions are indication-specific. Confirm the current malaria guideline before use.

Confirm eligibility for the specific medicine, age and indication. Review the full prescribing information, other medicines and organ function before applying any dose recommendation.

[ClinPGx data, version 69](https://www.clinpgx.org/guideline/PA166251450), accessed 30 December 2026. Related PubMed records 24787449, 36049896.
