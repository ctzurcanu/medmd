---
title: 'Low mood with cancer: what to ask'
license: cc-by-nc-sa-4.0
diagram:
  summary: 'Sadness, depression, medicine, or delirium?'
  topic: Mental health and substance use
  anamnesis: Mental health questions
  status: draft
  drafted: 2026-12-29
  conditions: [{ name: 'Depression' }, { name: 'Neoplasms' }]
  specialties: [Oncology, Psychiatry, General practice, Palliative care]
  systems: [Nervous system]
  stages: [Screening, Diagnosis]
  patients: [Adults]
  boxes:
    start: [ips-cancer-psych-2022/freq]
    conf: [ips-cancer-psych-2022/del]
    time_: [ips-cancer-psych-2022/dur]
    mean: [ips-cancer-psych-2022/demo]
    body_: [ips-cancer-psych-2022/soma]
    drug_: [ips-cancer-psych-2022/drug]
    risk_: [ips-cancer-psych-2022/risk]
    new_: [ips-cancer-psych-2022/adj]
    del_: none
    die: none
    sui: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Low mood with cancer: what to ask' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["How are your<br/>spirits?"] --> conf{"Confused or changing<br/>since hours or days?"}
  conf -->|yes| del_["Delirium: find the<br/>cause today"]
  conf -->|no| time_{"Low most days for<br/>2 weeks or more?"}
  time_ -->|no| new_["After bad news or a change?<br/>See again soon"]
  time_ -->|yes| body_["Sleep and appetite mislead here: ask<br/>about guilt, hope, joy"]
  body_ --> mean["Does life still have<br/>meaning for you?"]
  mean --> die{"Thoughts of ending<br/>your life?"}
  die -->|yes| sui["Ask on, do not<br/>leave alone"]
  die -->|no| drug_["Steroid, hormone treatment,<br/>new chemotherapy?"]
  sui --> drug_
  drug_ --> risk_["Pain? Earlier depression?<br/>Alcohol? Alone?"]
  click sui "/diagrams/suicide-questions"
  click risk_ "/diagrams/cancer-pain-history"
  click del_ "/diagrams/confusion-history"
```

Point at a box to see the recommendation behind it.

The wording of the questions is general knowledge.
