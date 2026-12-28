---
title: 'A young relative died suddenly'
license: cc-by-4.0
diagram:
  summary: 'What to ask, for the sake of those alive.'
  topic: Heart and circulation
  anamnesis: Family history
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Death, sudden, cardiac' }]
  specialties: [Cardiology, Medical genetics, General practice]
  systems: [Cardiovascular system]
  stages: [Screening, Diagnosis]
  patients: [Adults, Children]
  boxes:
    last: [aphrs-sud-2020/last]
    wit: [aphrs-sud-2020/three]
    before: [aphrs-sud-2020/rec]
    tree: [aphrs-sud-2020/three]
    hid: [aphrs-sud-2020/hid]
    odd: [aphrs-sud-2020/odd]
    ref: [aphrs-sud-2020/team]
    start: none
    now: none
    urg: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'A young relative died suddenly' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: heart, label: Heart, latin: 'cor', select: ['TA98HEART:male:whole'] }
links:
  - { from: 'box:start', to: heart, type: shown-on-body }
---

```mermaid
flowchart TD
  start["I am sorry. May I ask<br/>what happened?"] --> wit["What was he or she doing? Sport, sleep,<br/>a fright? Who saw it?"]
  wit --> last["The two days before: fever, a cold,<br/>medicines, drugs?"]
  last --> before["Earlier fainting, palpitations, fits?<br/>Is there an ECG or an autopsy report?"]
  before --> tree["Family tree, three generations:<br/>other early or sudden deaths?"]
  tree --> hid["Also: good swimmer drowned, crash<br/>without a cause, cot death?"]
  hid --> odd["Epilepsy that did not improve, weak<br/>muscles, collapsed lung in the family?"]
  odd --> now{"Does a living relative faint<br/>or have palpitations?"}
  now -->|yes| urg["Heart check now;<br/>no sport until then"]
  now -->|no| ref["Clinic for inherited heart disease<br/>for all close relatives"]
  click urg "/diagrams/fainting-history"
```

Point at a box to see the recommendation behind it.

The opening words, stopping sport and the order of urgency are general knowledge.
