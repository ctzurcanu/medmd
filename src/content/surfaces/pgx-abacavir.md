---
title: "Abacavir hypersensitivity risk"
license: cc0-1.0
diagram:
  summary: "Check HLA-B*57:01 before starting abacavir."
  topic: Pharmacogenetics
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "HIV infection"}, {"name": "Drug hypersensitivity"}, {"name": "HLA-B"}, {"name": "Abacavir"}]
  specialties: ["Infectious diseases", "Clinical pharmacology"]
  systems: ["Immune system"]
  stages: ["Treatment"]
  patients: ["People with pharmacogenetic results"]
  boxes:
    result: ["cpic-100421/r8737511", "cpic-100421/r8737512"]
    action0x0: ["cpic-100421/r8737511"]
    action0x1: ["cpic-100421/r8737512"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Abacavir hypersensitivity risk" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    result{"Abacavir hypersensitivity risk<br/>• HLA-B result?"}
    action0x0["Use standard dosing if<br/>otherwise eligible"]
    result -->|"*57:01 negative"| action0x0
    action0x1["Abacavir is not recommended"]
    result -->|"*57:01 positive"| action0x1
```

A previous suspected hypersensitivity reaction precludes rechallenge. A negative result does not replace clinical monitoring.

Confirm eligibility for the specific medicine, age and indication. Review the full prescribing information, other medicines and organ function before applying any dose recommendation.

[ClinPGx data, version 73](https://www.clinpgx.org/guideline/PA166251444), accessed 30 December 2026. Related PubMed records 22378157, 24561393.
