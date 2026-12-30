---
title: "Paroxetine"
license: cc0-1.0
diagram:
  summary: "Select an antidepressant or adjust paroxetine initiation and maintenance by CYP2D6 phenotype."
  topic: Pharmacogenetics
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Depression"}, {"name": "CYP2D6"}, {"name": "Paroxetine"}]
  specialties: ["Psychiatry", "Clinical pharmacology"]
  systems: ["Nervous system"]
  stages: ["Treatment"]
  patients: ["People with pharmacogenetic results"]
  boxes:
    result: ["cpic-100413/r8739017", "cpic-100413/r8739028", "cpic-100413/r8739033", "cpic-100413/r8739037", "cpic-100413/r8739038"]
    action0x0: ["cpic-100413/r8739017"]
    action0x1: ["cpic-100413/r8739028"]
    action0x2: ["cpic-100413/r8739033"]
    action0x3: ["cpic-100413/r8739037"]
    action0x4: ["cpic-100413/r8739038"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Paroxetine" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    result{"Paroxetine • CYP2D6 result?"}
    action0x0["Select a drug less dependent on<br/>CYP2D6"]
    result -->|"Ultrarapid"| action0x0
    action0x1["Use the usual recommended<br/>starting dose"]
    result -->|"Normal"| action0x1
    action0x2["Consider a lower start and<br/>slower titration"]
    result -->|"Intermediate"| action0x2
    action0x3["Consider halving initial and<br/>maintenance doses and titrating<br/>slowly"]
    result -->|"Poor"| action0x3
    action0x4["No genotype-based<br/>recommendation"]
    result -->|"Indeterminate"| action0x4
```

Use a reported clinical phenotype. Check the evidence for the exact drug, recommendation strength and exceptions.

Confirm eligibility for the specific medicine, age and indication. Review the full prescribing information, other medicines and organ function before applying any dose recommendation.

[ClinPGx data, version 27](https://www.clinpgx.org/guideline/PA166251452), accessed 30 December 2026. Related PubMed records 37032427, 25974703.
