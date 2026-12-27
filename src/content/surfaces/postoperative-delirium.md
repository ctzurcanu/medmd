---
title: 'Delirium after surgery'
license: cc-by-4.0
diagram:
  summary: 'Who is at risk, prevention without drugs, and treatment.'
  topic: Brain and nerves
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Delirium' }]
  specialties: [Anaesthesia, Surgery, Geriatrics]
  systems: [Nervous system]
  stages: [Prevention, Treatment]
  patients: [Adults]
  boxes:
    start: [esaic-delirium-2024/risk]
    prev: [esaic-delirium-2024/non, esaic-delirium-2024/share]
    intra: [esaic-delirium-2024/eeg, esaic-delirium-2024/nodrug]
    del: none
    go: [esaic-delirium-2024/non]
    non: [esaic-delirium-2024/non]
    ok: none
    drug: [esaic-delirium-2024/hal, esaic-delirium-2024/dex]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Delirium after surgery' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: brain, label: Brain, latin: 'encephalon', select: ['ZA:collection:Brain'], view: side }
links:
  - { from: 'box:del', to: brain, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Before surgery: age, illness,<br/>memory test"] --> prev["At risk: several non-drug measures,<br/>known to the whole team"]
  prev --> intra["During: EEG guidance may help;<br/>no preventive drug"]
  intra --> del{"Delirium?"}
  del -->|no| go["Keep up the measures"]
  del -->|yes| non["Find causes; non-drug<br/>measures"]
  non --> ok{"Enough?"}
  ok -->|no| drug["Low-dose haloperidol; after heart<br/>surgery dexmedetomidine"]
  ok -->|yes| go
```

Point at a box to see the recommendation behind it.

Such measures include help with orientation, quiet nights, early eating, early removal of catheters and getting up early.
