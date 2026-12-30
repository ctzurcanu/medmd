---
title: 'Adding vitamins A and D to edible oils and fats'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: 'When oil fortification can reach a population at risk and how vitamin A and D recommendations differ.'
  topic: 'Metabolism and weight'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Vitamin A deficiency' }, { name: 'Vitamin D deficiency' }]
  specialties: [Nutrition, Public health]
  systems: [Whole body]
  stages: [Prevention]
  patients: [Children, Adults]
  boxes:
    start: [who-fats-2025/scope]
    gap: [who-fats-2025/scope]
    review: [who-fats-2025/scope]
    use: [who-fats-2025/scope]
    check: [who-fats-2025/scope]
    need: [who-fats-2025/A, who-fats-2025/D]
    a: [who-fats-2025/A]
    d: [who-fats-2025/D]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Adding vitamins A and D to edible oils and fats' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Assess vitamin A and D status"] --> gap{"Deficiency concerns<br/>across age groups?"}
  gap -->|no| review(["Review the public health case<br/>before proceeding"])
  gap -->|yes| use{"Regular consumption<br/>and broad reach through<br/>producers?"}
  use -->|no| review
  use -->|yes| check["Check fat quality, cooking losses,<br/>costs and overlapping interventions"]
  check --> need{"Which risk applies?"}
  need -->|vitamin A| a(["Fortify to prevent subclinical<br/>vitamin A deficiency"])
  need -->|vitamin D| d(["Consider fortification to<br/>prevent vitamin D deficiency"])
```

Assess each nutrient independently if both deficiencies occur. The programme should use existing consumption patterns and should not encourage people to consume more fat.
