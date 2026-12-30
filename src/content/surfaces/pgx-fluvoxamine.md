---
title: "Fluvoxamine"
license: cc0-1.0
diagram:
  summary: "CYP2D6 poor metabolism may warrant a change in the first dose and pace of titration."
  topic: Pharmacogenetics
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Depression"}, {"name": "CYP2D6"}, {"name": "Fluvoxamine"}]
  specialties: ["Psychiatry", "Clinical pharmacology"]
  systems: ["Nervous system"]
  stages: ["Treatment"]
  patients: ["People with pharmacogenetic results"]
  boxes:
    result: ["cpic-100413/r8738626", "cpic-100413/r8738621", "cpic-100413/r8738610", "cpic-100413/r8738631", "cpic-100413/r8738630"]
    action0x0: ["cpic-100413/r8738626", "cpic-100413/r8738621"]
    action0x1: ["cpic-100413/r8738610", "cpic-100413/r8738631"]
    action0x2: ["cpic-100413/r8738630"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Fluvoxamine" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    result{"Fluvoxamine • CYP2D6 result?"}
    action0x0["Use the usual recommended<br/>starting dose"]
    result -->|"Intermediate or Normal"| action0x0
    action0x1["No genotype-based<br/>recommendation"]
    result -->|"Ultrarapid or Indeterminate"| action0x1
    action0x2["Consider starting 25–50% lower<br/>with slower titration or<br/>another drug"]
    result -->|"Poor"| action0x2
```

Use a reported clinical phenotype. Check the evidence for the exact drug, recommendation strength and exceptions.

Confirm eligibility for the specific medicine, age and indication. Review the full prescribing information, other medicines and organ function before applying any dose recommendation.

[ClinPGx data, version 27](https://www.clinpgx.org/guideline/PA166251452), accessed 30 December 2026. Related PubMed records 37032427, 25974703.
