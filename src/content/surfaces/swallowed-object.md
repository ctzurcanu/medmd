---
title: 'Something stuck in the oesophagus'
license: cc-by-4.0
diagram:
  summary: 'How fast endoscopy is needed.'
  topic: Digestive system
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Foreign body' }]
  specialties: [Emergency medicine, Gastroenterology]
  systems: [Digestive system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [wses-oesophagus-2019/ct]
    st: [wses-oesophagus-2019/pass]
    w: [wses-oesophagus-2019/pass]
    dan: [wses-oesophagus-2019/now]
    h2: [wses-oesophagus-2019/now]
    h24: [wses-oesophagus-2019/day]
    fo: [wses-oesophagus-2019/bol]
    bx: [wses-oesophagus-2019/look]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Something stuck in the oesophagus' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: gullet, label: Gullet, latin: 'oesophagus', select: ['ZA:Oesophagus'] }
      - { id: stomach, label: Stomach, latin: 'gaster', select: ['ZA:Stomach'] }
links:
  - { from: 'box:st', to: gullet, type: shown-on-body }
  - { from: 'box:w', to: stomach, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Swallowed object or<br/>stuck food"] --> st{"Stuck in the<br/>oesophagus?"}
  st -->|no| w["Most pass<br/>by themselves"]
  st -->|yes| dan{"Battery, magnet, sharp, or<br/>cannot swallow saliva?"}
  dan -->|yes| h2["Endoscopy within<br/>2–6 hours"]
  dan -->|no| h24["Endoscopy within<br/>24 hours"]
  h2 --> fo["Food: push gently, or<br/>take it out"]
  h24 --> fo
  fo --> bx["Take biopsies: a disease<br/>is often behind it"]
```

Point at a box to see the recommendation behind it.

No barium swallow: it delays and can get into the lungs. Magnets and batteries past the oesophagus also need advice.
