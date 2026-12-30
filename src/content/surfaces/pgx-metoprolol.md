---
title: "Metoprolol and bradycardia"
license: cc0-1.0
diagram:
  summary: "Assess CYP2D6 status before starting metoprolol and monitor heart rate as the dose changes."
  topic: Pharmacogenetics
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Cardiovascular disease"}, {"name": "Bradycardia"}, {"name": "CYP2D6"}, {"name": "Metoprolol"}]
  specialties: ["Cardiology", "Clinical pharmacology"]
  systems: ["Cardiovascular system"]
  stages: ["Treatment"]
  patients: ["Adults"]
  boxes:
    result: ["cpic-5290480/r8738918", "cpic-5290480/r8738932", "cpic-5290480/r8738919", "cpic-5290480/r8738927", "cpic-5290480/r8738931"]
    action0x0: ["cpic-5290480/r8738918", "cpic-5290480/r8738932"]
    action0x1: ["cpic-5290480/r8738919", "cpic-5290480/r8738927"]
    action0x2: ["cpic-5290480/r8738931"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Metoprolol and bradycardia" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    result{"Metoprolol and bradycardia •<br/>CYP2D6 result?"}
    action0x0["No genotype-based<br/>recommendation"]
    result -->|"Ultrarapid or Indeterminate"| action0x0
    action0x1["Use the usual recommended<br/>starting dose"]
    result -->|"Normal or Intermediate"| action0x1
    action0x2["Start at the lowest recommended<br/>dose and titrate carefully.<br/>Monitor for bradycardia"]
    result -->|"Poor"| action0x2
```

Use a reported clinical phenotype. Check the evidence for the exact drug, recommendation strength and exceptions.

Review the full prescribing information, other medicines, organ function and the indication before applying any dose recommendation.

[ClinPGx data, version 29](https://www.clinpgx.org/guideline/PA166343383), accessed 30 December 2026. Related PubMed record 38951961.
