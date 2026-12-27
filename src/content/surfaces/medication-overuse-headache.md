---
title: 'Medication-overuse headache'
license: cc-by-4.0
diagram:
  summary: 'Stopping the overused medicine and avoiding a relapse.'
  topic: Brain and nerves
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Medication-overuse headache' }]
  specialties: [General practice, Neurology]
  systems: [Nervous system]
  stages: [Treatment, Follow-up]
  patients: [Adults]
  boxes:
    start: [ehf-headache-2019/freq]
    opi: [ehf-headache-2019/oadm]
    adm: [ehf-headache-2019/oadm]
    how: [ehf-headache-2019/ostop]
    abr: [ehf-headache-2019/ostop]
    tap: [ehf-headache-2019/ostop]
    nap: [ehf-headache-2019/ostop]
    worse: [ehf-headache-2019/oworse]
    rev: [ehf-headache-2019/orev]
    back: [ehf-headache-2019/orev]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Medication-overuse headache' }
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
  start["Headache on 15 or more days a<br/>month with regular painkillers"] --> opi{"Opioids overused, or other<br/>illness needing care?"}
  opi -->|yes| adm["Admission may<br/>be needed"]
  opi -->|no| how{"Patient chooses<br/>how to stop"}
  adm --> how
  how --> abr["Abruptly: the most<br/>successful"]
  how --> tap["Taper over<br/>2 to 4 weeks"]
  how --> nap["Replace by naproxen for<br/>3 to 4 weeks, no longer"]
  abr --> worse["Worse for 1 to 2 weeks,<br/>then slow recovery"]
  tap --> worse
  nap --> worse
  worse --> rev["Review after 2 to 3 weeks,<br/>with a calendar"]
  rev --> back["Treat the original headache;<br/>follow up for a year"]
```

Point at a box to see the recommendation behind it.

See also [preventing migraine](../migraine-prevention/) and [tension-type headache](../tension-type-headache/).
