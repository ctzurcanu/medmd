---
title: 'Irregular bleeding on contraception'
license: cdc-public-domain
diagram:
  summary: 'Treatment by method, if treatment is wanted.'
  topic: Sexual health
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Contraception' }, { name: 'Abnormal uterine bleeding' }]
  specialties: [Gynaecology, General practice]
  systems: [Reproductive system]
  stages: [Treatment]
  patients: [Women]
  boxes:
    start: [cdc-spr-bleed-2024/cause]
    goal: [cdc-spr-bleed-2024/goal]
    re: [cdc-spr-bleed-2024/goal]
    sw: [cdc-spr-bleed-2024/stop]
    m: [cdc-spr-bleed-2024/cu, cdc-spr-bleed-2024/lng, cdc-spr-bleed-2024/imp, cdc-spr-bleed-2024/inj]
    cu: [cdc-spr-bleed-2024/cu]
    lng: [cdc-spr-bleed-2024/lng]
    imp: [cdc-spr-bleed-2024/imp]
    inj: [cdc-spr-bleed-2024/inj]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Irregular bleeding on contraception' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: uterus, label: Uterus, latin: 'uterus', select: ['TA98FEMALE:A09.1.03.001'], view: front }
links:
  - { from: 'box:start', to: uterus, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Irregular bleeding: look for<br/>a cause if indicated"] --> goal{"What does the<br/>patient want?"}
  goal -->|keep it| re["Reassure"]
  goal -->|another method| sw["Stop and<br/>start another"]
  goal -->|treatment| m{"Which method?"}
  m -->|copper IUD| cu["Anti-inflammatory<br/>5–7 days"]
  m -->|hormonal IUD| lng["No treatment known<br/>to help"]
  m -->|implant| imp["Anti-inflammatory, tamoxifen,<br/>combined pill or<br/>tranexamic acid"]
  m -->|injection| inj["Anti-inflammatory; combined pill<br/>or oestrogen if heavy"]
```

Point at a box to see the recommendation behind it.

Bleeding on hormone therapy after the menopause is a [different question](../bleeding-on-hrt/).
