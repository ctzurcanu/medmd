---
title: 'Lymphoma of the skin (mycosis fungoides)'
license: nci-text
diagram:
  summary: 'A rash that never leaves.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Mycosis fungoides' }, { name: 'Sézary syndrome' }]
  specialties: [Oncology, Dermatology]
  systems: [Skin]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [nci-mycosis/a]
    bio: [nci-mycosis/b]
    st: [nci-mycosis/b]
    early: [nci-mycosis/c]
    late: [nci-mycosis/d]
    rel: [nci-mycosis/e]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Lymphoma of the skin (mycosis fungoides)' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Scaly rash for months or years,<br/>often where the sun does not reach"] --> bio["Skin biopsy, maybe more than one;<br/>blood for Sézary cells"]
  bio --> st{"Stage?"}
  st -->|I or II| early["Light treatment, creams, electron<br/>beam; then retinoid or antibody"]
  st -->|"III or IV, or cells<br/>in the blood"| late["Light on the blood cells, bexarotene,<br/>immunotherapy, electron beam"]
  early -->|it returns| rel["Mogamulizumab, brentuximab vedotin,<br/>chemotherapy, transplant"]
  late -->|it returns| rel
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient. That one biopsy may not be enough is general knowledge.
