---
title: 'Children harmed by alcohol before birth'
license: cc-by-4.0
diagram:
  summary: 'Fetal alcohol spectrum disorders: help that works.'
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Fetal alcohol spectrum disorders' }]
  specialties: [Paediatrics, Psychiatry]
  systems: [Nervous system]
  stages: [Treatment]
  patients: [Children, Adolescents]
  boxes:
    start: none
    dx: none
    par: [de-fasd-2024/par]
    home: none
    train: [de-fasd-2024/neuro, de-fasd-2024/soc, de-fasd-2024/sch]
    adhd: [de-fasd-2024/mph]
    mph: [de-fasd-2024/mph]
    on: none
    adult: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Children harmed by alcohol before birth' }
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
  start["Alcohol in pregnancy, trouble with<br/>attention, learning, behaviour"] --> dx["Assessment by a team: growth,<br/>face, brain, alcohol before birth"]
  dx --> par["Explain to parents, carers and<br/>teachers: a brain that works differently"]
  par --> home["Quiet routine, short<br/>clear instructions"]
  par --> train["Training of attention, self-control<br/>and social skills; help at school"]
  home --> adhd{"ADHD too, and<br/>6 years or older?"}
  train --> adhd
  adhd -->|yes| mph["Methylphenidate"]
  adhd -->|no| on["Go on; look again<br/>every year"]
  mph --> adult["Plan early for help<br/>as an adult"]
  on --> adult
```

Point at a box to see the recommendation behind it.

No blame: it helps nobody. The team, routine and planning boxes are general knowledge. See [alcohol limits](../alcohol-limits/) for prevention.
