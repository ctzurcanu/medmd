---
title: 'Stiff muscles after a stroke'
license: cc-by-nc-4.0
diagram:
  summary: 'A traffic light for follow-up.'
  topic: Brain and nerves
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Spasticity' }, { name: 'Stroke' }]
  specialties: [Rehabilitation, Neurology]
  systems: [Nervous system, Musculoskeletal system]
  stages: [Follow-up]
  patients: [Adults]
  boxes:
    start: [spast-2021/pred]
    col: [spast-2021/light]
    red: [spast-2021/light, spast-2021/pt]
    amb: [spast-2021/six]
    grn: [spast-2021/six]
    treat: none
    again: [spast-2021/six]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Stiff muscles after a stroke' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: brain, label: Brain, latin: 'encephalon', select: ['ZA:collection:Brain'], view: side }
links:
  - { from: 'box:start', to: brain, type: shown-on-body }
---

```mermaid
flowchart TD
  start["From 10 days after a stroke:<br/>weakness, stiffness, pain?"] --> col{"Which<br/>light?"}
  col -->|"red: stiffness troubles now"| red["Specialist<br/>soon"]
  col -->|"amber: at risk"| amb["Physiotherapy; look<br/>again at 6 weeks"]
  col -->|green| grn["Teach the signs; ask<br/>within 6 months"]
  red --> treat["Stretch, splint, botulinum toxin<br/>with exercise"]
  amb --> again["Look again<br/>within 6 months"]
  grn --> again
  treat --> again
```

Point at a box to see the recommendation behind it.

The treatment box is general knowledge.
