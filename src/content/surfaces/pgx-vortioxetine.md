---
title: "Vortioxetine"
license: cc0-1.0
diagram:
  summary: "Assess whether CYP2D6 metabolism favors an alternative antidepressant, a usual start or a lower dose."
  topic: Pharmacogenetics
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Depression"}, {"name": "CYP2D6"}, {"name": "Vortioxetine"}]
  specialties: ["Psychiatry", "Clinical pharmacology"]
  systems: ["Nervous system"]
  stages: ["Treatment"]
  patients: ["People with pharmacogenetic results"]
  boxes:
    result: ["cpic-100413/r8739664", "cpic-100413/r8739659", "cpic-100413/r8739648", "cpic-100413/r8739668", "cpic-100413/r8739669"]
    action0x0: ["cpic-100413/r8739664", "cpic-100413/r8739659"]
    action0x1: ["cpic-100413/r8739648"]
    action0x2: ["cpic-100413/r8739668"]
    action0x3: ["cpic-100413/r8739669"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Vortioxetine" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    result{"Vortioxetine • CYP2D6 result?"}
    action0x0["Use the usual recommended<br/>starting dose"]
    result -->|"Intermediate or Normal"| action0x0
    action0x1["Choose another agent if<br/>possible. Review titration if<br/>essential"]
    result -->|"Ultrarapid"| action0x1
    action0x2["Start at half dose, maximum 10<br/>mg per day, or choose another<br/>drug"]
    result -->|"Poor"| action0x2
    action0x3["No genotype-based<br/>recommendation"]
    result -->|"Indeterminate"| action0x3
```

Use a reported clinical phenotype. Check the evidence for the exact drug, recommendation strength and exceptions.

Confirm eligibility for the specific medicine, age and indication. Review the full prescribing information, other medicines and organ function before applying any dose recommendation.

[ClinPGx data, version 27](https://www.clinpgx.org/guideline/PA166251452), accessed 30 December 2026. Related PubMed records 37032427, 25974703.
