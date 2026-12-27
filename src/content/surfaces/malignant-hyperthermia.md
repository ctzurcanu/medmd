---
title: 'Malignant hyperthermia crisis'
license: cc-by-4.0
diagram:
  summary: 'Stop the trigger, oxygen, dantrolene and cooling.'
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Malignant hyperthermia' }]
  specialties: [Anaesthesia, Intensive care]
  systems: [Musculoskeletal system]
  stages: [Treatment]
  patients: [Adults, Children]
  boxes:
    start: [jsa-mh-2025/stop, jsa-mh-2025/call]
    o2: [jsa-mh-2025/o2]
    dan: [jsa-mh-2025/dan]
    par: [jsa-mh-2025/k, jsa-mh-2025/cool]
    ev: [jsa-mh-2025/eval]
    more: [jsa-mh-2025/dan]
    icu: [jsa-mh-2025/eval]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Malignant hyperthermia crisis' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Suspected: stop triggers,<br/>call for help"] --> o2["100% oxygen, at least 10 L/min,<br/>double the ventilation"]
  o2 --> dan["Dantrolene 2 mg/kg over 10 minutes<br/>(at least 1 mg/kg)"]
  dan --> par["Cool to below 38 °C; treat potassium<br/>and acidosis; keep<br/>urine flowing"]
  par --> ev{"Carbon dioxide, temperature<br/>and rigidity better?"}
  ev -->|no| more["Repeat, up to<br/>7 mg/kg in all"]
  more --> ev
  ev -->|yes| icu["Close monitoring"]
```

Point at a box to see the recommendation behind it.

Each 20 mg vial of dantrolene is dissolved in 60 ml of distilled water, which takes hands and time.
