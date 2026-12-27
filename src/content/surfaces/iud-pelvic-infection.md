---
title: 'Pelvic infection with an IUD in place'
license: cdc-public-domain
diagram:
  summary: 'The IUD can usually stay.'
  topic: Sexual health
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Contraception' }, { name: 'Pelvic inflammatory disease' }]
  specialties: [Gynaecology, General practice]
  systems: [Reproductive system]
  stages: [Treatment]
  patients: [Women]
  boxes:
    start: [cdc-spr-iud-2024/pid]
    abx: [cdc-spr-iud-2024/pid]
    want: [cdc-spr-iud-2024/want]
    out: [cdc-spr-iud-2024/want]
    rev: [cdc-spr-iud-2024/r]
    stay: [cdc-spr-iud-2024/pid]
    cons: [cdc-spr-iud-2024/r]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Pelvic infection with an IUD in place' }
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
  start["Pelvic infection<br/>with an IUD"] --> abx["Start antibiotics"]
  abx --> want{"Wants it out?"}
  want -->|yes| out["Remove it; offer<br/>another method"]
  want -->|no| rev{"Better after<br/>48–72 hours?"}
  rev -->|yes| stay["The IUD stays"]
  rev -->|no| cons["Continue antibiotics;<br/>consider removal"]
```

Point at a box to see the recommendation behind it.

The antibiotics are in [pelvic inflammatory disease](../pelvic-inflammatory-disease/).
