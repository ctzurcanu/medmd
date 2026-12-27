---
title: 'Atrial fibrillation: preventing stroke'
license: cc-by-nc-4.0
diagram:
  summary: 'Who needs an anticoagulant, and which one.'
  topic: Heart and circulation
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Atrial fibrillation' }]
  specialties: [Cardiology, General practice]
  systems: [Cardiovascular system]
  stages: [Prevention, Treatment]
  patients: [Adults]
  boxes:
    start: none
    valve: [aphrs-af-stroke-2021/valve]
    war: [aphrs-af-stroke-2021/valve]
    score: [aphrs-af-stroke-2021/score, aphrs-af-stroke-2021/low]
    none: [aphrs-af-stroke-2021/low, aphrs-af-stroke-2021/asp]
    one: [aphrs-af-stroke-2021/score]
    bleed: [aphrs-af-stroke-2021/bleed]
    noac: [aphrs-af-stroke-2021/noac]
    re: [aphrs-af-stroke-2021/score, aphrs-af-stroke-2021/bleed]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Atrial fibrillation: preventing stroke' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: heart, label: Heart, latin: 'cor', select: ['TA98HEART:male:whole'] }
      - { id: brain, label: Brain, latin: 'encephalon', select: ['ZA:collection:Brain'], view: side }
links:
  - { from: 'box:start', to: heart, type: shown-on-body }
  - { from: 'box:noac', to: brain, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Atrial fibrillation"] --> valve{"Mechanical valve or moderate to<br/>severe mitral stenosis?"}
  valve -->|yes| war["Warfarin"]
  valve -->|no| score{"CHA2DS2-VASc,<br/>not counting sex?"}
  score -->|0| none["No antithrombotic;<br/>no aspirin"]
  score -->|1| one["Consider an anticoagulant,<br/>weighing age and<br/>each risk"]
  score -->|2 or more| bleed["Correct bleeding risks<br/>(HAS-BLED)"]
  one --> bleed
  bleed --> noac["NOAC at the<br/>labelled dose"]
  noac --> re["Review stroke and bleeding<br/>risk regularly"]
  none --> re
```

Point at a box to see the recommendation behind it.

The source counts the score with sex (0 in men and 1 in women is low risk). A high bleeding score alone is not a reason to withhold treatment. See also [rate and rhythm](../atrial-fibrillation-rate-rhythm/).
