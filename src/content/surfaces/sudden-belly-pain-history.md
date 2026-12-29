---
title: 'Sudden belly pain in adults: what to ask'
license: us-government-work
diagram:
  summary: 'Could it be the appendix? Or something else?'
  topic: Digestive system
  anamnesis: Asking about a symptom
  status: draft
  drafted: 2026-12-29
  conditions: [{ name: 'Abdomen, acute' }, { name: 'Appendicitis' }]
  specialties: [Emergency medicine, Surgery, General practice]
  systems: [Digestive system]
  stages: [Diagnosis]
  patients: [Adults]
  boxes:
    when_: [niddk-appendix-2021/pain]
    move: [niddk-appendix-2021/pain]
    then: [niddk-appendix-2021/other]
    girl: [niddk-appendix-2021/preg]
    urine_: [niddk-appendix-2021/rule]
    op: [niddk-appendix-2021/past]
    pic_: [niddk-appendix-2021/pic]
    med_: [niddk-appendix-2021/med]
    start: none
    app: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Sudden belly pain in adults: what to ask' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: appendix, label: Appendix, latin: 'appendix vermiformis', select: ['ZA:Vermiform appendix'], view: front, around: [skeletal, digestive] }
links:
  - { from: 'box:app', to: appendix, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Show with one finger<br/>where it hurts"] --> when_["When did it start?<br/>How bad, 0 to 10?"]
  when_ --> move{"Began at the navel, now<br/>low on the right?"}
  move -->|yes| app["Think of the appendix;<br/>do not eat or drink"]
  move -->|no| then["Vomiting, fever, stool, wind:<br/>what came first?"]
  app --> then
  then --> girl["Last period? Bleeding, discharge?<br/>Pregnancy test"]
  girl --> urine_["Burning or blood<br/>in urine?"]
  urine_ --> op["Belly operations?<br/>Bowel disease?"]
  op --> med_["Painkillers, blood thinners,<br/>alcohol?"]
  med_ --> pic_["Examine, blood, urine,<br/>picture"]
  click girl "/diagrams/ruling-out-pregnancy"
  click urine_ "/diagrams/kidney-stone-history"
```

Point at a box to see the recommendation behind it.

The way the pain moves, fasting and the medicine examples are general knowledge.
