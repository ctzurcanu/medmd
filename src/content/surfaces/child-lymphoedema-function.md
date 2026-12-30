---
title: "Functional follow-up for children with lymphoedema"
license: cc-by-nc-4.0
diagram:
  summary: "Combine functional change, skin review and the family’s experience with clinical measurements."
  topic: Heart and circulation
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Primary lymphoedema"}]
  specialties: ["Paediatrics", "Rehabilitation", "Vascular surgery"]
  systems: ["Lymphatic system"]
  stages: ["Follow-up"]
  patients: ["Children", "Adults"]
  boxes:
    n0: ["vascern-oedema/child-lymphoedema-function-1"]
    n1: ["vascern-oedema/child-lymphoedema-function-2"]
    n2: ["vascern-oedema/child-lymphoedema-function-3"]
    n3: ["vascern-oedema/child-lymphoedema-function-4"]
    n4: ["vascern-oedema/child-lymphoedema-function-5"]
    n5: ["vascern-oedema/child-lymphoedema-function-6"]
    n6: ["vascern-oedema/child-lymphoedema-function-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Functional follow-up for children with lymphoedema" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Review skin, swelling, pitting<br/>and the frequency of cellulitis"]
    n1["Use an appropriate<br/>quality-of-life questionnaire<br/>where available"]
    n2{"Is the child younger than 6<br/>years?"}
    n3["Ask the parent to report<br/>changes in daily function"]
    n4["Include the child’s own report<br/>of limitations"]
    n5["Review pain, activity, joint<br/>movement and gait as indicated<br/>with paediatric physiotherapy"]
    n6["Check garment fit, family<br/>support, practical aids and<br/>emotional wellbeing"]
    n0 --> n1
    n1 --> n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
    n3 --> n5
    n4 --> n5
    n5 --> n6
```

Independent English flowchart adapted from the [working group article by Devoogdt et al.](https://doi.org/10.1016/j.ejmg.2023.104905) under [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). Decisions are selected and reworded from the text. Consult a specialist centre for individual care.
