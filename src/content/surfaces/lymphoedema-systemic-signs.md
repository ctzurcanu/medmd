---
title: "Looking beyond limb swelling in primary lymphoedema"
license: cc-by-nc-4.0
diagram:
  summary: "Recognise possible central involvement and select specialist investigations according to symptoms."
  topic: Heart and circulation
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Primary lymphoedema"}]
  specialties: ["Paediatrics", "Rehabilitation", "Vascular surgery"]
  systems: ["Lymphatic system"]
  stages: ["Diagnosis"]
  patients: ["Children", "Adults"]
  boxes:
    n0: ["vascern-oedema/lymphoedema-systemic-signs-1"]
    n1: ["vascern-oedema/lymphoedema-systemic-signs-2"]
    n2: ["vascern-oedema/lymphoedema-systemic-signs-3"]
    n3: ["vascern-oedema/lymphoedema-systemic-signs-4"]
    n4: ["vascern-oedema/lymphoedema-systemic-signs-5"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Looking beyond limb swelling in primary lymphoedema" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Assess distribution of swelling<br/>and any abdominal, cardiac or<br/>respiratory symptoms"]
    n1{"Possible effusion, ascites or<br/>other systemic lymphatic<br/>involvement?"}
    n2["Arrange appropriate assessment<br/>and targeted imaging such as<br/>chest imaging or<br/>echocardiography"]
    n3["In selected cases review blood<br/>cell counts, immunoglobulins<br/>and albumin with the specialist<br/>team"]
    n4["Assess for associated venous<br/>insufficiency, overgrowth and<br/>syndromic features"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n4
    n2 --> n3
```

Independent English flowchart adapted from the [working group article by Devoogdt et al.](https://doi.org/10.1016/j.ejmg.2023.104905) under [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). Decisions are selected and reworded from the text. Consult a specialist centre for individual care.
