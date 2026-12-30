---
title: "Atazanavir and jaundice"
license: cc0-1.0
diagram:
  summary: "Discuss bilirubin elevation and whether jaundice would make treatment unacceptable."
  topic: Pharmacogenetics
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "HIV infection"}, {"name": "UGT1A1"}, {"name": "Atazanavir"}]
  specialties: ["Infectious diseases", "Clinical pharmacology"]
  systems: ["Immune system", "Digestive system"]
  stages: ["Treatment"]
  patients: ["People with pharmacogenetic results"]
  boxes:
    result: ["cpic-100429/r8737812", "cpic-100429/r8737809", "cpic-100429/r8737810", "cpic-100429/r8737811"]
    action0x0: ["cpic-100429/r8737812"]
    action0x1: ["cpic-100429/r8737809", "cpic-100429/r8737810"]
    action0x2: ["cpic-100429/r8737811"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Atazanavir and jaundice" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    result{"Atazanavir and jaundice •<br/>UGT1A1 result?"}
    action0x0["No genotype-based<br/>recommendation"]
    result -->|"Indeterminate"| action0x0
    action0x1["No genetic reason to avoid.<br/>Explain the risk of jaundice"]
    result -->|"Normal or Intermediate"| action0x1
    action0x2["Consider another agent,<br/>especially if jaundice is a<br/>concern"]
    result -->|"Poor"| action0x2
```

Use a reported clinical phenotype. Check the evidence for the exact drug, recommendation strength and exceptions.

Confirm eligibility for the specific medicine, age and indication. Review the full prescribing information, other medicines and organ function before applying any dose recommendation.

[ClinPGx data, version 73](https://www.clinpgx.org/guideline/PA166251453), accessed 30 December 2026. Related PubMed record 26417955.
