---
title: 'Fournier gangrene'
license: cc-by-4.0
diagram:
  summary: 'Antibiotics and surgery without delay.'
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Fournier gangrene' }]
  specialties: [Surgery, Urology, Emergency medicine]
  systems: [Skin, Reproductive system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [wses-anorectal-2021/f1]
    st: [wses-anorectal-2021/f3]
    ct: [wses-anorectal-2021/f3, wses-anorectal-2021/f2]
    op: [wses-anorectal-2021/f2, wses-anorectal-2021/f4]
    again: [wses-anorectal-2021/f4]
    more: [wses-anorectal-2021/f4]
    heal: [wses-anorectal-2021/f4]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Fournier gangrene' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: hip, label: Hip bone, latin: 'os coxae', select: ['TA98BODY:A02.5.01.001'], view: front }
links:
  - { from: 'box:start', to: hip, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Suspected Fournier gangrene:<br/>antibiotics now"] --> st{"Stable?"}
  st -->|yes| ct["CT may help, but must<br/>not delay surgery"]
  st -->|no| op["Remove all dead tissue<br/>as soon as possible;<br/>take samples"]
  ct --> op
  op --> again{"Dead tissue<br/>left?"}
  again -->|yes| more["Operate again"]
  more --> again
  again -->|no| heal["Narrow antibiotics by culture;<br/>plan reconstruction"]
```

Point at a box to see the recommendation behind it.

A life-threatening infection of the skin and tissue around the genitals and anus.
