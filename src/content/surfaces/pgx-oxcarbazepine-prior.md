---
title: "Oxcarbazepine after prior tolerance"
license: cc0-1.0
diagram:
  summary: "Only after more than three months of consistent oxcarbazepine without a skin reaction."
  topic: Pharmacogenetics
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Epilepsy"}, {"name": "Severe cutaneous adverse reactions"}, {"name": "HLA-B"}, {"name": "Oxcarbazepine"}]
  specialties: ["Neurology", "Clinical pharmacology"]
  systems: ["Nervous system", "Skin"]
  stages: ["Treatment"]
  patients: ["People with pharmacogenetic results"]
  boxes:
    result: ["cpic-100423/r8739015", "cpic-100423/r8739016"]
    action0x0: ["cpic-100423/r8739015"]
    action0x1: ["cpic-100423/r8739016"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Oxcarbazepine after prior tolerance" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    result{"Oxcarbazepine after prior<br/>tolerance • HLA-B result?"}
    action0x0["Use standard guidance only<br/>after completing all indicated<br/>screening"]
    result -->|"*15:02 negative"| action0x0
    action0x1["Cautiously consider future use<br/>after confirmed tolerance"]
    result -->|"*15:02 positive"| action0x1
```

A missing result cannot exclude a risk allele. Negative tests do not exclude severe drug reactions. Review skin symptoms urgently.

Confirm eligibility for the specific medicine, age and indication. Review the full prescribing information, other medicines and organ function before applying any dose recommendation.

[ClinPGx data, version 73](https://www.clinpgx.org/guideline/PA166251448), accessed 30 December 2026. Related PubMed records 29392710, 23695185.
