---
title: "First urodynamic assessment in open spina bifida"
license: cc-by-4.0
diagram:
  summary: "Assess infant bladder function after spinal shock resolves and plan reassessment."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Spina bifida"}]
  specialties: ["Urology", "Paediatrics"]
  systems: ["Urinary system", "Nervous system"]
  stages: ["Diagnosis", "Follow-up"]
  patients: ["Infants"]
  boxes:
    n0: ["spinal-dysraphism-europe-2026/spina-bifida-bladder-assessment-1"]
    n1: ["spinal-dysraphism-europe-2026/spina-bifida-bladder-assessment-2"]
    n2: ["spinal-dysraphism-europe-2026/spina-bifida-bladder-assessment-3"]
    n3: ["spinal-dysraphism-europe-2026/spina-bifida-bladder-assessment-4"]
    n4: ["spinal-dysraphism-europe-2026/spina-bifida-bladder-assessment-5"]
    n5: ["spinal-dysraphism-europe-2026/spina-bifida-bladder-assessment-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "First urodynamic assessment in open spina bifida" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Infant with open spina bifida.<br/>Plan the first study after<br/>spinal shock resolves,<br/>typically at two to three<br/>months"]
    n1["Use multichannel measurement of<br/>bladder and abdominal pressures<br/>to calculate detrusor pressure.<br/>Prefer video assessment where<br/>available"]
    n2{"Does the infant void during the<br/>study?"}
    n3["Consider adding a pressure-flow<br/>study"]
    n4["Document filling pressures and<br/>any leakage using paediatric<br/>continence standards"]
    n5["Repeat urodynamics annually or<br/>as clinically indicated"]
    n0 --> n1
    n1 --> n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
    n3 --> n4
    n4 --> n5
```

Independent adaptation of selected text from [Radmayr et al. (2026)](https://doi.org/10.1016/j.euros.2026.04.002) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Decisions are condensed and reworded for this diagram.
