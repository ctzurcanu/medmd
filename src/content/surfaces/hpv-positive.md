---
title: 'HPV test positive: what next?'
license: cc-by-4.0
diagram:
  summary: 'Type, cells, and who needs colposcopy.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Cervical dysplasia' }, { name: 'HPV infection' }]
  specialties: [Gynaecology]
  systems: [Reproductive system]
  stages: [Diagnosis, Treatment]
  patients: [Women]
  boxes:
    start: [scc-colpo-2023/ref]
    risk: [scc-colpo-2023/t16, scc-colpo-2023/hi, scc-colpo-2023/imm]
    wait: [scc-colpo-2023/lo]
    still: [scc-colpo-2023/lo]
    back: none
    col: [scc-colpo-2023/t16, scc-colpo-2023/hi]
    hs: [scc-colpo-2023/ex, scc-colpo-2023/dis]
    out: [scc-colpo-2023/dis]
    young: [scc-colpo-2023/cin2]
    watch: [scc-colpo-2023/cin2]
    rem: [scc-colpo-2023/ex]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'HPV test positive: what next?' }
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
  start["HPV test positive: type<br/>and cells of the cervix"] --> risk{"Type 16 or 18, clearly changed<br/>cells, or weak immune system?"}
  risk -->|no| wait["Test again after<br/>12 and 24 months"]
  wait --> still{"Still<br/>positive?"}
  still -->|no| back["Normal<br/>screening"]
  still -->|yes| col["Colposcopy<br/>with biopsy"]
  risk -->|yes| col
  col --> hs{"High-grade<br/>change?"}
  hs -->|no| out["HPV test in<br/>12 months"]
  hs -->|yes| young{"CIN2, and children<br/>still wanted?"}
  young -->|yes| watch["May watch: colposcopy<br/>every 6 months"]
  young -->|no| rem["Remove<br/>the area"]
```

Point at a box to see the recommendation behind it.

A positive test is common and is not cancer. For screening see [cervical cancer screening](../cervical-cancer-screening/).
