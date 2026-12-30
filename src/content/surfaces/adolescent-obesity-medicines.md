---
title: "Medicines for adolescent obesity"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "When complications and response to supervised care warrant specialist assessment for medication."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Adolescent obesity" }]
  specialties: ["Paediatrics", "Endocrinology", "Nutrition"]
  systems: ["Endocrine system"]
  stages: ["Treatment"]
  patients: ["Adolescents"]
  boxes:
    patient: [who-obesity-adolescents-2026/medicine-criteria]
    complications: [who-obesity-adolescents-2026/medicine-criteria]
    trial: [who-obesity-adolescents-2026/lifestyle-trial]
    effect: [who-obesity-adolescents-2026/lifestyle-trial]
    continueCare: [who-obesity-adolescents-2026/lifestyle-trial]
    refer: [who-obesity-adolescents-2026/medicine-review]
    decide: [who-obesity-adolescents-2026/medicine-review, who-obesity-adolescents-2026/medicine-follow]
    review: [who-obesity-adolescents-2026/medicine-follow]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Medicines for adolescent obesity" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  patient["Adolescent aged 10–19 with obesity"]
  complications{"Related complications?"}
  trial{"At least six months of supervised combined care?"}
  effect{"Improved weight trajectory or complications?"}
  continueCare["Continue combined care and monitoring"]
  refer["Specialist team reviews development, mental health and habits"]
  decide["Discuss benefits and harms and decide together"]
  review["Monitor side effects and review long term"]
  patient --> complications
  complications -->|No| continueCare
  complications -->|Yes| trial
  trial -->|No| continueCare
  trial -->|Yes| effect
  effect -->|Yes| continueCare
  effect -->|No| refer
  refer --> decide
  decide -->|Medicine chosen| review
```

This conditional WHO recommendation concerns ages 10–19 with obesity and associated complications. Examples include type 2 diabetes and uncontrolled hypertension. Medication choice depends on the individual indication and coexisting conditions. Long-term evidence remains limited.
