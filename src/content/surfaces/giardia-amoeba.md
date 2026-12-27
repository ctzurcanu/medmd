---
title: 'Diarrhoea from giardia or amoebae'
license: za-ndoh
diagram:
  summary: 'Two parasites, one medicine, two doses.'
  topic: Digestive system
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Giardiasis' }, { name: 'Amoebiasis' }]
  specialties: [Infectious diseases, General practice]
  systems: [Digestive system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [za-gut/g2]
    which: [za-gut/g1, za-gut/g2]
    gi: [za-gut/g1]
    am: [za-gut/g2]
    perf: [za-gut/g2]
    surg: [za-gut/g2]
    ok: [za-gut/g2]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Diarrhoea from giardia or amoebae' }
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
  start["Parasites found<br/>in the stool"] --> which{"Which?"}
  which -->|giardia| gi["Metronidazole<br/>3 days"]
  which -->|amoebae, with blood| am["Metronidazole 10 days,<br/>no loperamide"]
  am --> perf{"Severe belly<br/>pain?"}
  perf -->|yes| surg["Surgeon: perforation<br/>possible"]
  perf -->|no| ok["Fluids and<br/>follow-up"]
```

Point at a box to see the recommendation behind it.

An amoebic infection can spread to the liver: see [pus in the liver](../liver-abscess/).
