---
title: 'Cancer of the womb lining'
license: nci-text
diagram:
  summary: 'Stage and tissue type.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Endometrial cancer' }]
  specialties: [Oncology, Gynaecology]
  systems: [Reproductive system]
  stages: [Treatment]
  patients: [Women]
  boxes:
    start: [nci-endometrial/a]
    early: [nci-endometrial/b, nci-endometrial/c]
    op: [nci-endometrial/d, nci-endometrial/e]
    risk: [nci-endometrial/a]
    low: [nci-endometrial/b]
    hi: [nci-endometrial/c]
    adv: [nci-endometrial/d]
    no: [nci-endometrial/e]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Cancer of the womb lining' }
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
  start["Cancer of the womb lining,<br/>often found after bleeding"] --> early{"Only in the womb<br/>(stage I, II)?"}
  early -->|yes| risk{"High-risk<br/>tissue?"}
  risk -->|no| low["Surgery; radiation to the<br/>vagina in some"]
  risk -->|yes| hi["Surgery, chemotherapy, with<br/>or without radiation"]
  early -->|no| op{"Can be<br/>operated?"}
  op -->|yes| adv["Surgery, then chemotherapy<br/>or radiation"]
  op -->|no| no["Chemotherapy, radiation, hormone<br/>or immunotherapy"]
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient. Bleeding after the menopause always needs an examination (general knowledge).
