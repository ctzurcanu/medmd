---
title: "Desipramine and nortriptyline"
license: cc0-1.0
diagram:
  summary: "Review the target dose, expected effect and need for therapeutic drug monitoring by CYP2D6 phenotype."
  topic: Pharmacogenetics
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Depression"}, {"name": "CYP2D6"}, {"name": "Desipramine"}, {"name": "Nortriptyline"}]
  specialties: ["Psychiatry", "Clinical pharmacology"]
  systems: ["Nervous system"]
  stages: ["Treatment"]
  patients: ["People with pharmacogenetic results"]
  boxes:
    result: ["cpic-100414/r8738321", "cpic-100414/r8738310", "cpic-100414/r8738945", "cpic-100414/r8738326", "cpic-100414/r8738961", "cpic-100414/r8738963", "cpic-100414/r8738330", "cpic-100414/r8738965", "cpic-100414/r8738331", "cpic-100414/r8738966"]
    action0x0: ["cpic-100414/r8738321"]
    action0x1: ["cpic-100414/r8738310", "cpic-100414/r8738945"]
    action0x2: ["cpic-100414/r8738326", "cpic-100414/r8738961", "cpic-100414/r8738963"]
    action0x3: ["cpic-100414/r8738330", "cpic-100414/r8738965"]
    action0x4: ["cpic-100414/r8738331", "cpic-100414/r8738966"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Desipramine and nortriptyline" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    result{"Desipramine and nortriptyline •<br/>CYP2D6 result?"}
    action0x0["Use the usual recommended<br/>starting dose"]
    result -->|"Normal"| action0x0
    action0x1["Avoid if possible. If<br/>essential, review a higher<br/>target with level monitoring"]
    result -->|"Ultrarapid"| action0x1
    action0x2["Consider a 25% lower target and<br/>monitor drug levels"]
    result -->|"Intermediate"| action0x2
    action0x3["Avoid if possible. If<br/>essential, consider half the<br/>target and monitor levels"]
    result -->|"Poor"| action0x3
    action0x4["No genotype-based<br/>recommendation"]
    result -->|"Indeterminate"| action0x4
```

For higher-dose therapy such as treatment of depression. Here the starting dose means the initial steady-state target after titration. Low-dose pain treatment requires separate assessment. Check serum drug concentrations when adjusting therapy.

Confirm eligibility for the specific medicine, age and indication. Review the full prescribing information, other medicines and organ function before applying any dose recommendation.

[ClinPGx data, version 73](https://www.clinpgx.org/guideline/PA166251445), accessed 30 December 2026. Related PubMed records 23486447, 27997040.
