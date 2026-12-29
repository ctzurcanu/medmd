---
title: 'Weight gain: medicines and other causes'
license: us-public-domain
diagram:
  summary: 'Before talking of food, look at the pill box.'
  topic: Metabolism and weight
  anamnesis: Medicines and allergies
  status: draft
  drafted: 2026-12-29
  conditions: [{ name: 'Weight gain' }, { name: 'Obesity' }]
  specialties: [General practice, Endocrinology]
  systems: [Endocrine system, Whole body]
  stages: [Diagnosis]
  patients: [Adults]
  boxes:
    mind: [va-obesity-2025/drugs]
    horm: [va-obesity-2025/drugs]
    sugar: [va-obesity-2025/drugs]
    ill: [va-obesity-2025/cond]
    life: [va-obesity-2025/cond]
    size: [va-obesity-2025/bmi]
    start: none
    new_: none
    swap: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Weight gain: medicines and other causes' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Ask permission to talk about weight.<br/>Since when, how fast?"] --> new_{"Medicine started<br/>before it?"}
  new_ -->|"for mood or mind"| mind["Mirtazapine, tricyclic, some SSRI,<br/>most antipsychotics"]
  new_ -->|"hormone, steroid, heart"| horm["Cortisone, progestogen only,<br/>some beta-blockers"]
  new_ -->|"for diabetes"| sugar["Insulin, sulfonylurea,<br/>glitazone"]
  new_ -->|none| ill
  mind --> swap["Do not stop alone; ask about<br/>another medicine"]
  horm --> swap
  sugar --> swap
  swap --> ill["Low thyroid, menopause, snoring,<br/>old head injury?"]
  ill --> life["Low mood, eating binges, or too little<br/>money for good food?"]
  life --> size["Weigh, measure, waist"]
  click ill "/diagrams/snoring-sleepy-history"
  click life "/diagrams/depression-adults-screening"
```

Point at a box to see the recommendation behind it.

Asking permission, not stopping alone and asking about binges in these words are general knowledge.
