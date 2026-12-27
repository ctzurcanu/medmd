---
title: 'Molar pregnancy'
license: nci-text
diagram:
  summary: 'Emptying the womb, then following hCG.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Hydatidiform mole' }, { name: 'Gestational trophoblastic neoplasia' }]
  specialties: [Gynaecology, Oncology]
  systems: [Reproductive system]
  stages: [Treatment, Follow-up]
  patients: [Women]
  boxes:
    start: [nci-gtd/a]
    wk: [nci-gtd/b]
    fall: [nci-gtd/b, nci-gtd/c]
    mon: [nci-gtd/b]
    rare: [nci-gtd/f]
    hys: [nci-gtd/f]
    risk: [nci-gtd/c]
    lo: [nci-gtd/d]
    hi: [nci-gtd/e]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Molar pregnancy' }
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
  start["Molar pregnancy: empty the<br/>womb by suction"] --> wk["hCG every<br/>week"]
  wk --> fall{"Falls to<br/>normal?"}
  fall -->|yes| mon["Monthly for up to 6 months,<br/>no new pregnancy yet"]
  fall -->|no| rare{"Tumour of the<br/>placental site?"}
  rare -->|yes| hys["Remove the womb;<br/>chemotherapy if spread"]
  rare -->|no| risk{"High risk<br/>score?"}
  risk -->|no| lo["One medicine until hCG is<br/>normal, and 3 weeks more"]
  risk -->|yes| hi["Combination<br/>chemotherapy"]
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient. See also [miscarriage](../miscarriage/).
