---
title: 'Discharge that stays after treatment'
license: za-ndoh
diagram:
  summary: 'Swabs and a stronger second treatment.'
  topic: Sexual health
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Urethritis' }, { name: 'Cervicitis' }]
  specialties: [Infectious diseases, General practice]
  systems: [Reproductive system, Urinary system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [za-sti/a]
    who: [za-sti/d]
    sp: [za-sti/d]
    cer: [za-sti/d]
    bv: [za-sti/d]
    sw: [za-sti/a]
    al: [za-sti/b]
    gen: [za-sti/b]
    cef: [za-sti/b]
    fu: [za-sti/c]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Discharge that stays after treatment' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Discharge 7 days<br/>after treatment"] --> who{"Man or woman?"}
  who -->|woman| sp["Look at the cervix"]
  sp --> cer{"Cervix<br/>inflamed?"}
  cer -->|no| bv["Test for vaginosis<br/>and thrush"]
  cer -->|yes| sw["Swabs: culture<br/>and PCR"]
  who -->|man| sw
  sw --> al{"Severe penicillin<br/>allergy?"}
  al -->|no| cef["Ceftriaxone 1 g and<br/>azithromycin 2 g"]
  al -->|yes| gen["Gentamicin and<br/>azithromycin 2 g"]
  cef --> fu["Results after 2 weeks;<br/>treat partners"]
  gen --> fu
```

Point at a box to see the recommendation behind it.

First treatment: see [sexually transmitted infections by symptom](../sti-syndromes/).
