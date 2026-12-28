---
title: 'Worried about memory: what to ask'
license: us-government-work
diagram:
  summary: 'The person first, then the family.'
  topic: Brain and nerves
  anamnesis: Older people
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Dementia' }, { name: 'Cognitive dysfunction' }]
  specialties: [Geriatrics, Neurology, General practice]
  systems: [Nervous system]
  stages: [Screening, Diagnosis]
  patients: [Older people]
  boxes:
    start: [nia-cog-2023/when]
    fast: none
    del_: [nia-cog-2023/rev]
    pers: [nia-cog-2023/alone]
    day: [nia-cog-2023/ask]
    fam: [nia-cog-2023/alone, nia-cog-2023/ask]
    mood: [nia-cog-2023/rev]
    med: [nia-cog-2023/rev]
    test: [nia-cog-2023/tool]
    full: [nia-cog-2023/full]
    again: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Worried about memory: what to ask' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: brain, label: Brain, latin: 'encephalon', select: ['ZA:collection:Brain'], view: side }
links:
  - { from: 'box:full', to: brain, type: shown-on-body }
---

```mermaid
flowchart TD
  start["The person, the family<br/>or you are worried"] --> fast{"Began within hours<br/>or days?"}
  fast -->|yes| del_["Delirium:<br/>emergency"]
  fast -->|no| pers["Alone: what do you notice?<br/>Does it worry you?"]
  pers --> day["Lost the way, pots on the stove, bills,<br/>medicines, car, deceived by strangers?"]
  day --> fam["Family, with permission: since when,<br/>slow or in steps, character?"]
  fam --> mood["Sad, sleeps badly, hears badly,<br/>alcohol?"]
  mood --> med["Medicines for sleep, bladder,<br/>pain, allergy?"]
  med --> test{"Short test, such<br/>as Mini-Cog"}
  test -->|not normal| full["Full evaluation, blood tests,<br/>brain imaging"]
  test -->|normal| again["Ask again in 6–12<br/>months"]
  click full "/diagrams/dementia"
```

Point at a box to see the recommendation behind it.

The first question, hearing, medicines by group, imaging and the time of the next check are general knowledge.
