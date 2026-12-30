---
title: 'Age-related hearing screening from age 50'
license: uspstf
diagram:
  summary: 'Separate sudden or reported hearing loss from screening for an unrecognised age-related change.'
  topic: 'Eyes, ears, nose and teeth'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Age-related hearing loss' }, { name: 'Sensorineural hearing loss' }]
  specialties: [General practice, Audiology, Otorhinolaryngology]
  systems: [Sense organs]
  stages: [Screening]
  patients: [Adults, Older adults]
  boxes:
    start: [uspstf-hearing-2021/scope]
    sudden: [uspstf-hearing-2021/scope]
    urgent: none
    other: [uspstf-hearing-2021/scope, uspstf-hearing-2021/concern]
    assess: [uspstf-hearing-2021/concern]
    gap: [uspstf-hearing-2021/screen]
    review: [uspstf-hearing-2021/test]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Age-related hearing screening from age 50' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: ear, label: 'Cochlea (inner ear)', select: ['ZA:collection:Cochlea'], view: front }
links:
  - { from: 'box:start', to: ear, type: shown-on-body }
  - { from: 'box:review', to: ear, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Age 50 or older"] --> sudden{"Sudden hearing loss?"}
  sudden -->|Yes| urgent(["Urgent assessment for<br/>sudden hearing loss"])
  sudden -->|No| other{"Hearing concern, recent noise injury,<br/>congenital or conductive loss?"}
  other -->|Yes| assess(["Evaluate the specific problem"])
  other -->|No| gap["Benefit of routine screening for<br/>age-related loss remains uncertain"]
  gap -->|If using audiometry| review(["Compare thresholds with the<br/>person's daily hearing needs"])
  click urgent "/diagrams/sudden-hearing-loss"
```

A threshold shift on an audiogram does not predict how much someone will benefit from a hearing aid. A reported difficulty following conversation deserves assessment.
