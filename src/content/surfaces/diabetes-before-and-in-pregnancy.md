---
title: 'Diabetes before and during pregnancy'
license: cc-by-nc-4.0
diagram:
  summary: 'Plan, change medicines, aim for tight targets.'
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Diabetes' }, { name: 'Pregnancy' }]
  specialties: [Endocrinology, Obstetrics]
  systems: [Endocrine system, Reproductive system]
  stages: [Prevention, Treatment]
  patients: [Women, Pregnant women]
  boxes:
    start: [endo-pdm-2025/ask]
    wish: [endo-pdm-2025/ask]
    con: none
    prep: [endo-pdm-2025/glp]
    preg: none
    tar: [endo-pdm-2025/tar, endo-pdm-2025/cgm]
    ok: [endo-pdm-2025/tar]
    ins: [endo-pdm-2025/met]
    go: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Diabetes before and during pregnancy' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: pancreas, label: Pancreas, latin: 'pancreas', select: ['ZA:Pancreas'], view: front }
      - { id: uterus, label: Uterus, latin: 'uterus', select: ['TA98FEMALE:A09.1.03.001'], view: front }
links:
  - { from: 'box:start', to: pancreas, type: shown-on-body }
  - { from: 'box:preg', to: uterus, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Woman with diabetes:<br/>ask at every visit"] --> wish{"Wants a child?"}
  wish -->|no| con["Reliable<br/>contraception"]
  wish -->|yes| prep["Stop GLP-1 medicines; folic acid;<br/>good sugar first"]
  prep --> preg["Pregnant"]
  preg --> tar["Fasting under 5.3, one hour<br/>after food under 7.8 mmol/l"]
  tar --> ok{"Reached?"}
  ok -->|no| ins["More insulin; no routine<br/>metformin on top"]
  ok -->|yes| go["Continue; eye and<br/>kidney checks"]
```

Point at a box to see the recommendation behind it.

Folic acid, contraception and the checks of eyes and kidneys are general knowledge, not taken from the part that was read. For diabetes that begins in pregnancy see [gestational diabetes screening](../gestational-diabetes-screening/).
