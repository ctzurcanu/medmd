---
title: "Voriconazole in children"
license: cc0-1.0
diagram:
  summary: "A rapid metabolizer can start standard pediatric therapy with drug level monitoring. An ultrarapid result changes the choice of agent."
  topic: Pharmacogenetics
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Invasive fungal infection"}, {"name": "CYP2C19"}, {"name": "Voriconazole"}]
  specialties: ["Infectious diseases", "Clinical pharmacology"]
  systems: ["Immune system"]
  stages: ["Treatment"]
  patients: ["Children"]
  boxes:
    result: ["cpic-100410/r8739639", "cpic-100410/r8739632", "cpic-100410/r8739633", "cpic-100410/r8739634", "cpic-100410/r8739635", "cpic-100410/r8739637"]
    action0x0: ["cpic-100410/r8739639"]
    action0x1: ["cpic-100410/r8739632"]
    action0x2: ["cpic-100410/r8739633"]
    action0x3: ["cpic-100410/r8739634", "cpic-100410/r8739635"]
    action0x4: ["cpic-100410/r8739637"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Voriconazole in children" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    result{"Voriconazole in children •<br/>CYP2C19 result?"}
    action0x0["No genotype-based<br/>recommendation"]
    result -->|"Indeterminate"| action0x0
    action0x1["Select primary therapy<br/>independent of CYP2C19"]
    result -->|"Ultrarapid"| action0x1
    action0x2["Start at the usual dose and<br/>titrate using drug levels"]
    result -->|"Rapid"| action0x2
    action0x3["Use the usual recommended<br/>starting dose"]
    result -->|"Normal or Intermediate or<br/>likely intermediate"| action0x3
    action0x4["Prefer another agent. If<br/>essential, review lower dosing<br/>and drug levels"]
    result -->|"Poor or likely poor"| action0x4
```

Use a reported clinical phenotype. Check the evidence for the exact drug, recommendation strength and exceptions.

Review the full prescribing information, other medicines, organ function and the indication before applying any dose recommendation.

[ClinPGx data, version 73](https://www.clinpgx.org/guideline/PA166251456), accessed 30 December 2026. Related PubMed record 27981572.
