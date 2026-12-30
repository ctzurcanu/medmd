---
title: "Reassessing pulmonary arterial hypertension on treatment"
license: cc-by-nc-sa-4.0
diagram:
  summary: "Switch from the initial three risk levels to four at follow-up and plan functional assessment."
  topic: Heart and circulation
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Pulmonary arterial hypertension"}]
  specialties: ["Cardiology", "Pulmonology"]
  systems: ["Cardiovascular system", "Respiratory system"]
  stages: ["Follow-up"]
  patients: ["Adults"]
  boxes:
    n0: ["ietsi-5304/pulmonary-arterial-risk-review-1"]
    n1: ["ietsi-5304/pulmonary-arterial-risk-review-2"]
    n2: ["ietsi-5304/pulmonary-arterial-risk-review-3"]
    n3: ["ietsi-5304/pulmonary-arterial-risk-review-4"]
    n4: ["ietsi-5304/pulmonary-arterial-risk-review-5"]
    n5: ["ietsi-5304/pulmonary-arterial-risk-review-6"]
    n6: ["ietsi-5304/pulmonary-arterial-risk-review-7"]
    n7: ["ietsi-5304/pulmonary-arterial-risk-review-8"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Reassessing pulmonary arterial hypertension on treatment" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["At diagnosis combine clinical<br/>findings, functional class,<br/>walking distance, natriuretic<br/>peptides and available cardiac<br/>data"]
    n1["Assign low, intermediate or<br/>high baseline risk and<br/>institute specialist treatment"]
    n2["Review every 3 to 6 months<br/>according to clinical risk"]
    n3["Assess right heart function on<br/>echocardiography, tricuspid<br/>regurgitation and pericardial<br/>effusion"]
    n4{"Is a six-minute walk<br/>appropriate at this visit?"}
    n5["Include walk distance in the<br/>review"]
    n6["Schedule functional testing to<br/>achieve at least three<br/>assessments per year where<br/>feasible"]
    n7["Reclassify risk as low,<br/>intermediate-low,<br/>intermediate-high or high and<br/>review treatment response"]
    n0 --> n1
    n1 --> n2
    n2 --> n3
    n3 --> n4
    n4 -->|"Yes"| n5
    n4 -->|"No"| n6
    n5 --> n7
    n6 --> n7
```

Adapted from [EsSalud, IETSI, Peru (2024)](https://repositorio.essalud.gob.pe/handle/20.500.12959/5304) under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). MedMD selected, translated and redrew these decisions. This draft reflects the cited Peruvian edition.
