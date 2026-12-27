---
title: 'Rectal cancer'
license: nci-text
diagram:
  summary: 'Treatment before surgery, and when surgery can wait.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Rectal cancer' }]
  specialties: [Oncology, Surgery]
  systems: [Digestive system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [nci-rectal/a]
    st: [nci-rectal/a, nci-rectal/b, nci-rectal/c, nci-rectal/f]
    e1: [nci-rectal/a, nci-rectal/b]
    def: [nci-rectal/d]
    dos: [nci-rectal/d]
    pre: [nci-rectal/c]
    gone: [nci-rectal/e]
    w: [nci-rectal/e]
    op: [nci-rectal/c]
    iv: [nci-rectal/f]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Rectal cancer' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Rectal cancer:<br/>MRI and CT"] --> st{"Stage?"}
  st -->|0 or I| e1["Local excision<br/>or surgery"]
  st -->|II or III| def{"Repair gene<br/>defect?"}
  def -->|yes| dos["Dostarlimab"]
  def -->|no| pre["Radiation and/or<br/>chemotherapy first"]
  pre --> gone{"No tumour<br/>left?"}
  gone -->|yes| w["Close surveillance<br/>possible"]
  gone -->|no| op["Surgery"]
  w -->|comes back| op
  dos --> gone
  st -->|IV| iv["Medicines, surgery where<br/>possible, relief"]
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient. That surveillance is for people without tumour left after treatment is general knowledge.
