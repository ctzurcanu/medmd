---
title: "Meloxicam"
license: cc0-1.0
diagram:
  summary: "Assess whether the CYP2C9 result supports standard initiation, a reduced dose or a different anti-inflammatory."
  topic: Pharmacogenetics
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Pain"}, {"name": "NSAID toxicity"}, {"name": "CYP2C9"}, {"name": "Meloxicam"}]
  specialties: ["Pain medicine", "Rheumatology", "Clinical pharmacology"]
  systems: ["Musculoskeletal system"]
  stages: ["Treatment"]
  patients: ["People with pharmacogenetic results"]
  boxes:
    result: ["cpic-110058/r8738875", "cpic-110058/r8738872", "cpic-110058/r8738873", "cpic-110058/r8738874", "cpic-110058/r8738877"]
    action0x0: ["cpic-110058/r8738875"]
    action0x1: ["cpic-110058/r8738872", "cpic-110058/r8738873"]
    action0x2: ["cpic-110058/r8738874"]
    action0x3: ["cpic-110058/r8738877"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Meloxicam" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    result{"Meloxicam • CYP2C9 result?"}
    action0x0["Choose an alternative less<br/>affected by CYP2C9"]
    result -->|"Poor"| action0x0
    action0x1["Use the usual recommended<br/>starting dose"]
    result -->|"Normal or Score 1.5"| action0x1
    action0x2["Halve the lowest start and the<br/>maximum. Wait for steady state,<br/>at least seven days, before<br/>increases"]
    result -->|"Score 1.0"| action0x2
    action0x3["No genotype-based<br/>recommendation"]
    result -->|"Indeterminate"| action0x3
```

Numeric labels refer to the CYP2C9 activity score. Use the lowest effective dose for the shortest appropriate duration. Check the medication-specific titration interval, kidney function and adverse effects.

Confirm eligibility for the specific medicine, age and indication. Review the full prescribing information, other medicines and organ function before applying any dose recommendation.

[ClinPGx data, version 71](https://www.clinpgx.org/guideline/PA166251464), accessed 30 December 2026. Related PubMed record 32189324.
