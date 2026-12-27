---
title: 'Melanoma of the eye'
license: nci-text
diagram:
  summary: 'Size decides whether the eye can stay.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Eye melanoma' }]
  specialties: [Oncology, Ophthalmology]
  systems: [Sense organs]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: none
    where: [nci-eye-melanoma/a]
    iris: [nci-eye-melanoma/b]
    small: [nci-eye-melanoma/c]
    med: [nci-eye-melanoma/d]
    large: [nci-eye-melanoma/e]
    grow: [nci-eye-melanoma/c]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Melanoma of the eye' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: eyes, label: Eyes, latin: 'bulbi oculi', select: ['LOCAL:bilateral-eyes'], view: front }
links:
  - { from: 'box:start', to: eyes, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Dark spot in the eye:<br/>examination and ultrasound"] --> where{"Where and<br/>how thick?"}
  where -->|coloured part| iris["Watch, surgery or<br/>plaque radiation"]
  where -->|"at the back, up to 3 mm"| small["Watch<br/>closely"]
  small --> grow{"Growing?"}
  grow -->|yes| med["Plaque radiation or<br/>charged particles"]
  where -->|3–8 mm| med
  where -->|over 8 mm| large["Often removal<br/>of the eye"]
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient. Small ones may also be treated at once.
