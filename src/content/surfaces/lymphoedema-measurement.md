---
title: "Measuring unilateral and bilateral lymphoedema"
license: cc-by-nc-4.0
diagram:
  summary: "Choose a useful comparison when one or both limbs are affected."
  topic: Heart and circulation
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Primary lymphoedema"}]
  specialties: ["Paediatrics", "Rehabilitation", "Vascular surgery"]
  systems: ["Lymphatic system"]
  stages: ["Follow-up"]
  patients: ["Children", "Adults"]
  boxes:
    n0: ["vascern-oedema/lymphoedema-measurement-1"]
    n1: ["vascern-oedema/lymphoedema-measurement-2"]
    n2: ["vascern-oedema/lymphoedema-measurement-3"]
    n3: ["vascern-oedema/lymphoedema-measurement-4"]
    n4: ["vascern-oedema/lymphoedema-measurement-5"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Measuring unilateral and bilateral lymphoedema" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Measure affected limbs and<br/>assess any foot or hand<br/>swelling separately"]
    n1{"Is only one side affected?"}
    n2["Track the excess volume<br/>compared with the unaffected<br/>limb and prior assessments"]
    n3["Use direct fluid assessment<br/>where available and follow limb<br/>volume alongside body weight<br/>over time"]
    n4["Account for normal limb growth<br/>when interpreting changes in<br/>children"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n2 --> n4
    n3 --> n4
```

Independent English flowchart adapted from the [working group article by Devoogdt et al.](https://doi.org/10.1016/j.ejmg.2023.104905) under [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). Decisions are selected and reworded from the text. Consult a specialist centre for individual care.
