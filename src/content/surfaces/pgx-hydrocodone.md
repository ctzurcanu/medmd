---
title: "Hydrocodone for pain"
license: cc0-1.0
diagram:
  summary: "Consider response to label dosing and when a different analgesic may be appropriate."
  topic: Pharmacogenetics
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Pain"}, {"name": "CYP2D6"}, {"name": "Hydrocodone"}]
  specialties: ["Pain medicine", "Clinical pharmacology"]
  systems: ["Nervous system"]
  stages: ["Treatment"]
  patients: ["Adults"]
  boxes:
    result: ["cpic-100416/r8738647", "cpic-100416/r8738636", "cpic-100416/r8738637", "cpic-100416/r8738646", "cpic-100416/r8738641"]
    action0x0: ["cpic-100416/r8738647", "cpic-100416/r8738636"]
    action0x1: ["cpic-100416/r8738637", "cpic-100416/r8738646"]
    action0x2: ["cpic-100416/r8738641"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Hydrocodone for pain" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    result{"Hydrocodone for pain • CYP2D6<br/>result?"}
    action0x0["No genotype-based<br/>recommendation"]
    result -->|"Ultrarapid or Indeterminate"| action0x0
    action0x1["Use label dosing if eligible.<br/>Reassess the opioid if there is<br/>no response"]
    result -->|"Intermediate or Poor"| action0x1
    action0x2["Use label dosing only when<br/>eligible by age and weight"]
    result -->|"Normal"| action0x2
```

Check age restrictions, breastfeeding, respiratory risk and other contraindications first. A normal result does not make an otherwise contraindicated opioid appropriate.

Review the full prescribing information, other medicines, organ function and the indication before applying any dose recommendation.

[ClinPGx data, version 74](https://www.clinpgx.org/guideline/PA166251454), accessed 30 December 2026. Related PubMed records 22205192, 24458010, 33387367.
