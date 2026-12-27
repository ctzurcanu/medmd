---
title: 'Cardiac arrest in adults'
license: za-ndoh
diagram:
  summary: 'Compressions, shock and drugs in order.'
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Cardiac arrest' }]
  specialties: [Emergency medicine, Cardiology]
  systems: [Cardiovascular system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [za-emerg/cpr]
    sh: [za-emerg/def]
    def: [za-emerg/def]
    adr: [za-emerg/adr]
    ami: [za-emerg/ami]
    back: [za-emerg/cpr]
    care: none
    stop: [za-emerg/stop]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Cardiac arrest in adults' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: heart, label: Heart, latin: 'cor', select: ['TA98HEART:male:whole'] }
links:
  - { from: 'box:start', to: heart, type: shown-on-body }
---

```mermaid
flowchart TD
  start["No pulse: call for help,<br/>compressions 30 to 2"] --> sh{"Shockable rhythm?"}
  sh -->|yes| def["Shock, then compressions<br/>at once"]
  sh -->|no| adr["Adrenaline now, then<br/>every 3–5 minutes"]
  def --> ami["Still shockable: adrenaline<br/>and amiodarone 300 mg"]
  ami --> back{"Pulse back?"}
  adr --> back
  back -->|yes| care["Intensive care"]
  back -->|no| sh
  back -->|20 minutes without<br/>electrical activity| stop["Consider stopping"]
```

Point at a box to see the recommendation behind it.

Do not stop early after drowning, cold or poisoning.
