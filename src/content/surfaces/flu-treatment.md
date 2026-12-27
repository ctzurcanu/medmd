---
title: 'Flu: antiviral treatment'
license: cdc-public-domain
diagram:
  summary: 'Who needs it, and which drug.'
  topic: Lungs and breathing
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Influenza' }]
  specialties: [Infectious diseases, General practice, Emergency medicine]
  systems: [Respiratory system]
  stages: [Treatment]
  patients: [Adults, Children, Pregnant women]
  boxes:
    start: [cdc-flu-2026/who]
    hos: [cdc-flu-2026/who]
    os: [cdc-flu-2026/hos, cdc-flu-2026/os]
    risk: [cdc-flu-2026/who]
    early: [cdc-flu-2026/low]
    no: [cdc-flu-2026/low]
    preg: [cdc-flu-2026/preg]
    osp: [cdc-flu-2026/preg, cdc-flu-2026/os]
    any: [cdc-flu-2026/os, cdc-flu-2026/alt, cdc-flu-2026/kid]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Flu: antiviral treatment' }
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
  start["Suspected or<br/>confirmed flu"] --> hos{"In hospital, or severe<br/>or worsening?"}
  hos -->|yes| os["Oseltamivir at once,<br/>also after 48 hours"]
  hos -->|no| risk{"Higher risk of<br/>complications?"}
  risk -->|no| early{"Ill for under 2 days<br/>and wants treatment?"}
  early -->|no| no["Rest and fluids"]
  early -->|yes| preg{"Pregnant?"}
  risk -->|yes| preg
  preg -->|yes| osp["Oseltamivir<br/>for 5 days"]
  preg -->|no| any["Oseltamivir 5 days, or baloxavir<br/>one dose"]
```

Point at a box to see the recommendation behind it.

Do not wait for a test result. In critically ill people a trial found no benefit from oseltamivir and a possible harm; CDC says it is still reviewing this. After contact with flu see [contact with flu](../flu-contact/).
