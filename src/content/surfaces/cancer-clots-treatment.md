---
title: 'Blood clots in people with cancer'
license: cc-by-4.0
diagram:
  summary: 'Which anticoagulant, for how long.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Venous thromboembolism' }, { name: 'Cancer' }]
  specialties: [Oncology, Haematology]
  systems: [Cardiovascular system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [seom-vte-2023/tx]
    kid: [seom-vte-2023/ren]
    ren: [seom-vte-2023/ren]
    doac: [seom-vte-2023/gi, seom-vte-2023/int]
    lm: [seom-vte-2023/gi, seom-vte-2023/int]
    either: [seom-vte-2023/tx]
    plt: [seom-vte-2023/p50]
    rev: [seom-vte-2023/six]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Blood clots in people with cancer' }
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
  start["Deep vein thrombosis or embolism,<br/>also if found by chance"] --> kid{"eGFR below 30?"}
  kid -->|yes| ren["Heparin with a vitamin K antagonist,<br/>or adjusted LMWH"]
  kid -->|no| doac{"Stomach, bowel or urinary cancer with<br/>high bleeding risk, or<br/>interacting drugs?"}
  doac -->|yes| lm["LMWH preferred"]
  doac -->|no| either["DOAC or LMWH"]
  ren --> plt["Watch platelets: see the<br/>separate diagram"]
  lm --> plt
  either --> plt
  plt --> rev["At 6 months: weigh going on;<br/>review regularly"]
```

Point at a box to see the recommendation behind it.

Brain tumours are not in themselves a reason to avoid treatment. With few platelets, see [anticoagulants and low platelets](../cancer-clots-low-platelets/).
