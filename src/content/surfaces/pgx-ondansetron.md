---
title: "Ondansetron and tropisetron"
license: cc0-1.0
diagram:
  summary: "An ultrarapid CYP2D6 result can affect prevention of nausea and vomiting."
  topic: Pharmacogenetics
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Nausea and vomiting"}, {"name": "CYP2D6"}, {"name": "Ondansetron"}, {"name": "Tropisetron"}]
  specialties: ["Gastroenterology", "Oncology", "Clinical pharmacology"]
  systems: ["Digestive system"]
  stages: ["Treatment"]
  patients: ["People with pharmacogenetic results"]
  boxes:
    result: ["cpic-100417/r8739007", "cpic-100417/r8739012", "cpic-100417/r8738991", "cpic-100417/r8738996"]
    action0x0: ["cpic-100417/r8739007", "cpic-100417/r8739012"]
    action0x1: ["cpic-100417/r8738991"]
    action0x2: ["cpic-100417/r8738996"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Ondansetron and tropisetron" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    result{"Ondansetron and tropisetron •<br/>CYP2D6 result?"}
    action0x0["No genotype-based<br/>recommendation"]
    result -->|"Intermediate, Poor or<br/>Indeterminate"| action0x0
    action0x1["Use the usual recommended<br/>starting dose"]
    result -->|"Normal"| action0x1
    action0x2["Select another agent such as<br/>granisetron"]
    result -->|"Ultrarapid"| action0x2
```

Use a reported clinical phenotype. Check the evidence for the exact drug, recommendation strength and exceptions.

Confirm eligibility for the specific medicine, age and indication. Review the full prescribing information, other medicines and organ function before applying any dose recommendation.

[ClinPGx data, version 73](https://www.clinpgx.org/guideline/PA166251457), accessed 30 December 2026. Related PubMed records 28002639, 41979467.
