---
title: 'New voices or suspicions in old age'
license: cc-by-nc-sa-3.0
diagram:
  summary: 'Think of ears, eyes, bladder and tablets first.'
  topic: Mental health and substance use
  anamnesis: Older people
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Psychotic disorders' }, { name: 'Aged' }]
  specialties: [Psychiatry, Geriatrics, General practice]
  systems: [Nervous system]
  stages: [Diagnosis]
  patients: [Older people]
  boxes:
    fast: [ips-psychosis-elderly-2018/org]
    sense: [ips-psychosis-elderly-2018/first, ips-psychosis-elderly-2018/risk]
    med: [ips-psychosis-elderly-2018/first]
    before: [ips-psychosis-elderly-2018/org]
    mis: [ips-psychosis-elderly-2018/mis]
    harm: [ips-psychosis-elderly-2018/burden]
    calm: [ips-psychosis-elderly-2018/burden]
    start: none
    del_: none
    spec: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'New voices or suspicions in old age' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: brain, label: Brain, latin: 'encephalon', select: ['ZA:collection:Brain'], view: side }
links:
  - { from: 'box:start', to: brain, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Hears or sees things, or feels<br/>robbed, poisoned, watched"] --> fast{"Came within<br/>hours or days?"}
  fast -->|yes| del_["Sudden confusion: look for<br/>infection, water, medicines today"]
  fast -->|no| sense["Hearing aid, glasses, light?<br/>Lonely?"]
  sense --> med["New or many medicines? Pain,<br/>constipation, drinks too little?"]
  med --> before["Mental illness before, or in the family?<br/>Memory worse?"]
  before --> mis["Could it be a misunderstanding?<br/>Ask someone who lives there"]
  mis --> harm{"Fear, danger,<br/>not eating?"}
  harm -->|yes| spec["Old-age psychiatrist<br/>soon"]
  harm -->|no| calm["Treat the cause, company,<br/>light; watch"]
  click del_ "/diagrams/sudden-confusion"
```

Point at a box to see the recommendation behind it.

The time limit for sudden confusion, the examples of suspicions and checking with others are general knowledge. Real theft and abuse do happen: check.
