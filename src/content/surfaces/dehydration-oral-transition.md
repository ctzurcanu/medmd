---
title: "Returning to oral fluids after paediatric shock"
license: cc-by-nc-sa-4.0
diagram:
  summary: "Recheck perfusion and swallowing before reducing intravenous support."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Dehydration"}]
  specialties: ["Paediatrics", "Emergency medicine"]
  systems: ["Whole body"]
  stages: ["Treatment"]
  patients: ["Children", "Adolescents"]
  boxes:
    n0: ["ietsi-6102/dehydration-oral-transition-1"]
    n1: ["ietsi-6102/dehydration-oral-transition-2"]
    n2: ["ietsi-6102/dehydration-oral-transition-3"]
    n3: ["ietsi-6102/dehydration-oral-transition-4"]
    n4: ["ietsi-6102/dehydration-oral-transition-5"]
    n5: ["ietsi-6102/dehydration-oral-transition-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Returning to oral fluids after paediatric shock" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Following urgent resuscitation<br/>for dehydration, reassess heart<br/>rate, pressure, pulses,<br/>capillary refill, consciousness<br/>and urine output"]
    n1{"Has shock resolved?"}
    n2{"Alert enough to drink safely<br/>without difficulty or<br/>persistent vomiting?"}
    n3["Start oral rehydration early,<br/>even while maintenance IV<br/>fluids continue, and review<br/>ongoing losses"]
    n4["Maintain appropriate IV support<br/>and reassess oral readiness and<br/>fluid requirements frequently"]
    n5["Continue emergency shock<br/>management with reassessment<br/>after each intervention"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n5
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
```

Adapted from [EsSalud, IETSI, Peru (2026)](https://repositorio.essalud.gob.pe/handle/20.500.12959/6102) under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). MedMD selected, translated and redrew these decisions. This draft reflects the cited Peruvian edition.
