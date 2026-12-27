---
title: 'Cancer of the pancreas'
license: nci-text
diagram:
  summary: 'Can it be removed?'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Pancreatic cancer' }]
  specialties: [Oncology, Gastroenterology]
  systems: [Digestive system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: none
    cut: [nci-pancreas/a]
    neo: [nci-pancreas/a]
    op: [nci-pancreas/a]
    after: [nci-pancreas/a]
    loc: [nci-pancreas/b]
    resp: [nci-pancreas/b]
    far: [nci-pancreas/c]
    care: [nci-pancreas/d]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Cancer of the pancreas' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: pancreas, label: Pancreas, latin: 'pancreas', select: ['ZA:Pancreas'], view: front }
links:
  - { from: 'box:start', to: pancreas, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Jaundice, weight loss,<br/>belly or back pain: CT"] --> cut{"Can it be<br/>removed?"}
  cut -->|yes or borderline| neo["Chemotherapy first,<br/>for some"]
  neo --> op["Surgery"]
  op --> after["Chemotherapy<br/>afterwards"]
  cut -->|grown into vessels| loc["Chemotherapy, perhaps<br/>with radiation"]
  loc --> resp{"Shrunk<br/>enough?"}
  resp -->|yes| op
  cut -->|spread| far["Chemotherapy, with or without<br/>targeted treatment"]
  resp -->|no| care["Relief of pain, jaundice and<br/>weight loss, at every stage"]
  far --> care
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient. Genetic counselling is worth asking about; that and the first signs are general knowledge.
