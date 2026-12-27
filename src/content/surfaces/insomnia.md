---
title: 'Insomnia'
license: cc-by-nc-sa-3.0
diagram:
  summary: 'Look for the cause; therapy before long-term tablets.'
  topic: Mental health and substance use
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Insomnia' }]
  specialties: [Psychiatry, General practice]
  systems: [Nervous system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [ips-sleep-2017/dx]
    mim: [ips-sleep-2017/mim]
    treat: [ips-sleep-2017/mim]
    long: none
    short: [ips-sleep-2017/short]
    cbt: [ips-sleep-2017/cbti, ips-sleep-2017/parts]
    ok: none
    add: [ips-sleep-2017/drug]
    go: [ips-sleep-2017/cbti]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Insomnia' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Poor sleep with<br/>daytime symptoms"] --> mim{"Apnoea, restless legs, depression<br/>or another illness?"}
  mim -->|yes| treat["Treat that first"]
  mim -->|no| long{"Chronic?"}
  long -->|no| short["Short course of medicine"]
  long -->|yes| cbt["CBT for insomnia: stimulus control,<br/>sleep restriction, relaxation"]
  cbt --> ok{"Better?"}
  ok -->|yes| go["Finish the course"]
  ok -->|no| add["Review; medicine is not routine<br/>in the long term"]
```

Point at a box to see the recommendation behind it.

Advice on sleep habits alone has little effect. CBT can also be given online or in groups.
