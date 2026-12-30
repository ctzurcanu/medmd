---
title: "Oral changes with targeted therapy or immunotherapy"
license: nci-text
diagram:
  summary: "Recognise lesions needing specialist review and address dry mouth and infection risk."
  topic: Cancer
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Oral complications of cancer treatment" }]
  specialties: [Oncology, Dentistry]
  systems: [Digestive system]
  stages: [Diagnosis, Treatment, Follow-up]
  patients: [Adults]
  boxes:
    start: [nci-oral-complications-hp/baseline]
    lesion: [nci-oral-complications-hp/lesion]
    refer: [nci-oral-complications-hp/lesion]
    dry: [nci-oral-complications-hp/dry]
    hydrate: [nci-oral-complications-hp/dry]
    follow: [nci-oral-complications-hp/late]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Oral changes with targeted therapy or immunotherapy" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: teeth, label: Teeth, select: ['ZA:collection:Teeth'], view: front }
links:
  - { from: 'box:start', to: teeth, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Targeted therapy or immunotherapy<br/>Assess the mouth at baseline<br/>and during treatment"] --> lesion{"Suspected oral lesion?"}
  lesion -->|yes| refer["Refer to oral oncology and<br/>inform the treating oncologist"]
  refer --> dry{"Dry mouth?"}
  lesion -->|no| dry
  dry -->|yes| hydrate["Consider wetting agents and assess<br/>decay and infection risk"]
  hydrate --> follow["Continue review after treatment<br/>for delayed oral problems"]
  dry -->|no| follow
```

Point at a box to see its supporting recommendation.

Ask patients to report oral symptoms. Mucosal lesions and reduced saliva can coexist.
