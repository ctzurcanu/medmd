---
title: 'Severe malaria in adults'
license: za-ndoh
diagram:
  summary: 'Danger signs and artesunate.'
  topic: Infections
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Severe malaria' }]
  specialties: [Infectious diseases, Emergency medicine]
  systems: [Blood, Nervous system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [za-inf/m1]
    sev: [za-inf/m1]
    un: [za-inf/m1]
    art: [za-inf/m2]
    hb: [za-inf/m4]
    tr: [za-inf/m4]
    sw: [za-inf/m2, za-inf/m3]
    day: [za-inf/m2, za-inf/m4]
    al: [za-inf/m3]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Severe malaria in adults' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Malaria<br/>confirmed"] --> sev{"Any danger sign?"}
  sev -->|no| un["Treat with<br/>tablets"]
  sev -->|yes| art["Artesunate by vein<br/>now"]
  art --> hb{"Haemoglobin<br/>under 6?"}
  hb -->|yes| tr["Transfuse"]
  hb -->|no| sw{"3 doses given and<br/>can swallow?"}
  tr --> sw
  sw -->|no| day["Artesunate daily;<br/>ventilation or dialysis?"]
  day --> sw
  sw -->|yes| al["Full course of artemether<br/>with lumefantrine"]
```

Point at a box to see the recommendation behind it.

Danger signs: poor consciousness, fits, shock, kidney failure, low blood sugar, acidosis, or parasites in 5% or more of red cells. Not too much fluid. See [malaria treatment](../malaria-treatment/).
