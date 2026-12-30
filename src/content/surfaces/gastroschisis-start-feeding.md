---
title: "Starting enteral feeds after simple gastroschisis repair"
license: cc-by-4.0
diagram:
  summary: "Use clinical tolerance to guide feeding after repair of simple gastroschisis. The evidence for exact timing is weak."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Gastroschisis"}]
  specialties: ["Neonatology", "Surgery"]
  systems: ["Digestive system"]
  stages: ["Treatment"]
  patients: ["Newborns"]
  boxes:
    n0: ["ernica-gastroschisis-2024/gastroschisis-start-feeding-1"]
    n1: ["ernica-gastroschisis-2024/gastroschisis-start-feeding-2"]
    n2: ["ernica-gastroschisis-2024/gastroschisis-start-feeding-3"]
    n3: ["ernica-gastroschisis-2024/gastroschisis-start-feeding-4"]
    n4: ["ernica-gastroschisis-2024/gastroschisis-start-feeding-5"]
    n5: ["ernica-gastroschisis-2024/gastroschisis-start-feeding-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Starting enteral feeds after simple gastroschisis repair" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Newborn with simple<br/>gastroschisis after surgery.<br/>Aim to start enteral feeding<br/>within 14 days of life as<br/>tolerated"]
    n1{"Significant bilious vomiting?"}
    n2["Defer starting feeds and seek<br/>surgical reassessment"]
    n3{"Only small gastric aspirates<br/>and clinically ready to feed?"}
    n4["Consider a trial of feeds with<br/>monitoring for intolerance"]
    n5["Reassess clinical readiness<br/>with the neonatal and surgical<br/>team"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
```

Independent adaptation of selected text from [Burgos et al. (2024)](https://doi.org/10.1186/s13023-024-03062-8) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Decisions are condensed and reworded for this diagram.
