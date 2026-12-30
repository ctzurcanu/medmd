---
title: 'Skin cancer screening by a clinician'
license: uspstf
diagram:
  summary: 'Distinguish a changing lesion and high-risk surveillance from a routine visual skin examination.'
  topic: 'Cancer'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Skin cancer' }, { name: 'Melanoma' }]
  specialties: [General practice, Dermatology]
  systems: [Skin]
  stages: [Screening]
  patients: [Adolescents, Adults]
  boxes:
    start: [uspstf-skin-exam-2023/scope]
    lesion: [uspstf-skin-exam-2023/sign]
    evaluate: [uspstf-skin-exam-2023/sign]
    high: [uspstf-skin-exam-2023/scope]
    outside: [uspstf-skin-exam-2023/scope]
    exam: [uspstf-skin-exam-2023/exam]
    discuss: [uspstf-skin-exam-2023/harm]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Skin cancer screening by a clinician' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: skin, label: Skin, select: ['FMA7163'], view: front }
links:
  - { from: 'box:lesion', to: skin, type: shown-on-body }
  - { from: 'box:exam', to: skin, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Adolescent or adult"] --> lesion{"Irregular mole or<br/>changing skin growth?"}
  lesion -->|Yes| evaluate(["Assess the lesion"])
  lesion -->|No| high{"Previous precancer or cancer,<br/>family history of skin cancer<br/>or high-risk surveillance?"}
  high -->|Yes| outside(["Follow an individual<br/>surveillance plan"])
  high -->|No| exam["Routine visual screening by a clinician<br/>has an uncertain net benefit"]
  exam --> discuss(["Consider biopsy scars, worry<br/>and overdiagnosis"])
```

The evidence gap concerns a visual examination offered to people without symptoms. See [counselling on protection from ultraviolet exposure](../skin-cancer-counselling/) for prevention.
