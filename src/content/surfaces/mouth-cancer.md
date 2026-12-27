---
title: 'Cancer of the lip and mouth'
license: nci-text
diagram:
  summary: 'A sore that does not heal.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Mouth cancer' }]
  specialties: [Oncology, Otorhinolaryngology, Dentistry]
  systems: [Digestive system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [nci-lip-mouth/a]
    heal: [nci-lip-mouth/a]
    fine: none
    bio: [nci-lip-mouth/a]
    st: [nci-lip-mouth/b, nci-lip-mouth/c]
    early: [nci-lip-mouth/b]
    late: [nci-lip-mouth/c]
    met: [nci-lip-mouth/d]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Cancer of the lip and mouth' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Sore, white or red patch<br/>or lump in the mouth"] --> heal{"Healed within<br/>3 weeks?"}
  heal -->|yes| fine["No more<br/>needed"]
  heal -->|no| bio["Biopsy and check<br/>of the neck"]
  bio --> st{"Stage?"}
  st -->|I or II| early["Surgery or radiation,<br/>or both"]
  st -->|III or IV| late["Surgery with radiation;<br/>neck nodes for some"]
  st -->|spread or returned| met["Nivolumab or pembrolizumab,<br/>radiation, surgery"]
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient. The three weeks and stopping tobacco and alcohol are general knowledge.
