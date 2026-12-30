---
title: 'Oral cancer screening in primary care'
license: uspstf
diagram:
  summary: 'Identify the limits of evidence for a routine oral examination and when a persistent abnormality needs reassessment.'
  topic: 'Cancer'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Oral cancer' }, { name: 'Oral lesion' }]
  specialties: [General practice, Otorhinolaryngology]
  systems: [Digestive system]
  stages: [Screening]
  patients: [Adults]
  boxes:
    start: [uspstf-oral-cancer-2013/scope]
    provider: [uspstf-oral-cancer-2013/scope]
    other: [uspstf-oral-cancer-2013/scope]
    lesion: [uspstf-oral-cancer-2013/scope]
    method: [uspstf-oral-cancer-2013/method]
    unknown: [uspstf-oral-cancer-2013/exam]
    examine: [uspstf-oral-cancer-2013/lesion]
    persist: [uspstf-oral-cancer-2013/lesion]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Oral cancer screening in primary care' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: tongue, label: Tongue, select: ['TA98TONGUE:male:whole'], view: front }
links:
  - { from: 'box:method', to: tongue, type: shown-on-body }
  - { from: 'box:examine', to: tongue, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Adult aged 18 or older"] --> provider{"Primary care or<br/>specialist examination?"}
  provider -->|Dentist or ENT| other(["Outside this evidence review"])
  provider -->|Primary care| lesion{"Symptoms or an oral<br/>abnormality already present?"}
  lesion -->|No| method["Routine visual examination<br/>and palpation"]
  method --> unknown(["Evidence insufficient to advise<br/>for or against screening"])
  lesion -->|Yes| examine["Evaluate the finding"]
  examine --> persist(["If an abnormality persists beyond<br/>two weeks, reassess and consider biopsy"])
```

The two-week threshold concerns reassessment of a persistent finding. It does not imply waiting before evaluating a suspicious lesion.
