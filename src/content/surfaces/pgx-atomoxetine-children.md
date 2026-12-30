---
title: "Atomoxetine in children"
license: cc0-1.0
diagram:
  summary: "Review weight-based dosing and the timing of a level for inadequate response without adverse effects."
  topic: Pharmacogenetics
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Attention deficit hyperactivity disorder"}, {"name": "CYP2D6"}, {"name": "Atomoxetine"}]
  specialties: ["Psychiatry", "Clinical pharmacology"]
  systems: ["Nervous system"]
  stages: ["Treatment"]
  patients: ["Children"]
  boxes:
    result: ["cpic-104243/r8737813", "cpic-104243/r8737817", "cpic-104243/r8737824", "cpic-104243/r8737830", "cpic-104243/r8737833", "cpic-104243/r8737834"]
    action0x0: ["cpic-104243/r8737813", "cpic-104243/r8737817", "cpic-104243/r8737824"]
    action0x1: ["cpic-104243/r8737830"]
    action0x2: ["cpic-104243/r8737833"]
    action0x3: ["cpic-104243/r8737834"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Atomoxetine in children" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    result{"Atomoxetine in children •<br/>CYP2D6 result?"}
    action0x0["Use weight-based initiation and<br/>review escalation after three<br/>days"]
    result -->|"Ultrarapid, Normal or Score 1.0"| action0x0
    action0x1["Review at two weeks. If needed,<br/>sample 2–4 hours after a dose"]
    result -->|"Score 0.75, 0.5, 0.25"| action0x1
    action0x2["Review at two weeks. If needed,<br/>sample four hours after a dose"]
    result -->|"Poor"| action0x2
    action0x3["No genotype-based<br/>recommendation"]
    result -->|"Indeterminate"| action0x3
```

Use a validated clinical activity score. For score 1.0 review the allele-specific caveats in the original guideline before choosing a schedule. Check tolerability and response before increasing the dose.

Review the full prescribing information, other medicines, organ function and the indication before applying any dose recommendation.

[ClinPGx data, version 73](https://www.clinpgx.org/guideline/PA166251459), accessed 30 December 2026. Related PubMed record 30801677.
