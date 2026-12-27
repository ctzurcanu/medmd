---
title: 'Menopause symptoms'
license: cc-by-nc-4.0
diagram:
  summary: 'Who can have hormones, and in what form.'
  topic: Hormones
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Menopause' }]
  specialties: [Gynaecology, General practice]
  systems: [Reproductive system, Endocrine system]
  stages: [Treatment]
  patients: [Women]
  boxes:
    start: none
    sy: [ksm-mht-2020/vms, ksm-mht-2020/gsm]
    loc: [ksm-mht-2020/gsm]
    ci: [ksm-mht-2020/ci]
    oth: none
    age: [ksm-mht-2020/ten]
    dis: [ksm-mht-2020/ten]
    risk: [ksm-mht-2020/skin]
    tds: [ksm-mht-2020/skin]
    po: [ksm-mht-2020/vms]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Menopause symptoms' }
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
  start["Menopause with<br/>symptoms"] --> sy{"Main problem?"}
  sy -->|dryness only| loc["Moisturiser; oestrogen<br/>in the vagina"]
  sy -->|hot flushes| ci{"Breast cancer, clots, stroke<br/>or unexplained bleeding?"}
  ci -->|yes| oth["Treatment without<br/>hormones"]
  ci -->|no| age{"Under 60 or within<br/>10 years?"}
  age -->|no| dis["Usually do not start;<br/>specialist"]
  age -->|yes| risk{"Diabetes, high blood pressure<br/>or clot risk?"}
  risk -->|yes| tds["Oestrogen through<br/>the skin"]
  risk -->|no| po["Tablet or patch"]
```

Point at a box to see the recommendation behind it.

With a womb, a progestogen is added to protect it. That and the list of reasons against hormones are general knowledge. For bleeding see [bleeding on hormone therapy](../bleeding-on-hrt/).
