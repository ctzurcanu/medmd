---
title: 'Sore mouth during cancer treatment'
license: cc-by-4.0
diagram:
  summary: 'Prevent it from the first day.'
  topic: Cancer
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Stomatitis' }]
  specialties: [Oncology, Dentistry]
  systems: [Digestive system]
  stages: [Prevention, Treatment]
  patients: [Adults]
  boxes:
    start: [cn-om-2025/care]
    den: [cn-om-2025/care]
    what: none
    rad: [cn-om-2025/benz, cn-om-2025/laser, cn-om-2025/care]
    chem: [cn-om-2025/cryo, cn-om-2025/benz]
    look: [cn-om-2025/grade, cn-om-2025/care]
    eat: none
    mild: [cn-om-2025/steroid, cn-om-2025/care]
    hosp: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Sore mouth during cancer treatment' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Radiation of head and neck,<br/>or strong chemotherapy"] --> den["Dentist first;<br/>soft brush, no alcohol"]
  den --> what{"Which<br/>treatment?"}
  what -->|radiation| rad["Benzydamine rinse,<br/>laser light"]
  what -->|chemotherapy| chem["Ice in the mouth<br/>during the infusion"]
  rad --> look["Look into the<br/>mouth every day"]
  chem --> look
  look --> eat{"Can still eat<br/>and drink?"}
  eat -->|yes| mild["Rinses, numbing gel,<br/>pain relief, soft food"]
  eat -->|no| hosp["Strong pain relief, fluids or tube;<br/>look for thrush, herpes, fever"]
```

Point at a box to see the recommendation behind it.

The dentist, food, pain and tube boxes are general knowledge.
