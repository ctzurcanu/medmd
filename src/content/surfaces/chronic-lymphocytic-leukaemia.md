---
title: 'Chronic lymphocytic leukaemia'
license: nci-text
diagram:
  summary: 'Many people need no treatment for years.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Chronic lymphocytic leukaemia' }]
  specialties: [Oncology, Haematology]
  systems: [Blood, Immune system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [nci-cll/a]
    sym: [nci-cll/a, nci-cll/b]
    w: [nci-cll/b]
    ch: [nci-cll/c, nci-cll/e]
    btk: [nci-cll/c]
    ven: [nci-cll/c]
    back: [nci-cll/d]
    oth: [nci-cll/d]
    go: [nci-cll/b]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Chronic lymphocytic leukaemia' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Many lymphocytes in<br/>the blood"] --> sym{"Symptoms, low red cells or<br/>platelets, or fast progress?"}
  sym -->|no| w["Watch, no<br/>treatment"]
  w -->|changes| sym
  sym -->|yes| ch{"Choose<br/>together"}
  ch --> btk["BTK inhibitor,<br/>taken on and on"]
  ch --> ven["Venetoclax with an antibody,<br/>for a fixed time"]
  btk --> back{"Comes back?"}
  ven --> back
  back -->|yes| oth["Medicine of the<br/>other kind"]
  back -->|no| go["Follow-up"]
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient. How long each is taken is general knowledge.
