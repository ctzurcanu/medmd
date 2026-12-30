---
title: "Celecoxib, flurbiprofen, ibuprofen and lornoxicam"
license: cc0-1.0
diagram:
  summary: "Use the activity score for intermediate metabolism. Before increasing the dose in poor metabolizers, wait for steady state and at least eight days for celecoxib or five for the other three medicines."
  topic: Pharmacogenetics
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Pain"}, {"name": "NSAID toxicity"}, {"name": "CYP2C9"}, {"name": "Celecoxib"}, {"name": "Flurbiprofen"}, {"name": "Ibuprofen"}, {"name": "Lornoxicam"}]
  specialties: ["Pain medicine", "Rheumatology", "Clinical pharmacology"]
  systems: ["Musculoskeletal system"]
  stages: ["Treatment"]
  patients: ["People with pharmacogenetic results"]
  boxes:
    result: ["cpic-110058/r8737922", "cpic-110058/r8737923", "cpic-110058/r8737924", "cpic-110058/r8737925", "cpic-110058/r8737927"]
    action0x0: ["cpic-110058/r8737922", "cpic-110058/r8737923"]
    action0x1: ["cpic-110058/r8737924"]
    action0x2: ["cpic-110058/r8737925"]
    action0x3: ["cpic-110058/r8737927"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Celecoxib, flurbiprofen, ibuprofen and lornoxicam" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    result{"Celecoxib, flurbiprofen,<br/>ibuprofen and lornoxicam •<br/>CYP2C9 result?"}
    action0x0["Use the usual recommended<br/>starting dose"]
    result -->|"Normal or Score 1.5"| action0x0
    action0x1["Use the lowest recommended<br/>starting dose"]
    result -->|"Score 1.0"| action0x1
    action0x2["Use 25–50% of both the lowest<br/>start and the usual ceiling.<br/>Wait for steady state before<br/>increases"]
    result -->|"Poor"| action0x2
    action0x3["No genotype-based<br/>recommendation"]
    result -->|"Indeterminate"| action0x3
```

This diagram covers only celecoxib, flurbiprofen, ibuprofen, lornoxicam.

Numeric labels refer to the CYP2C9 activity score. Use the lowest effective dose for the shortest appropriate duration. Check the medication-specific titration interval, kidney function and adverse effects. For poor metabolizers, [Table 2](https://files.cpicpgx.org/data/guideline/publication/NSAID/2020/32189324.pdf) gives a minimum of eight days for celecoxib and five for the other three medicines before any increase.

Confirm eligibility for the specific medicine, age and indication. Review the full prescribing information, other medicines and organ function before applying any dose recommendation.

[ClinPGx data, version 71](https://www.clinpgx.org/guideline/PA166251464), accessed 30 December 2026. Related PubMed record 32189324.
