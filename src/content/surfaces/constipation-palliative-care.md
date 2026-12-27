---
title: 'Constipation in palliative care'
license: za-ndoh
diagram:
  summary: 'A laxative with every opioid.'
  topic: Digestive system
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Constipation' }]
  specialties: [Palliative care, General practice]
  systems: [Digestive system]
  stages: [Prevention, Treatment]
  patients: [Adults]
  boxes:
    start: [za-pall/c1]
    obs: [za-pall/b1]
    surg: [za-pall/b1]
    sw: [za-pall/c1, za-pall/c2]
    lax: [za-pall/c1]
    sup: [za-pall/c2]
    bet: [za-pall/c1]
    go: [za-pall/c1]
    man: [za-pall/c2]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Constipation in palliative care' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: large-intestine, label: Large intestine, latin: 'intestinum crassum', select: ['HA:large-intestine'], view: front }
links:
  - { from: 'box:start', to: large-intestine, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Opioids, or no stool:<br/>privacy, fluids, movement"] --> obs{"Bowel obstruction<br/>possible?"}
  obs -->|yes| surg["Image and<br/>surgeon"]
  obs -->|no| sw{"Can swallow?"}
  sw -->|yes| lax["Sennosides and/or<br/>lactulose"]
  sw -->|no| sup["Suppository"]
  lax --> bet{"Stool?"}
  sup --> bet
  bet -->|yes| go["Go on every day"]
  bet -->|no| man["Empty by hand after<br/>good pain relief"]
```

Point at a box to see the recommendation behind it.

See also [chronic constipation](../chronic-constipation/).
