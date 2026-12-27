---
title: 'Cancer behind the nose (nasopharynx)'
license: nci-text
diagram:
  summary: 'Radiation first; surgery is rarely the start.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Nasopharyngeal carcinoma' }]
  specialties: [Oncology, Otorhinolaryngology]
  systems: [Respiratory system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [nci-nasopharynx/a]
    scope: none
    st: none
    one: [nci-nasopharynx/b]
    two: [nci-nasopharynx/c]
    left: [nci-nasopharynx/d]
    op: [nci-nasopharynx/d]
    far: [nci-nasopharynx/e]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Cancer behind the nose (nasopharynx)' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Neck lump, hearing loss or ringing<br/>on one side, nosebleeds"] --> scope["Look behind the nose<br/>and take a biopsy"]
  scope --> st{"Stage?"}
  st -->|I| one["Radiation"]
  st -->|II to IVA| two["Chemotherapy with radiation, and<br/>chemotherapy before or after"]
  st -->|IVB or returned| far["Chemotherapy with<br/>immunotherapy"]
  two --> left{"Neck nodes<br/>left?"}
  left -->|yes| op["Remove them"]
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient.
