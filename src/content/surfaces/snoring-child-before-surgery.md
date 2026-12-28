---
title: 'Does the child snore?'
license: cc-by-2.0
diagram:
  summary: 'A question before every operation on the tonsils.'
  topic: Children and adolescents
  anamnesis: Before surgery
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Sleep apnea, obstructive' }, { name: 'Tonsillectomy' }]
  specialties: [Anaesthesia, Otorhinolaryngology, Paediatrics]
  systems: [Respiratory system]
  stages: [Diagnosis, Prevention]
  patients: [Children]
  boxes:
    pause: [ija-osa-child-2010/night]
    night_: [ija-osa-child-2010/night]
    day_: [ija-osa-child-2010/day]
    sleep_: [ija-osa-child-2010/hist]
    warn: [ija-osa-child-2010/care]
    size: [ija-osa-child-2010/fat]
    start: none
    ok: none
    st_: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Does the child snore?' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Child, operation<br/>planned"] --> pause{"Snores most nights, or<br/>stops breathing?"}
  pause -->|no| ok["Usual<br/>preparation"]
  pause -->|yes| night_["Restless, sweats, neck stretched,<br/>wets the bed? Worse with a cold?"]
  night_ --> day_["By day: mouth open, sleepy or wild,<br/>trouble at school?"]
  day_ --> size["Look at the tonsils; a child<br/>need not be overweight"]
  size --> sleep_{"Sleep study<br/>possible?"}
  sleep_ -->|yes| st_["Do it before<br/>the operation"]
  sleep_ -->|no| warn["Treat as sleep apnoea: anaesthetist told,<br/>watched overnight after"]
  st_ --> warn
  click pause "/diagrams/child-sleep-history"
```

Point at a box to see the recommendation behind it.

“Most nights” and watching overnight are general knowledge.
