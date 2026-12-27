---
title: 'Diarrhoea from C. difficile'
license: cdc-public-domain
diagram:
  summary: 'Test, isolate, stop antibiotics, treat.'
  topic: Digestive system
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Clostridioides difficile infection' }]
  specialties: [Infectious diseases, Internal medicine]
  systems: [Digestive system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [cdc-cdiff-2026/test]
    lax: [cdc-cdiff-2026/test]
    w: [cdc-cdiff-2026/test]
    iso: [cdc-cdiff-2026/test, cdc-cdiff-2026/ic]
    res: [cdc-cdiff-2026/test, cdc-cdiff-2026/col]
    oth: none
    abx: [cdc-cdiff-2026/stop]
    tx: [cdc-cdiff-2026/tx]
    done: [cdc-cdiff-2026/col]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Diarrhoea from C. difficile' }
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
  start["3 or more loose stools<br/>in 24 hours"] --> lax{"Explained by<br/>a laxative?"}
  lax -->|yes| w["Stop it and watch"]
  lax -->|no| iso["Isolate, gloves and gown;<br/>send a test"]
  iso --> res{"Positive?"}
  res -->|no| oth["Other causes"]
  res -->|yes| abx["Stop or change<br/>other antibiotics"]
  abx --> tx["Vancomycin by mouth or<br/>fidaxomicin, about 10 days"]
  tx --> done["Better: no repeat test"]
```

Point at a box to see the recommendation behind it.

Hand gel does not kill the spores, and washing may not remove all of them, so gloves matter.
