---
title: 'Screening for asymptomatic carotid stenosis'
license: uspstf
diagram:
  summary: 'Recognise the boundary between a possible neurological event and a carotid screening request in an adult without symptoms.'
  topic: 'Heart and circulation'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Carotid artery stenosis' }, { name: 'Transient ischaemic attack' }]
  specialties: [General practice, Vascular surgery]
  systems: [Cardiovascular system]
  stages: [Screening]
  patients: [Adults]
  boxes:
    start: [uspstf-carotid-2021/scope]
    neuro: [uspstf-carotid-2021/scope]
    urgent: none
    prior: [uspstf-carotid-2021/scope]
    priorcare: [uspstf-carotid-2021/scope]
    risk: [uspstf-carotid-2021/risk]
    avoid: [uspstf-carotid-2021/avoid, uspstf-carotid-2021/test]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Screening for asymptomatic carotid stenosis' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: brain, label: Brain, select: ['ZA:collection:Brain'], view: front }
links:
  - { from: 'box:neuro', to: brain, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Adult considering a carotid scan"] --> neuro{"Current or recent signs<br/>of stroke or TIA?"}
  neuro -->|Yes| urgent(["Seek emergency stroke assessment"])
  neuro -->|No| prior{"Past stroke or TIA?"}
  prior -->|Yes| priorcare(["Use secondary prevention guidance"])
  prior -->|No| risk["Vascular risk factors alone<br/>do not select a screening group"]
  risk --> avoid(["Do not screen by duplex ultrasound<br/>or listening for bruits"])
  click urgent "/diagrams/stroke-first-hours"
```

TIA means transient ischaemic attack. In a population with little severe disease, even a reasonably accurate ultrasound can lead to many false alarms and unnecessary procedures.
