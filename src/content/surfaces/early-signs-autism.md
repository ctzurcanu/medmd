---
title: 'Early signs of autism'
license: cc-by-nc-4.0
diagram:
  summary: 'What to look for before the age of 3.'
  topic: Children and adolescents
  anamnesis: Children and adolescents
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Autism spectrum disorder' }]
  specialties: [Paediatrics, Psychiatry]
  systems: [Nervous system]
  stages: [Screening]
  patients: [Children]
  boxes:
    start: [kacap-asd-2024/mon]
    lost: none
    now: none
    sign: [kacap-asd-2024/signs]
    scr: [kacap-asd-2024/scr]
    pos: [kacap-asd-2024/scr]
    ear: none
    help: [kacap-asd-2024/early]
    go: [kacap-asd-2024/mon]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Early signs of autism' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: brain, label: Brain, latin: 'encephalon', select: ['ZA:collection:Brain'], view: side }
links:
  - { from: 'box:sign', to: brain, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Look at development at<br/>9, 18 and 30 months"] --> lost{"Lost words or<br/>skills?"}
  lost -->|yes| now["Refer<br/>now"]
  lost -->|no| sign["No answer to the name at 12 months, no pointing<br/>at 14, no pretend play at 18"]
  sign --> scr["Questionnaire at 18<br/>and 24 months"]
  scr --> pos{"Signs or positive<br/>questionnaire?"}
  pos -->|no| go["Go on<br/>looking"]
  pos -->|yes| ear["Hearing test and assessment<br/>by specialists"]
  now --> ear
  ear --> help["Begin help for talking and playing;<br/>do not wait for the diagnosis"]
```

Point at a box to see the recommendation behind it.

Lost skills, the hearing test and not waiting are general knowledge. One sign alone does not mean autism.
