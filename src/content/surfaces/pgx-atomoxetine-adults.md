---
title: "Atomoxetine in adults"
license: cc0-1.0
diagram:
  summary: "Choose the timing of titration and concentration monitoring in adult ADHD."
  topic: Pharmacogenetics
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Attention deficit hyperactivity disorder"}, {"name": "CYP2D6"}, {"name": "Atomoxetine"}]
  specialties: ["Psychiatry", "Clinical pharmacology"]
  systems: ["Nervous system"]
  stages: ["Treatment"]
  patients: ["Adults"]
  boxes:
    result: ["cpic-104243/r8737835", "cpic-104243/r8737852", "cpic-104243/r8737855", "cpic-104243/r8737856"]
    action0x0: ["cpic-104243/r8737835"]
    action0x1: ["cpic-104243/r8737852", "cpic-104243/r8737855"]
    action0x2: ["cpic-104243/r8737856"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Atomoxetine in adults" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    result{"Atomoxetine in adults • CYP2D6<br/>result?"}
    action0x0["Start at 40 mg/day, increasing<br/>to 80 mg/day after three days"]
    result -->|"Ultrarapid, Normal or Score 1.0"| action0x0
    action0x1["Start at 40 mg/day. Reassess<br/>response and adverse effects<br/>after two weeks"]
    result -->|"Score 0.75, Score 0.5, Score<br/>0.25 or Poor"| action0x1
    action0x2["No genotype-based<br/>recommendation"]
    result -->|"Indeterminate"| action0x2
```

Use a validated clinical activity score. For score 1.0 review the allele-specific caveats in the original guideline before choosing a schedule. Check tolerability and response before increasing the dose.

Review the full prescribing information, other medicines, organ function and the indication before applying any dose recommendation.

[ClinPGx data, version 73](https://www.clinpgx.org/guideline/PA166251459), accessed 30 December 2026. Related PubMed record 30801677.
