---
title: "Tacrolimus after transplantation"
license: cc0-1.0
diagram:
  summary: "Use CYP3A5 to guide the initial dose and monitor drug levels to guide subsequent changes."
  topic: Pharmacogenetics
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Transplantation"}, {"name": "CYP3A5"}, {"name": "Tacrolimus"}]
  specialties: ["Transplant medicine", "Clinical pharmacology"]
  systems: ["Immune system"]
  stages: ["Treatment"]
  patients: ["People with pharmacogenetic results"]
  boxes:
    result: ["cpic-100418/r8739282", "cpic-100418/r8739283", "cpic-100418/r8739285", "cpic-100418/r8739286"]
    action0x0: ["cpic-100418/r8739282", "cpic-100418/r8739283"]
    action0x1: ["cpic-100418/r8739285"]
    action0x2: ["cpic-100418/r8739286"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Tacrolimus after transplantation" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    result{"Tacrolimus after<br/>transplantation • CYP3A5<br/>result?"}
    action0x0["Start at 1.5–2 times usual, at<br/>most 0.3 mg/kg/day. Monitor<br/>levels"]
    result -->|"Normal or Intermediate or<br/>possible intermediate"| action0x0
    action0x1["Use the usual start and monitor<br/>levels"]
    result -->|"Poor"| action0x1
    action0x2["No genotype-based<br/>recommendation"]
    result -->|"Indeterminate"| action0x2
```

Applies to kidney, heart, lung and hematopoietic stem cell transplantation. For liver transplantation this pathway assumes identical donor and recipient genotypes.

Confirm eligibility for the specific medicine, age and indication. Review the full prescribing information, other medicines and organ function before applying any dose recommendation.

[ClinPGx data, version 73](https://www.clinpgx.org/guideline/PA166251451), accessed 30 December 2026. Related PubMed record 25801146.
