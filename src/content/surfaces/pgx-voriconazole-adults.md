---
title: "Voriconazole in adults"
license: cc0-1.0
diagram:
  summary: "Select initial antifungal therapy by CYP2C19 metabolism and the risk of low or high exposure."
  topic: Pharmacogenetics
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Invasive fungal infection"}, {"name": "CYP2C19"}, {"name": "Voriconazole"}]
  specialties: ["Infectious diseases", "Clinical pharmacology"]
  systems: ["Immune system"]
  stages: ["Treatment"]
  patients: ["Adults"]
  boxes:
    result: ["cpic-100410/r8739640", "cpic-100410/r8739641", "cpic-100410/r8739642", "cpic-100410/r8739643", "cpic-100410/r8739645", "cpic-100410/r8739647"]
    action0x0: ["cpic-100410/r8739640", "cpic-100410/r8739641"]
    action0x1: ["cpic-100410/r8739642", "cpic-100410/r8739643"]
    action0x2: ["cpic-100410/r8739645"]
    action0x3: ["cpic-100410/r8739647"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Voriconazole in adults" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    result{"Voriconazole in adults •<br/>CYP2C19 result?"}
    action0x0["Select primary therapy<br/>independent of CYP2C19"]
    result -->|"Ultrarapid or Rapid"| action0x0
    action0x1["Use the usual recommended<br/>starting dose"]
    result -->|"Normal or Intermediate or<br/>likely intermediate"| action0x1
    action0x2["Prefer another agent. If<br/>essential, review lower dosing<br/>and drug levels"]
    result -->|"Poor or likely poor"| action0x2
    action0x3["No genotype-based<br/>recommendation"]
    result -->|"Indeterminate"| action0x3
```

Use a reported clinical phenotype. Check the evidence for the exact drug, recommendation strength and exceptions.

Review the full prescribing information, other medicines, organ function and the indication before applying any dose recommendation.

[ClinPGx data, version 73](https://www.clinpgx.org/guideline/PA166251456), accessed 30 December 2026. Related PubMed record 27981572.
