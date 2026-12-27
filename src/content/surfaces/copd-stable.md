---
title: 'Stable COPD'
license: cc-by-nc-sa-4.0
diagram:
  summary: 'Inhalers step by step, rehabilitation and add-on treatment.'
  topic: Lungs and breathing
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Chronic obstructive pulmonary disease' }]
  specialties: [Respiratory medicine, General practice]
  systems: [Respiratory system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [sts-copd-2024/reha]
    sym: [sts-copd-2024/dual]
    mono: none
    dual: [sts-copd-2024/dual]
    ex: [sts-copd-2024/triple]
    eos: [sts-copd-2024/eos]
    keep: [sts-copd-2024/eos]
    tri: [sts-copd-2024/triple]
    more: [sts-copd-2024/pde, sts-copd-2024/azi]
    add: [sts-copd-2024/pde, sts-copd-2024/azi, sts-copd-2024/muc]
    ok: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Stable COPD' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: lungs, label: Lungs, latin: 'pulmones', select: ['TA98PULMONARY:male:whole'], view: front }
links:
  - { from: 'box:start', to: lungs, type: shown-on-body }
---

```mermaid
flowchart TD
  start["COPD confirmed; no smoking,<br/>pulmonary rehabilitation"] --> sym{"Symptoms or<br/>exacerbations?"}
  sym -->|few| mono["One long-acting<br/>bronchodilator"]
  sym -->|more| dual["LAMA and LABA<br/>together"]
  dual --> ex{"2 exacerbations, or<br/>1 admission, in a year?"}
  ex -->|no| ok["Continue"]
  ex -->|yes| eos{"Eosinophils low?"}
  eos -->|yes| keep["Stay on LAMA<br/>and LABA"]
  eos -->|no| tri["Add an inhaled steroid:<br/>triple therapy"]
  keep --> more{"Still<br/>exacerbations?"}
  tri --> more
  more -->|yes| add["Consider azithromycin or a<br/>PDE4 inhibitor"]
```

Point at a box to see the recommendation behind it.

Long-term oxygen is for severe low oxygen at rest, not for a drop during exercise only.
