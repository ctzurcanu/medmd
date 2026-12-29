---
title: 'Constipation in adults: what to ask'
license: us-government-work
diagram:
  summary: 'How long, how hard, and what changed.'
  topic: Digestive system
  anamnesis: Asking about a symptom
  status: draft
  drafted: 2026-12-29
  conditions: [{ name: 'Constipation' }]
  specialties: [General practice, Gastroenterology]
  systems: [Digestive system]
  stages: [Diagnosis]
  patients: [Adults]
  boxes:
    how: [niddk-constipation-2018/stool]
    blood_: [niddk-constipation-2018/past, niddk-constipation-2018/stool]
    life_: [niddk-constipation-2018/life]
    pills: [niddk-constipation-2018/life]
    op: [niddk-constipation-2018/past]
    fam_: [niddk-constipation-2018/fam]
    test_: [niddk-constipation-2018/test]
    stop: none
    em: none
    scope: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Constipation in adults: what to ask' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: large-intestine, label: Large intestine, latin: 'intestinum crassum', select: ['HA:large-intestine'], view: front }
links:
  - { from: 'box:how', to: large-intestine, type: shown-on-body }
---

```mermaid
flowchart TD
  how["How often, how hard,<br/>since when?"] --> stop{"Vomiting, swollen belly,<br/>no wind at all?"}
  stop -->|yes| em["Hospital: blocked<br/>bowel?"]
  stop -->|no| blood_{"Blood, weight loss, anaemia,<br/>or new after 50?"}
  blood_ -->|yes| scope["Look inside<br/>the bowel soon"]
  blood_ -->|no| life_["Fibre, water, movement,<br/>time for the toilet?"]
  life_ --> pills["Opioids, iron, calcium, antidepressants,<br/>water tablets?"]
  pills --> op["Bowel operation?<br/>Thyroid, diabetes?"]
  op --> fam_["Bowel cancer or blocked<br/>bowel in the family?"]
  fam_ --> test_["Examine; blood tests<br/>if needed"]
  click fam_ "/diagrams/bowel-cancer-in-the-family"
  click test_ "/diagrams/chronic-constipation"
```

Point at a box to see the recommendation behind it.

The blocked bowel signs, the age of 50 and the medicine examples are general knowledge.
