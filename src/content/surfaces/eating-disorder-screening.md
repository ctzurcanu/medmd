---
title: 'Eating disorder screening from age ten'
license: uspstf
diagram:
  summary: 'Recognise when a change in growth, weight, pulse or puberty calls for assessment regardless of a screening score.'
  topic: 'Mental health and substance use'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Eating disorders' }]
  specialties: [General practice, Psychiatry, Paediatrics]
  systems: [Mental health]
  stages: [Screening]
  patients: [Adolescents, Adults, Children]
  boxes:
    start: [uspstf-eating-disorders-2022/scope]
    concern: [uspstf-eating-disorders-2022/risk]
    assess: [uspstf-eating-disorders-2022/risk]
    signs: [uspstf-eating-disorders-2022/scope]
    unsure: [uspstf-eating-disorders-2022/uncertain]
    decide: [uspstf-eating-disorders-2022/risk, uspstf-eating-disorders-2022/harm]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Eating disorder screening from age ten' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Age ten or older"] --> concern{"Concern about eating<br/>or body image?"}
  concern -->|Yes| assess(["Assess the concern and<br/>arrange help as needed"])
  concern -->|No| signs{"Rapid weight change, altered growth,<br/>slow pulse, pubertal delay<br/>or menstrual change?"}
  signs -->|Yes| assess
  signs -->|No| unsure["Benefit versus harm of<br/>routine screening is unclear"]
  unsure --> decide(["Consider personal risk and possible<br/>harm from a false positive"])
```

Consider change over time at any body size. See [eating disorders in people at a higher weight](../eating-disorder-higher-weight/).
