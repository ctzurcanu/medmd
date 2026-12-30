---
title: 'Food insecurity in primary care'
license: uspstf
diagram:
  summary: 'How a concern about access to food changes the visit, even though the health effects of routine screening remain uncertain.'
  topic: 'Metabolism and weight'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Food insecurity' }]
  specialties: [General practice, Nutrition]
  systems: [Whole body]
  stages: [Screening]
  patients: [Children, Adolescents, Adults]
  boxes:
    start: [uspstf-food-insecurity-2025/scope]
    concern: [uspstf-food-insecurity-2025/scope]
    needs: [uspstf-food-insecurity-2025/scope]
    evidence: [uspstf-food-insecurity-2025/uncertain]
    ask: [uspstf-food-insecurity-2025/history]
    support: [uspstf-food-insecurity-2025/support]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Food insecurity in primary care' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Primary care visit at any age"] --> concern{"Patient or family already<br/>concerned about access to food?"}
  concern -->|Yes| needs["Hear the concern and clarify<br/>the household's needs"]
  concern -->|No| evidence["Health benefit of routine<br/>screening is uncertain"]
  evidence -->|If screening| ask["Ask about worry or food shortages<br/>due to lack of money in the past year"]
  ask -->|Concern identified| needs
  needs --> support(["Discuss local food programmes,<br/>pantries or meal services"])
```

The evidence review concerned US health care settings. Its findings do not determine whether a community food assistance programme works. Ask about access barriers such as limited transport or nearby shops.
