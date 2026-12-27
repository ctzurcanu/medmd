---
title: 'Frostbite'
license: cc-by-4.0
diagram:
  summary: 'Thaw once, and fast.'
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Frostbite' }]
  specialties: [Emergency medicine, Surgery]
  systems: [Skin, Cardiovascular system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: none
    hyp: [wms-2025/hypo]
    warm1: [wms-2025/hypo]
    again: [wms-2025/refr]
    pad: [wms-2025/refr]
    thaw: none
    look: none
    sup: none
    deep: [wms-2025/ilo, wms-2025/tpa, wms-2025/hep]
    wait: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Frostbite' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Skin white, hard,<br/>numb from cold"] --> hyp{"Very cold body, drowsy,<br/>not shivering?"}
  hyp -->|yes| warm1["Hypothermia<br/>first"]
  hyp -->|no| again{"Could it freeze<br/>again on the way?"}
  again -->|yes| pad["Keep dry, padded and frozen;<br/>do not rub"]
  again -->|no| thaw["Water bath of 37–39 °C for about 30 minutes;<br/>ibuprofen, strong pain relief"]
  pad --> thaw
  thaw --> look{"After thawing: grey, blue,<br/>or blood blisters?"}
  look -->|no| sup["Dry dressing, raise it;<br/>check next day"]
  look -->|yes| deep["Hospital now: iloprost within 72 hours,<br/>or clot-dissolving within 24 hours"]
  deep --> wait["Do not amputate early:<br/>wait weeks to months"]
```

Point at a box to see the recommendation behind it.

How to thaw, not rubbing, the blisters and waiting with amputation are general knowledge; the source is a review of the guidelines, not the guidelines themselves.
