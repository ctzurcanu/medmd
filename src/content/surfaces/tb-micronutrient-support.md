---
title: 'Micronutrient supplements during TB care'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: 'How to distinguish a separate nutritional indication, household support and the research-only role of vitamin D for TB outcomes.'
  topic: 'Infections'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Tuberculosis' }, { name: 'Micronutrient deficiency' }]
  specialties: [Infectious diseases, Nutrition]
  systems: [Whole body]
  stages: [Treatment]
  patients: [Children, Adults]
  boxes:
    start: [who-tb-comorbidities-2025/N-23]
    need: [who-tb-comorbidities-2025/N-23]
    direct: [who-tb-comorbidities-2025/N-23]
    routine: [who-tb-comorbidities-2025/N-23]
    vitamin: [who-tb-comorbidities-2025/N7]
    household: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Micronutrient supplements during TB care' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Considering supplements<br/>for a person with TB"] --> need{"Separate clinical or<br/>nutritional indication?"}
  need -->|yes| direct["Follow the guidance for that need<br/>including pregnancy or postpartum care"]
  need -->|no| routine["Avoid stand-alone multiple<br/>micronutrients for TB outcomes"]
  routine --> vitamin["Vitamin D specifically for TB outcomes<br/>only in rigorous research"]
  vitamin --> household(["Check household food assistance"])
  direct --> household
  click household "/diagrams/tb-household-nutrition"
```

The 2025 guideline withdrew the older advice to give a daily multiple micronutrient supplement alone when nutritional food support was indicated. Continue to address documented deficiencies and other treatment-specific needs independently.
