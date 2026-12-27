---
title: 'Shock in children'
license: za-ndoh
diagram:
  summary: 'Four causes, four ways to treat.'
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Shock' }]
  specialties: [Paediatrics, Emergency medicine]
  systems: [Cardiovascular system]
  stages: [Treatment]
  patients: [Children]
  boxes:
    start: [za-kid-em/s5, za-kid-em/t1]
    why: [za-kid-em/s1, za-kid-em/s2, za-kid-em/s3, za-kid-em/s4]
    fl: [za-kid-em/s1]
    bl: [za-kid-em/s2]
    he: [za-kid-em/s3]
    se: [za-kid-em/s4]
    re: [za-kid-em/s1, za-kid-em/s5]
    ino: [za-kid-em/s1, za-kid-em/s4]
    go: [za-kid-em/s5]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Shock in children' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: heart, label: Heart, latin: 'cor', select: ['TA98HEART:male:whole'] }
links:
  - { from: 'box:he', to: heart, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Cold hands, slow refill, weak fast pulse:<br/>oxygen, vein or bone needle"] --> why{"Likely cause?"}
  why -->|fluid loss| fl["20 ml/kg fast; malnourished<br/>10 ml/kg over 20 minutes"]
  why -->|bleeding| bl["Blood 10–20 ml/kg"]
  why -->|weak heart| he["Dobutamine,<br/>little fluid"]
  why -->|infection| se["10 ml/kg steps, antibiotics<br/>early"]
  fl --> re{"Better after<br/>40 ml/kg?"}
  se --> re
  re -->|no| ino["Adrenaline infusion,<br/>intensive care"]
  re -->|yes| go["Check every<br/>15 minutes"]
```

Point at a box to see the recommendation behind it.

Check after every step, and stop fluid when breathing gets worse or the liver grows (general knowledge). "Little fluid" with a weak heart is general knowledge too.
