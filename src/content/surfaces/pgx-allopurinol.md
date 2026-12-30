---
title: "Allopurinol hypersensitivity risk"
license: cc0-1.0
diagram:
  summary: "Use HLA-B*58:01 status when assessing risk of a severe cutaneous reaction."
  topic: Pharmacogenetics
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Gout"}, {"name": "Drug hypersensitivity"}, {"name": "HLA-B"}, {"name": "Allopurinol"}]
  specialties: ["Rheumatology", "Clinical pharmacology"]
  systems: ["Musculoskeletal system", "Skin"]
  stages: ["Treatment"]
  patients: ["People with pharmacogenetic results"]
  boxes:
    result: ["cpic-100422/r8737513", "cpic-100422/r8737514"]
    action0x0: ["cpic-100422/r8737513"]
    action0x1: ["cpic-100422/r8737514"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Allopurinol hypersensitivity risk" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    result{"Allopurinol hypersensitivity<br/>risk • HLA-B result?"}
    action0x0["Follow standard dosing guidance<br/>if otherwise eligible"]
    result -->|"*58:01 negative"| action0x0
    action0x1["Allopurinol is contraindicated"]
    result -->|"*58:01 positive"| action0x1
```

Check renal function and monitor for skin reactions even after a negative result.

Confirm eligibility for the specific medicine, age and indication. Review the full prescribing information, other medicines and organ function before applying any dose recommendation.

[ClinPGx data, version 73](https://www.clinpgx.org/guideline/PA166251446), accessed 30 December 2026. Related PubMed records 23232549, 26094938.
