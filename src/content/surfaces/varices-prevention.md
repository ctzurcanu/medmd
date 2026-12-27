---
title: 'Cirrhosis: preventing variceal bleeding'
license: cc-by-nc-3.0
diagram:
  summary: 'Endoscopy at diagnosis, then by the size of the varices.'
  topic: Digestive system
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Oesophageal varices' }, { name: 'Cirrhosis' }]
  specialties: [Hepatology, Gastroenterology]
  systems: [Digestive system]
  stages: [Prevention, Follow-up]
  patients: [Adults]
  boxes:
    start: [kasl-varices-2019/scr]
    size: none
    none: [kasl-varices-2019/none, kasl-varices-2019/surv]
    large: [kasl-varices-2019/large]
    risk: none
    fu: [kasl-varices-2019/surv]
    bb: [kasl-varices-2019/small]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Cirrhosis: preventing variceal bleeding' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: gullet, label: Gullet, latin: 'oesophagus', select: ['ZA:Oesophagus'] }
      - { id: liver, label: Liver, latin: 'hepar', select: ['ZA:Liver'], view: front }
links:
  - { from: 'box:large', to: gullet, type: shown-on-body }
  - { from: 'box:bb', to: gullet, type: shown-on-body }
  - { from: 'box:start', to: liver, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Cirrhosis diagnosed:<br/>endoscopy"] --> size{"Varices?"}
  size -->|none| none["Treat the liver disease;<br/>no beta-blocker for this"]
  size -->|small| risk{"Decompensated or<br/>red signs?"}
  size -->|large| large["Beta-blocker, carvedilol or<br/>band ligation"]
  risk -->|yes| bb["Consider propranolol<br/>or nadolol"]
  risk -->|no| fu
  none --> fu["Repeat endoscopy: every 2 to 3 years,<br/>or 1 to 2 years if<br/>decompensated"]
```

Point at a box to see the recommendation behind it.

If bleeding starts, see [variceal bleeding](../variceal-bleeding/).
