---
title: 'Tetanus'
license: za-ndoh
diagram:
  summary: 'Protect breathing, neutralise the poison, calm the spasms.'
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Tetanus' }]
  specialties: [Emergency medicine, Intensive care, Infectious diseases]
  systems: [Nervous system, Musculoskeletal system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [za-inf/t1]
    air: [za-inf/t1]
    vent: [za-inf/t1]
    ig: [za-inf/t2]
    sp: [za-inf/t3]
    dz: [za-inf/t3]
    vac: [za-inf/t2]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Tetanus' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Stiff jaw and painful<br/>spasms"] --> air{"Breathing<br/>safe?"}
  air -->|no| vent["Protect the airway,<br/>ventilator"]
  air -->|yes| ig["Immunoglobulin, metronidazole,<br/>clean the wound"]
  vent --> ig
  ig --> sp{"Spasms?"}
  sp -->|yes| dz["Diazepam<br/>by vein"]
  sp -->|no| vac["Vaccine now, after 4 weeks<br/>and 6 months"]
  dz --> vac
```

Point at a box to see the recommendation behind it.

Having had tetanus does not protect against it (general knowledge). To prevent it after an injury see [tetanus and wounds](../tetanus-wounds/).
