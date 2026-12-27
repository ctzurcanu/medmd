---
title: 'Varicose veins'
license: cc-by-4.0
diagram:
  summary: 'When to treat the vein and when to wait.'
  topic: Heart and circulation
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Varicose veins' }]
  specialties: [General practice, Vascular surgery]
  systems: [Cardiovascular system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: none
    com: [dgp-varicose-2022/ref, dgp-varicose-2022/urg]
    now: [dgp-varicose-2022/urg]
    sy: [dgp-varicose-2022/cvi, dgp-varicose-2022/dup]
    dup: [dgp-varicose-2022/dup]
    opt: [dgp-varicose-2022/opt, dgp-varicose-2022/cvi]
    cons: [dgp-varicose-2022/com]
    no: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Varicose veins' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: tibia, label: Shin bone, latin: 'tibia', select: ['TA98BODY:A02.5.06.001'], view: front }
links:
  - { from: 'box:start', to: tibia, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Varicose veins"] --> com{"Bleeding, painful cord,<br/>or ulcer?"}
  com -->|yes| now["Vein specialist<br/>promptly"]
  com -->|no| sy{"Swelling, skin changes<br/>or symptoms?"}
  sy -->|no| no["No treatment needed"]
  sy -->|yes| dup["Duplex<br/>ultrasound"]
  now --> dup
  dup --> opt["Heat, foam, glue or<br/>surgery: choose together"]
  dup --> cons["Or compression<br/>and exercise"]
```

Point at a box to see the recommendation behind it.

See [leg ulcer](../leg-ulcer/).
