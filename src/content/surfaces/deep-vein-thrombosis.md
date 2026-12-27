---
title: 'Deep vein thrombosis of the leg'
license: cc-by-4.0
diagram:
  summary: 'From suspicion to treatment and how long to continue.'
  topic: Blood
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Deep vein thrombosis' }]
  specialties: [Vascular surgery, General practice, Emergency medicine]
  systems: [Cardiovascular system, Blood]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: none
    prob: [sbacv-dvt-2024/rule, sbacv-dvt-2024/mod, sbacv-dvt-2024/us]
    dd: [sbacv-dvt-2024/rule, sbacv-dvt-2024/mod]
    out: [sbacv-dvt-2024/rule]
    us: [sbacv-dvt-2024/us]
    us2: [sbacv-dvt-2024/us, sbacv-dvt-2024/wait]
    pos: [sbacv-dvt-2024/us]
    out2: none
    ci: [sbacv-dvt-2024/filt]
    filt: [sbacv-dvt-2024/filt]
    treat: [sbacv-dvt-2024/doac, sbacv-dvt-2024/preg, sbacv-dvt-2024/aps, sbacv-dvt-2024/thr]
    dur: [sbacv-dvt-2024/tri, sbacv-dvt-2024/long]
    short: [sbacv-dvt-2024/tri]
    long: [sbacv-dvt-2024/long]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Deep vein thrombosis of the leg' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Swollen, painful leg"] --> prob{"Clinical probability<br/>(Wells)?"}
  prob -->|low or moderate| dd{"D-dimer<br/>negative?"}
  dd -->|yes| out["Thrombosis<br/>ruled out"]
  dd -->|no| us["Ultrasound"]
  prob -->|high| us2["Ultrasound; start anticoagulant<br/>while waiting"]
  us --> pos{"Clot found?"}
  us2 --> pos
  pos -->|no| out2["Look for<br/>another cause"]
  pos -->|yes| ci{"Anticoagulants<br/>contraindicated?"}
  ci -->|yes| filt["Temporary filter for<br/>proximal clots"]
  ci -->|no| treat["Direct oral anticoagulant; heparin<br/>in pregnancy; warfarin type with<br/>antiphospholipid syndrome"]
  treat --> dur{"Clear passing<br/>trigger?"}
  dur -->|yes| short["3 to 6 months"]
  dur -->|no| long["Indefinite, with<br/>regular review"]
```

Point at a box to see the recommendation behind it.

See also [which clotting tests are worth doing](../thrombophilia-testing/).
