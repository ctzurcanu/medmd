---
title: "Venlafaxine"
license: cc0-1.0
diagram:
  summary: "Distinguish a poor CYP2D6 result from a result with insufficient evidence to change prescribing."
  topic: Pharmacogenetics
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Depression"}, {"name": "CYP2D6"}, {"name": "Venlafaxine"}]
  specialties: ["Psychiatry", "Clinical pharmacology"]
  systems: ["Nervous system"]
  stages: ["Treatment"]
  patients: ["People with pharmacogenetic results"]
  boxes:
    result: ["cpic-100413/r8739610", "cpic-100413/r8739621", "cpic-100413/r8739630", "cpic-100413/r8739631"]
    action0x0: ["cpic-100413/r8739610"]
    action0x1: ["cpic-100413/r8739621"]
    action0x2: ["cpic-100413/r8739630"]
    action0x3: ["cpic-100413/r8739631"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Venlafaxine" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    result{"Venlafaxine • CYP2D6 result?"}
    action0x0["No change advised solely on<br/>this result"]
    result -->|"Ultrarapid or Intermediate"| action0x0
    action0x1["Use the usual recommended<br/>starting dose"]
    result -->|"Normal"| action0x1
    action0x2["Consider another antidepressant<br/>less dependent on CYP2D6"]
    result -->|"Poor"| action0x2
    action0x3["No genotype-based<br/>recommendation"]
    result -->|"Indeterminate"| action0x3
```

Use a reported clinical phenotype. Check the evidence for the exact drug, recommendation strength and exceptions.

Confirm eligibility for the specific medicine, age and indication. Review the full prescribing information, other medicines and organ function before applying any dose recommendation.

[ClinPGx data, version 27](https://www.clinpgx.org/guideline/PA166251452), accessed 30 December 2026. Related PubMed records 37032427, 25974703.
