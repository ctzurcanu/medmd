---
title: 'Vitamin D and calcium to prevent a first fracture'
license: uspstf
diagram:
  summary: 'Apply the dose-specific US recommendation to community-dwelling adults without osteoporosis, vitamin D deficiency or increased falls risk.'
  topic: 'Bones, joints and pain'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Osteoporotic fracture' }, { name: 'Fracture prevention' }]
  specialties: [General practice, Geriatrics]
  systems: [Musculoskeletal system]
  stages: [Prevention]
  patients: [Adults, Older adults]
  boxes:
    start: [uspstf-fracture-supplements-2018/scope]
    history: [uspstf-fracture-supplements-2018/scope]
    assess: [uspstf-fracture-supplements-2018/scope]
    group: [uspstf-fracture-supplements-2018/other, uspstf-fracture-supplements-2018/low]
    unsure: [uspstf-fracture-supplements-2018/other]
    dose: [uspstf-fracture-supplements-2018/low, uspstf-fracture-supplements-2018/higher]
    avoid: [uspstf-fracture-supplements-2018/low, uspstf-fracture-supplements-2018/harm]
    unknown: [uspstf-fracture-supplements-2018/higher]
    other: [uspstf-fracture-supplements-2018/low, uspstf-fracture-supplements-2018/higher]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Vitamin D and calcium to prevent a first fracture' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: hip, label: Hip bone, select: ['TA98BODY:A02.5.01.001'], view: front }
links:
  - { from: 'box:start', to: hip, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Asymptomatic adult living<br/>in the community"] --> history{"Osteoporosis, prior fragility fracture,<br/>increased falls risk or vitamin D deficiency?"}
  history -->|Yes| assess(["Use condition-specific advice"])
  history -->|No| group{"Population?"}
  group -->|Men or premenopausal women| unsure(["Evidence insufficient for either<br/>supplement alone or together"])
  group -->|Postmenopausal women| dose{"Daily vitamin D plus calcium<br/>relative to 400 IU and 1,000 mg?"}
  dose -->|Both at or below| avoid(["Do not recommend the combination<br/>for primary fracture prevention"])
  dose -->|Both above| unknown(["Higher-dose balance<br/>remains uncertain"])
  dose -->|Other regimens| other(["No matching dose pair<br/>in these graded statements"])
```

These are supplement amounts in the 2018 final statement, not dietary intake targets. Combined use can increase kidney stones. An update is in progress. For a different question, see [osteoporosis screening](../osteoporosis-screening/).
