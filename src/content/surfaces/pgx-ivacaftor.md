---
title: "Ivacaftor in cystic fibrosis"
license: cc0-1.0
diagram:
  summary: "Use the reported CFTR response category and the current product label."
  topic: Pharmacogenetics
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Cystic fibrosis"}, {"name": "CFTR"}, {"name": "Ivacaftor"}]
  specialties: ["Respiratory medicine", "Clinical pharmacology"]
  systems: ["Respiratory system"]
  stages: ["Treatment"]
  patients: ["People with pharmacogenetic results"]
  boxes:
    result: ["cpic-100409/r8738864", "cpic-100409/r8738865"]
    action0x0: ["cpic-100409/r8738864"]
    action0x1: ["cpic-100409/r8738865"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Ivacaftor in cystic fibrosis" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    result{"Ivacaftor in cystic fibrosis •<br/>CFTR result?"}
    action0x0["Ivacaftor is not recommended"]
    result -->|"Nonresponsive"| action0x0
    action0x1["Use according to the current<br/>label"]
    result -->|"Responsive"| action0x1
```

Responsiveness here is the reported laboratory interpretation for ivacaftor. Unclassified variants need expert review.

Confirm eligibility for the specific medicine, age and indication. Review the full prescribing information, other medicines and organ function before applying any dose recommendation.

[ClinPGx data, version 73](https://www.clinpgx.org/guideline/PA166251449), accessed 30 December 2026. Related PubMed record 24598717.
