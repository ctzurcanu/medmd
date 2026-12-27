---
title: 'Stomach cancer'
license: nci-text
diagram:
  summary: 'Endoscope, surgery or medicines.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Stomach cancer' }]
  specialties: [Oncology, Surgery, Gastroenterology]
  systems: [Digestive system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [nci-stomach/a]
    spr: [nci-stomach/d, nci-stomach/e]
    small: [nci-stomach/a]
    endo: [nci-stomach/a]
    surg: [nci-stomach/b]
    chem: [nci-stomach/c]
    her: [nci-stomach/d, nci-stomach/e]
    pos: [nci-stomach/e]
    neg: [nci-stomach/d]
    rel: [nci-stomach/f]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Stomach cancer' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: stomach, label: Stomach, latin: 'gaster', select: ['ZA:Stomach'] }
links:
  - { from: 'box:start', to: stomach, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Stomach cancer:<br/>CT, HER2 test"] --> spr{"Spread, or cannot<br/>be removed?"}
  spr -->|no| small{"Up to 2 cm, only in the lining,<br/>no ulcer?"}
  small -->|yes| endo["Removal through<br/>the endoscope"]
  small -->|no| surg["Remove part or all of the<br/>stomach with nodes"]
  surg --> chem["Chemotherapy before<br/>and/or after"]
  spr -->|yes| her{"HER2?"}
  her -->|positive| pos["Trastuzumab, pembrolizumab<br/>and chemotherapy"]
  her -->|negative| neg["Chemotherapy, with nivolumab<br/>or zolbetuximab in some"]
  pos --> rel["Blocked: stent<br/>or radiation"]
  neg --> rel
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient. Look for [Helicobacter pylori](../helicobacter-pylori/) too.
