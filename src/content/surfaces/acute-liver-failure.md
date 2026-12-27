---
title: 'Acute liver failure'
license: za-ndoh
diagram:
  summary: 'Recognise it and refer early.'
  topic: Digestive system
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Acute liver failure' }]
  specialties: [Hepatology, Emergency medicine, Intensive care]
  systems: [Digestive system, Nervous system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [za-gut/f1]
    def: [za-gut/f1]
    oth: [za-gut/f1]
    stop: [za-gut/f2]
    lac: [za-gut/f3]
    pr: [za-gut/f3]
    pl: [za-gut/f3]
    abx: [za-gut/f3]
    ref: [za-gut/f4]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Acute liver failure' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: liver, label: Liver, latin: 'hepar', select: ['ZA:Liver'], view: front }
links:
  - { from: 'box:start', to: liver, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Severe new liver injury"] --> def{"Confusion and<br/>INR 1.5 or more?"}
  def -->|no| oth["Watch INR and<br/>alertness daily"]
  def -->|yes| stop["Stop harmful medicines; check<br/>sugar, salts, bleeding, infection"]
  stop --> lac["Lactulose"]
  lac --> pr{"Problem?"}
  pr -->|bleeding| pl["Plasma"]
  pr -->|infection| abx["Antibiotics"]
  pr -->|none| ref["Refer now"]
  pl --> ref
  abx --> ref
```

Point at a box to see the recommendation behind it.

For the most common treatable cause see [paracetamol overdose](../paracetamol-overdose/).
