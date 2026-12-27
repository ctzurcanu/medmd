---
title: 'Injured spleen'
license: cc-by-4.0
diagram:
  summary: 'When the spleen can be kept, when embolisation helps, and when it has to be operated on.'
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Splenic injury' }]
  specialties: [Surgery, Emergency medicine, Traumatology]
  systems: [Digestive system, Blood and immune]
  stages: [Diagnosis, Treatment, Follow-up]
  patients: [Adults]
  boxes:
    start: none
    fast: [wses-spleen-2017/fast]
    unst: [wses-spleen-2017/om, wses-spleen-2017/contra]
    op: [wses-spleen-2017/om]
    ct: [wses-spleen-2017/ct]
    blush: [wses-spleen-2017/ae, wses-spleen-2017/ae3]
    emb: [wses-spleen-2017/ae, wses-spleen-2017/ae3]
    watch: [wses-spleen-2017/nom, wses-spleen-2017/where]
    fail: [wses-spleen-2017/fail]
    sple: [wses-spleen-2017/fail]
    rest: [wses-spleen-2017/rest, wses-spleen-2017/act]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Injured spleen' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: spleen, label: Spleen, latin: 'splen', select: ['ZA:Spleen'], around: [skeletal, digestive] }
links:
  - { from: 'box:ct', to: spleen, type: shown-on-body }
  - { from: 'box:emb', to: spleen, type: shown-on-body }
  - { from: 'box:sple', to: spleen, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Suspected<br/>spleen injury"] --> fast["E-FAST ultrasound"]
  fast --> unst{"Unstable, peritonitis or<br/>injured bowel?"}
  unst -->|yes| op["Operate"]
  unst -->|no| ct["CT scan<br/>with contrast"]
  ct --> blush{"Arterial blush or<br/>severe injury?"}
  blush -->|yes| emb["Angiography and<br/>embolisation"]
  blush -->|no| watch["No surgery, with<br/>monitoring"]
  emb --> fail{"Still unstable<br/>or bleeding?"}
  watch --> fail
  fail -->|yes| sple["Splenectomy"]
  fail -->|no| rest["Rest 48 to 72 hours, then<br/>restricted activity"]
```

Point at a box to see the recommendation behind it.

**In stable children** a blush is not an absolute reason for embolisation or splenectomy. Moderate and severe injuries are watched only where monitoring, embolisation, an operating room and blood are at hand.
