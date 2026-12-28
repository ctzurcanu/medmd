---
title: 'Is the body ready for the operation?'
license: cc-by-4.0
diagram:
  summary: 'Heart, lungs, sugar, thyroid, blood thinners.'
  topic: Hormones
  anamnesis: Before surgery
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Preoperative care' }, { name: 'Comorbidity' }]
  specialties: [Anaesthesia, Surgery, General practice]
  systems: [Whole body]
  stages: [Diagnosis, Prevention]
  patients: [Adults]
  boxes:
    hrt: [safp-preop-2021/weak]
    eff: [safp-preop-2021/weak]
    med: [safp-preop-2021/drug]
    ctrl: [safp-preop-2021/elect, safp-preop-2021/weak]
    em: [safp-preop-2021/elect]
    start: none
    oth: none
    go: none
    now: none
    wait_: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Is the body ready for the operation?' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: heart, label: Heart, latin: 'cor', select: ['TA98HEART:male:whole'] }
links:
  - { from: 'box:hrt', to: heart, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Operation planned"] --> hrt["Heart attack, stroke, heart failure,<br/>high pressure, irregular pulse?"]
  hrt --> eff["Breathless at rest, lying flat,<br/>or on one flight of stairs?"]
  eff --> oth["Diabetes, asthma, thyroid, kidneys,<br/>bleeding, smoking, alcohol?"]
  oth --> med["Blood thinners, heart and pressure tablets,<br/>medicines for the mind, drugs?"]
  med --> ctrl{"All under<br/>control?"}
  ctrl -->|yes| go["Go ahead"]
  ctrl -->|no| em{"Emergency?"}
  em -->|yes| now["Operate, with the best<br/>help available"]
  em -->|no| wait_["Treat first; larger hospital<br/>if the heart is weak"]
  click med "/diagrams/medicines-history"
```

Point at a box to see the recommendation behind it.

The question about stairs in this place, kidneys and the wording are general knowledge.
