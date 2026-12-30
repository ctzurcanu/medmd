---
title: "Piroxicam and tenoxicam"
license: cc0-1.0
diagram:
  summary: "Review alternatives to these long-acting anti-inflammatory drugs when clearance is reduced."
  topic: Pharmacogenetics
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Pain"}, {"name": "NSAID toxicity"}, {"name": "CYP2C9"}, {"name": "Piroxicam"}, {"name": "Tenoxicam"}]
  specialties: ["Pain medicine", "Rheumatology", "Clinical pharmacology"]
  systems: ["Musculoskeletal system"]
  stages: ["Treatment"]
  patients: ["People with pharmacogenetic results"]
  boxes:
    result: ["cpic-110058/r8739169", "cpic-110058/r8739164", "cpic-110058/r8739165", "cpic-110058/r8739166", "cpic-110058/r8739316"]
    action0x0: ["cpic-110058/r8739169"]
    action0x1: ["cpic-110058/r8739164", "cpic-110058/r8739165"]
    action0x2: ["cpic-110058/r8739166", "cpic-110058/r8739316"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Piroxicam and tenoxicam" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    result{"Piroxicam and tenoxicam •<br/>CYP2C9 result?"}
    action0x0["No genotype-based<br/>recommendation"]
    result -->|"Indeterminate"| action0x0
    action0x1["Use the usual recommended<br/>starting dose"]
    result -->|"Normal or Score 1.5"| action0x1
    action0x2["Choose an alternative less<br/>affected by CYP2C9"]
    result -->|"Score 1.0 or Poor"| action0x2
```

Numeric labels refer to the CYP2C9 activity score. Use the lowest effective dose for the shortest appropriate duration. Check the medication-specific titration interval, kidney function and adverse effects.

Confirm eligibility for the specific medicine, age and indication. Review the full prescribing information, other medicines and organ function before applying any dose recommendation.

[ClinPGx data, version 71](https://www.clinpgx.org/guideline/PA166251464), accessed 30 December 2026. Related PubMed record 32189324.
