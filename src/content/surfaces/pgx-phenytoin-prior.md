---
title: "Phenytoin after prior tolerance"
license: cc0-1.0
diagram:
  summary: "Only after more than three months of continuous phenytoin without a skin reaction. Check HLA-B*15:02 and CYP2C9 before applying the dosing pathway."
  topic: Pharmacogenetics
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Epilepsy"}, {"name": "Severe cutaneous adverse reactions"}, {"name": "HLA-B"}, {"name": "CYP2C9"}, {"name": "Fosphenytoin"}, {"name": "Phenytoin"}]
  specialties: ["Neurology", "Clinical pharmacology"]
  systems: ["Nervous system", "Skin"]
  stages: ["Treatment"]
  patients: ["People with pharmacogenetic results"]
  boxes:
    result: ["cpic-100412/r8739109", "cpic-100412/r8739104", "cpic-100412/r8739105", "cpic-100412/r8739107", "cpic-100412/r8739106", "cpic-100412/r8739110", "cpic-100412/r8739121", "cpic-100412/r8739116", "cpic-100412/r8739117", "cpic-100412/r8739119", "cpic-100412/r8739118"]
    gene0: ["cpic-100412/r8739109", "cpic-100412/r8739104", "cpic-100412/r8739105", "cpic-100412/r8739107", "cpic-100412/r8739106"]
    action0x0: ["cpic-100412/r8739109", "cpic-100412/r8739121"]
    action0x1: ["cpic-100412/r8739104", "cpic-100412/r8739105", "cpic-100412/r8739116", "cpic-100412/r8739117"]
    action0x2: ["cpic-100412/r8739107", "cpic-100412/r8739119"]
    action0x3: ["cpic-100412/r8739106", "cpic-100412/r8739118"]
    action1x0: ["cpic-100412/r8739110"]
    gene2: ["cpic-100412/r8739121", "cpic-100412/r8739116", "cpic-100412/r8739117", "cpic-100412/r8739119", "cpic-100412/r8739118"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Phenytoin after prior tolerance" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    result{"Phenytoin after prior tolerance<br/>• HLA-B result?"}
    gene0{"CYP2C9 result?"}
    result -->|"*15:02 negative"| gene0
    action0x0["No genotype-based<br/>recommendation"]
    gene0 -->|"Indeterminate"| action0x0
    action0x1["Use usual dosing with drug<br/>level and clinical monitoring"]
    gene0 -->|"No result, Normal or Score 1.5"| action0x1
    action0x2["Usual first dose. Reduce<br/>subsequent doses by about 50%<br/>and monitor"]
    gene0 -->|"Poor"| action0x2
    action0x3["Usual first dose. Reduce<br/>subsequent doses by about 25%<br/>and monitor"]
    gene0 -->|"Score 1.0"| action0x3
    action1x0["Cautiously consider future use<br/>after confirmed tolerance"]
    result -->|"*15:02 positive"| action1x0
    gene2{"CYP2C9 result?"}
    result -->|"No result"| gene2
    gene2 -->|"Indeterminate"| action0x0
    gene2 -->|"Normal or Score 1.5"| action0x1
    gene2 -->|"Poor"| action0x2
    gene2 -->|"Score 1.0"| action0x3
```

A missing result leaves risk unresolved. A negative result does not rule out a severe skin reaction. The numeric values are CYP2C9 activity scores. Adjust maintenance doses using levels, response and adverse effects. At least one test result is required.

Confirm eligibility for the specific medicine, age and indication. Review the full prescribing information, other medicines and organ function before applying any dose recommendation.

[ClinPGx data, version 73](https://www.clinpgx.org/guideline/PA166251461), accessed 30 December 2026. Related PubMed records 25099164, 32779747.
