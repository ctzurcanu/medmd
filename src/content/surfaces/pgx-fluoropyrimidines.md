---
title: "Fluorouracil and capecitabine"
license: cc0-1.0
diagram:
  summary: "Use the reported DPYD activity score to assess starting doses and the risk of severe toxicity."
  topic: Pharmacogenetics
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Fluoropyrimidine toxicity"}, {"name": "DPYD"}, {"name": "Capecitabine"}, {"name": "Fluorouracil"}]
  specialties: ["Oncology", "Clinical pharmacology"]
  systems: ["Digestive system", "Blood"]
  stages: ["Treatment"]
  patients: ["People with pharmacogenetic results"]
  boxes:
    result: ["cpic-100419/r8738552", "cpic-100419/r8738553", "cpic-100419/r8738554", "cpic-100419/r8738555", "cpic-100419/r8738556"]
    action0x0: ["cpic-100419/r8738552"]
    action0x1: ["cpic-100419/r8738553"]
    action0x2: ["cpic-100419/r8738554"]
    action0x3: ["cpic-100419/r8738555"]
    action0x4: ["cpic-100419/r8738556"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Fluorouracil and capecitabine" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    result{"Fluorouracil and capecitabine •<br/>DPYD result?"}
    action0x0["Use the usual recommended<br/>starting dose"]
    result -->|"Score 2.0"| action0x0
    action0x1["Start at half dose. Adjust to<br/>tolerance and monitored levels"]
    result -->|"Score 1.5"| action0x1
    action0x2["Usually halve the start. Two<br/>copies of c.2846A>T may need a<br/>greater reduction. Adjust to<br/>tolerance and levels"]
    result -->|"Score 1.0"| action0x2
    action0x3["Avoid fluorouracil and its<br/>prodrugs. Review exceptional<br/>use with oncology"]
    result -->|"Score 0.5"| action0x3
    action0x4["Avoid fluorouracil and its<br/>prodrugs"]
    result -->|"Score 0.0"| action0x4
```

Only for a validated activity score. The oncology team should review toxicity, monitoring and any exceptional use. Recheck updated DPYD variant interpretations.

Confirm eligibility for the specific medicine, age and indication. Review the full prescribing information, other medicines and organ function before applying any dose recommendation.

[ClinPGx data, version 74](https://www.clinpgx.org/guideline/PA166251462), accessed 30 December 2026. Related PubMed records 29152729, 23988873.
