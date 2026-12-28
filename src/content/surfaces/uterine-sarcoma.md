---
title: 'Uterine sarcoma'
license: nci-text
diagram:
  summary: 'A rare cancer of the muscle of the womb.'
  topic: Cancer
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Uterine sarcoma' }]
  specialties: [Oncology, Gynaecology]
  systems: [Reproductive system]
  stages: [Treatment]
  patients: [Women]
  boxes:
    start: none
    warn: none
    stage: [nci-uterine-sarcoma/a, nci-uterine-sarcoma/b, nci-uterine-sarcoma/c]
    op: [nci-uterine-sarcoma/a]
    op3: [nci-uterine-sarcoma/b]
    far: [nci-uterine-sarcoma/c, nci-uterine-sarcoma/d]
    add: [nci-uterine-sarcoma/a, nci-uterine-sarcoma/b]
    fu: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Uterine sarcoma' }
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
  start["Bleeding after menopause, or a womb<br/>that grows quickly"] --> warn["MRI and biopsy; do not cut up<br/>a suspicious lump inside the belly"]
  warn --> stage{"How far?"}
  stage -->|"in the womb, stages I and II"| op["Remove womb, tubes<br/>and ovaries"]
  stage -->|"in the pelvis, stage III"| op3["Also remove all<br/>visible tumour"]
  stage -->|"distant, stage IV"| far["Chemotherapy, best in a study;<br/>radiation or hormones for relief"]
  op --> add["Decide on radiation<br/>or chemotherapy"]
  op3 --> add
  add --> fu["Regular checks,<br/>also of the lungs"]
  far --> fu
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient. First signs, the warning about cutting up the lump and the checks are general knowledge. See [cancer of the womb lining](../womb-cancer/).
