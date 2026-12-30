---
title: "Citalopram and escitalopram"
license: cc0-1.0
diagram:
  summary: "Choose a starting strategy by CYP2C19 phenotype and reassess response before changing maintenance therapy."
  topic: Pharmacogenetics
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Depression"}, {"name": "CYP2C19"}, {"name": "Citalopram"}, {"name": "Escitalopram"}]
  specialties: ["Psychiatry", "Clinical pharmacology"]
  systems: ["Nervous system"]
  stages: ["Treatment"]
  patients: ["People with pharmacogenetic results"]
  boxes:
    result: ["cpic-100413/r8737971", "cpic-100413/r8737972", "cpic-100413/r8737973", "cpic-100413/r8737974", "cpic-100413/r8737976", "cpic-100413/r8737978"]
    action0x0: ["cpic-100413/r8737971"]
    action0x1: ["cpic-100413/r8737972"]
    action0x2: ["cpic-100413/r8737973"]
    action0x3: ["cpic-100413/r8737974"]
    action0x4: ["cpic-100413/r8737976"]
    action0x5: ["cpic-100413/r8737978"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Citalopram and escitalopram" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart LR
    result{"Citalopram and escitalopram •<br/>CYP2C19 result?"}
    action0x0["Consider an alternative less<br/>dependent on CYP2C19"]
    result -->|"Ultrarapid"| action0x0
    action0x1["Usual start. Review dose or<br/>switch if response is<br/>inadequate"]
    result -->|"Rapid"| action0x1
    action0x2["Use the usual recommended<br/>starting dose"]
    result -->|"Normal"| action0x2
    action0x3["Usual start. Consider slower<br/>increases and lower maintenance"]
    result -->|"Intermediate or likely<br/>intermediate"| action0x3
    action0x4["Consider another agent or lower<br/>dosing with slower titration"]
    result -->|"Poor or likely poor"| action0x4
    action0x5["No genotype-based<br/>recommendation"]
    result -->|"Indeterminate"| action0x5
```

For citalopram in CYP2C19 poor metabolizers, check the QT warning and maximum dose of 20 mg per day. The drugs have different dose limits.

Confirm eligibility for the specific medicine, age and indication. Review the full prescribing information, other medicines and organ function before applying any dose recommendation.

[ClinPGx data, version 27](https://www.clinpgx.org/guideline/PA166251452), accessed 30 December 2026. Related PubMed records 37032427, 25974703.
