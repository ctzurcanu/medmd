---
title: 'Pus in the liver'
license: za-ndoh
diagram:
  summary: 'Bacteria or amoebae: draining or not.'
  topic: Digestive system
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Liver abscess' }]
  specialties: [Gastroenterology, Infectious diseases, Surgery]
  systems: [Digestive system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [za-gut/a2, za-gut/a4]
    ser: [za-gut/a2, za-gut/a4]
    dr: [za-gut/a1]
    ab: [za-gut/a1]
    met: [za-gut/a2]
    big: [za-gut/a3]
    asp: [za-gut/a3]
    fin: [za-gut/a2]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Pus in the liver' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: liver, label: Liver, latin: 'hepar', select: ['ZA:Liver'], view: front }
links:
  - { from: 'box:start', to: liver, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Fever and an abscess<br/>in the liver"] --> ser{"Amoeba blood<br/>test?"}
  ser -->|negative| dr["Drain through a<br/>tube"]
  dr --> ab["Antibiotic until drained<br/>and CRP normal"]
  ser -->|positive| met["Metronidazole<br/>10 days"]
  met --> big{"Over 10 cm, left lobe<br/>or near the surface?"}
  big -->|yes| asp["Drain with<br/>a needle"]
  big -->|no| fin["No draining<br/>needed"]
```

Point at a box to see the recommendation behind it.

In doubt, a sample is taken under ultrasound. The abscess disappears slowly on ultrasound, so that is no measure of success.
