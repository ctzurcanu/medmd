---
title: "Efavirenz in adults and children over 40 kg"
license: cc0-1.0
diagram:
  summary: "Review CYP2B6 metabolism when the usual efavirenz regimen is 600 mg per day."
  topic: Pharmacogenetics
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "HIV infection"}, {"name": "CYP2B6"}, {"name": "Efavirenz"}]
  specialties: ["Infectious diseases", "Clinical pharmacology"]
  systems: ["Immune system", "Digestive system"]
  stages: ["Treatment"]
  patients: ["Adults", "Children"]
  boxes:
    result: ["cpic-104245/r8738546", "cpic-104245/r8738548", "cpic-104245/r8738549", "cpic-104245/r8738550", "cpic-104245/r8738551"]
    action0x0: ["cpic-104245/r8738546", "cpic-104245/r8738548"]
    action0x1: ["cpic-104245/r8738549"]
    action0x2: ["cpic-104245/r8738550"]
    action0x3: ["cpic-104245/r8738551"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Efavirenz in adults and children over 40 kg" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    result{"Efavirenz in adults and<br/>children over 40 kg • CYP2B6<br/>result?"}
    action0x0["Use standard dosing"]
    result -->|"Ultrarapid, Rapid or Normal"| action0x0
    action0x1["Consider a 400 mg daily start"]
    result -->|"Intermediate"| action0x1
    action0x2["Consider starting at 400 or 200<br/>mg daily"]
    result -->|"Poor"| action0x2
    action0x3["No genotype-based<br/>recommendation"]
    result -->|"Indeterminate"| action0x3
```

Use only in adults and children weighing more than 40 kg as specified in the source. Confirm the complete antiretroviral regimen and interaction profile.

Review the full prescribing information, other medicines, organ function and the indication before applying any dose recommendation.

[ClinPGx data, version 71](https://www.clinpgx.org/guideline/PA166251463), accessed 30 December 2026. Related PubMed record 31006110.
