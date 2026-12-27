---
title: 'Anaemia with large red cells'
license: za-ndoh
diagram:
  summary: 'B12 and folate together until you know.'
  topic: Blood
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Vitamin B12 deficiency' }, { name: 'Folate deficiency' }, { name: 'Macrocytic anaemia' }]
  specialties: [Haematology, General practice]
  systems: [Blood, Nervous system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [za-blood/m1]
    both: [za-blood/m1]
    res: [za-blood/m2, za-blood/m3]
    b12: [za-blood/m2]
    fol: [za-blood/m3]
    oth: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Anaemia with large red cells' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: stomach, label: Stomach, latin: 'gaster', select: ['ZA:Stomach'] }
links:
  - { from: 'box:b12', to: stomach, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Anaemia, MCV above 100:<br/>B12 and folate levels"] --> both["Give both until<br/>the results"]
  both --> res{"Which is low?"}
  res -->|B12| b12["B12 injections; for life in<br/>pernicious anaemia"]
  res -->|folate| fol["Folic acid 5 mg a day;<br/>find the cause"]
  res -->|neither| oth["Alcohol, thyroid, medicines,<br/>bone marrow"]
```

Point at a box to see the recommendation behind it.

Numb feet or an unsteady walk point to B12.
