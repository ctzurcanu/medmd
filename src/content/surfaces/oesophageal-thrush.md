---
title: 'Thrush of the gullet'
license: za-ndoh
diagram:
  summary: 'Fluconazole, and what to do when it comes back.'
  topic: Digestive system
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Oesophageal candidiasis' }]
  specialties: [Infectious diseases, Gastroenterology]
  systems: [Digestive system, Immune system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [za-hiv/o1]
    sw: [za-hiv/o1]
    po: [za-hiv/o1]
    iv: [za-hiv/o1]
    rel: [za-hiv/o1]
    four: [za-hiv/o1]
    ok: [za-hiv/o1]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Thrush of the gullet' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: gullet, label: Gullet, latin: 'oesophagus', select: ['ZA:Oesophagus'] }
links:
  - { from: 'box:start', to: gullet, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Pain on swallowing<br/>with thrush"] --> sw{"Can swallow?"}
  sw -->|yes| po["Fluconazole tablets,<br/>14 days"]
  sw -->|no| iv["Fluconazole<br/>by vein"]
  iv --> po
  po --> rel{"Comes back?"}
  rel -->|yes| four["4 weeks of<br/>fluconazole"]
  rel -->|no| ok["No preventive<br/>antifungal"]
```

Point at a box to see the recommendation behind it.

It is a sign of a weak immune system: test for HIV when the status is not known (general knowledge).
