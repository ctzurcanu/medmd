---
title: 'Cancer of the salivary glands'
license: nci-text
diagram:
  summary: 'A lump by the ear or jaw.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Salivary gland cancer' }]
  specialties: [Oncology, Otorhinolaryngology]
  systems: [Digestive system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [nci-salivary/a]
    bio: none
    st: none
    low: [nci-salivary/b]
    high: [nci-salivary/c]
    four: [nci-salivary/d]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Cancer of the salivary glands' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Lump near the ear or jaw,<br/>or weak face"] --> bio["Scan and needle<br/>sample"]
  bio --> st{"Stage and<br/>grade?"}
  st -->|"I–II, low grade"| low["Surgery, with or<br/>without radiation"]
  st -->|high grade or III| high["Surgery, often with radiation;<br/>neck nodes for some"]
  st -->|IV| four["Radiation; ask<br/>for a trial"]
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient.
