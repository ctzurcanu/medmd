---
title: "Rib fractures and flail chest"
license: us-government-work
diagram:
  summary: "Identify injuries that need immediate drainage and support breathing while treating pain."
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Rib fracture" }, { name: "Flail chest" }]
  specialties: [Emergency medicine, Surgery, Intensive care]
  systems: [Respiratory system, Musculoskeletal system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [jts-chest-trauma-2018/p5-rib]
    associated: [jts-chest-trauma-2018/p5-associated]
    pleural: [jts-chest-trauma-2018/p9-pleura]
    drain: [jts-chest-trauma-2018/p9-pleura]
    pain: [jts-chest-trauma-2018/p10-support]
    breathing: [jts-chest-trauma-2018/p10-support]
    support: [jts-chest-trauma-2018/p10-support]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Rib fractures and flail chest" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: ribs, label: Ribs, select: ['TA98BODY:A02.3.01.001'], view: front }
links:
  - { from: 'box:start', to: ribs, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Suspected rib fractures<br/>or flail chest"] --> associated["Check for lung, vascular<br/>and abdominal injuries"]
  associated --> pleural{"Examination or X-ray suggests<br/>pleural air or blood?"}
  pleural -->|yes| drain["Urgent chest drainage<br/>by the trauma team"]
  pleural -->|no| pain["Provide analgesia and<br/>monitor breathing closely"]
  drain --> pain
  pain --> breathing{"Respiratory support<br/>needed?"}
  breathing -->|yes| support["Provide oxygen or<br/>ventilatory support"]
  breathing -->|no| pain
```

Point at a box to see its supporting recommendation.

Rib pain can limit ventilation. JTS also advises considering local or regional anaesthesia alongside systemic pain relief.
