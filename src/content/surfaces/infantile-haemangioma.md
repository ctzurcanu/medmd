---
title: 'Strawberry mark (infantile haemangioma)'
license: nci-text
diagram:
  summary: 'Most go away; some must be treated early.'
  topic: Skin and allergy
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Infantile hemangioma' }]
  specialties: [Dermatology, Paediatrics]
  systems: [Skin, Cardiovascular system]
  stages: [Diagnosis, Treatment]
  patients: [Children]
  boxes:
    start: [nci-haemangioma/a]
    born: none
    oth: [nci-haemangioma/f]
    many: [nci-haemangioma/c]
    liv: [nci-haemangioma/c]
    risk: [nci-haemangioma/b]
    big: [nci-haemangioma/e]
    prop: [nci-haemangioma/d]
    wait: [nci-haemangioma/a]
    sore: [nci-haemangioma/b]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Strawberry mark (infantile haemangioma)' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Red raised mark in the<br/>first weeks of life"] --> born{"Purple, hard, fast,<br/>with bruises?"}
  born -->|yes| oth["Hospital for children today:<br/>another tumour"]
  born -->|no| many{"Five<br/>or more?"}
  many -->|yes| liv["Ultrasound of<br/>the liver"]
  many -->|no| risk{"Near eye, nose, lips, beard area,<br/>on the bottom, large or open?"}
  liv --> risk
  risk -->|no| wait["Wait and take photos;<br/>it shrinks after a year"]
  risk -->|yes| prop["Specialist before 5 weeks:<br/>propranolol by mouth"]
  prop --> big["Large on face or back:<br/>MRI, heart, eyes"]
  wait -->|sore| sore["Dressing, pain relief,<br/>treat"]
```

Point at a box to see the recommendation behind it.

Which places are at risk, the 5 weeks, the year and wound care are general knowledge.
