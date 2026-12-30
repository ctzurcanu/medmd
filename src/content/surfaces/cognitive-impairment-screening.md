---
title: 'Cognitive screening from age 65'
license: uspstf
diagram:
  summary: 'How subtle concerns about memory or language change the visit and what to do after a positive screening result.'
  topic: 'Brain and nerves'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Cognitive impairment' }, { name: 'Dementia' }]
  specialties: [General practice, Geriatrics, Neurology]
  systems: [Nervous system]
  stages: [Screening, Follow-up]
  patients: [Older adults]
  boxes:
    start: [uspstf-cognition-2020/scope]
    signs: [uspstf-cognition-2020/concern]
    assess: [uspstf-cognition-2020/concern]
    screen: [uspstf-cognition-2020/screen]
    explain: [uspstf-cognition-2020/follow]
    further: [uspstf-cognition-2020/follow]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Cognitive screening from age 65' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: brain, label: Brain, select: ['ZA:collection:Brain'], view: front }
links:
  - { from: 'box:signs', to: brain, type: shown-on-body }
  - { from: 'box:screen', to: brain, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Community-dwelling adult<br/>aged 65 or older"] --> signs{"Patient, family or clinician<br/>notices a change in thinking,<br/>memory or language?"}
  signs -->|Yes| assess(["Evaluate the reported change"])
  signs -->|No| screen["Uncertain net benefit of<br/>routine cognitive screening"]
  screen -->|If a brief test is positive| explain["Explain that a screening result<br/>cannot establish dementia"]
  explain --> further(["Arrange further diagnostic assessment"])
  click assess "/diagrams/dementia"
```

A subtle concern raised by a relative can be enough to prompt assessment. This decision is different from routinely testing every person on reaching a particular age.
