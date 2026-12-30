---
title: "Hydralazine in resistant hypertension"
license: cc0-1.0
diagram:
  summary: "Review the total daily starting dose and escalation in adults with resistant hypertension."
  topic: Pharmacogenetics
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Resistant hypertension"}, {"name": "NAT2"}, {"name": "Hydralazine"}]
  specialties: ["Cardiology", "Clinical pharmacology"]
  systems: ["Cardiovascular system"]
  stages: ["Treatment"]
  patients: ["Adults"]
  boxes:
    result: ["cpic-6478852/r8738632", "cpic-6478852/r8738633", "cpic-6478852/r8738634", "cpic-6478852/r8738635"]
    action0x0: ["cpic-6478852/r8738632", "cpic-6478852/r8738633"]
    action0x1: ["cpic-6478852/r8738634"]
    action0x2: ["cpic-6478852/r8738635"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Hydralazine in resistant hypertension" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    result{"Hydralazine in resistant<br/>hypertension • NAT2 result?"}
    action0x0["Consider a total starting dose<br/>of at least 75 mg/day. Titrate<br/>to tolerance"]
    result -->|"Rapid or Intermediate"| action0x0
    action0x1["Start at 40–75 mg/day. Use<br/>caution with totals of 200<br/>mg/day or more"]
    result -->|"Poor"| action0x1
    action0x2["No genotype-based<br/>recommendation"]
    result -->|"Indeterminate"| action0x2
```

Use only for the studied indication. Check the current dose ceiling and safety information before any increase.

Review the full prescribing information, other medicines, organ function and the indication before applying any dose recommendation.

[ClinPGx data, version 20](https://www.clinpgx.org/guideline/PA166416361), accessed 30 December 2026. Related PubMed record 40974042.
