---
title: "Progressing physical activity during obesity care"
license: cc-by-4.0
diagram:
  summary: "Adapt aerobic activity and strength work to present capacity, including people who already reach 300 moderate minutes weekly."
  topic: Metabolism and weight
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Obesity" }]
  specialties: [General practice, Sports medicine]
  systems: [Whole body]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [ar-adult-obesity-2023/baseline]
    beginner: [ar-adult-obesity-2023/baseline]
    target: [ar-adult-obesity-2023/r11]
    active: [ar-adult-obesity-2023/baseline, ar-adult-obesity-2023/r11, ar-adult-obesity-2023/r13]
    strength: [ar-adult-obesity-2023/r12]
    progress: [ar-adult-obesity-2023/r13]
    more: [ar-adult-obesity-2023/r13]
    sit: [ar-adult-obesity-2023/r14]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Progressing physical activity during obesity care" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Assess current activity,<br/>health and preferences"] --> active{"Current weekly activity?"}
  active -->|just starting| beginner["Begin with low-impact movement<br/>Increase gradually"]
  beginner --> target["Work towards 150–300 moderate<br/>or 75–150 vigorous minutes weekly<br/>or an equivalent mix"]
  active -->|building activity| target
  active -->|300 moderate minutes or equivalent| progress["Review capacity for further activity"]
  progress -->|suitable| more["Consider more time,<br/>frequency or intensity"]
  target --> strength["Consider adding strength work<br/>at least twice a week"]
  more --> strength
  start --> sit["Replace sedentary time with<br/>movement of any intensity"]
```

Point at a box to see its supporting recommendation.

These are Argentina’s activity options within comprehensive obesity care. Agree on achievable changes with the patient after assessing health risks.
