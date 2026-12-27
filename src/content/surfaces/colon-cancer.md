---
title: 'Colon cancer'
license: nci-text
diagram:
  summary: 'From a polyp to spread in the liver.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Colon cancer' }]
  specialties: [Oncology, Surgery]
  systems: [Digestive system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [nci-colon/a]
    st: [nci-colon/a, nci-colon/b, nci-colon/c, nci-colon/d]
    z: [nci-colon/a]
    i: [nci-colon/b]
    n: [nci-colon/c]
    ch: [nci-colon/c]
    gen: [nci-colon/e]
    liv: [nci-colon/d, nci-colon/f]
    cut: [nci-colon/d]
    med: [nci-colon/d, nci-colon/e]
    abl: [nci-colon/f]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Colon cancer' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: large-intestine, label: Large intestine, latin: 'intestinum crassum', select: ['HA:large-intestine'], view: front }
links:
  - { from: 'box:start', to: large-intestine, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Colon cancer:<br/>CT, staging"] --> st{"How far?"}
  st -->|in the lining| z["Remove the<br/>polyp"]
  st -->|in the wall| i["Remove part of<br/>the colon"]
  st -->|lymph nodes| n["Remove part of<br/>the colon"]
  n --> ch["Chemotherapy<br/>afterwards"]
  st -->|other organs| gen["Test genes: BRAF,<br/>mismatch repair"]
  gen --> liv{"Can the spread<br/>be removed?"}
  liv -->|yes| cut["Surgery, with<br/>chemotherapy"]
  liv -->|no| med["Chemotherapy, targeted or<br/>immunotherapy"]
  med --> abl["Liver only: ask again after<br/>chemotherapy"]
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient. Immunotherapy is for tumours with a repair defect (general knowledge). See [screening](../colorectal-cancer-screening/) and [Lynch syndrome](../lynch-syndrome/).
