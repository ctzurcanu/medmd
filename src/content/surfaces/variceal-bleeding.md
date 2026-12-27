---
title: 'Variceal bleeding'
license: cc-by-nc-3.0
diagram:
  summary: 'Drugs at once, endoscopy, and what to do if it does not stop.'
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Variceal bleeding' }, { name: 'Cirrhosis' }]
  specialties: [Hepatology, Gastroenterology, Emergency medicine]
  systems: [Digestive system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [kasl-varices-2019/res]
    drug: [kasl-varices-2019/vaso, kasl-varices-2019/abx]
    site: none
    evl: [kasl-varices-2019/evl]
    gv: [kasl-varices-2019/gv]
    ok: none
    tips: [kasl-varices-2019/tips]
    sec: [kasl-varices-2019/sec]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Variceal bleeding' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: gullet, label: Gullet, latin: 'oesophagus', select: ['ZA:Oesophagus'] }
      - { id: stomach, label: Stomach, latin: 'gaster', select: ['ZA:Stomach'] }
      - { id: liver, label: Liver, latin: 'hepar', select: ['ZA:Liver'], view: front }
links:
  - { from: 'box:evl', to: gullet, type: shown-on-body }
  - { from: 'box:gv', to: stomach, type: shown-on-body }
  - { from: 'box:tips', to: liver, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Cirrhosis and bleeding:<br/>resuscitate, haemoglobin<br/>7 to 9 g/dl"] --> drug["Vasoactive drug at once<br/>+ antibiotics"]
  drug --> site{"Endoscopy:<br/>where?"}
  site -->|oesophagus| evl["Band ligation"]
  site -->|fundus of stomach| gv["Endoscopic obturation;<br/>or BRTO, PARTO, TIPS"]
  evl --> ok{"Bleeding<br/>controlled?"}
  gv --> ok
  ok -->|no| tips["Rescue TIPS; balloon only<br/>as a bridge"]
  ok -->|yes| sec["Prevent the next bleed: after oesophageal<br/>varices, ligation + beta-blocker"]
```

Point at a box to see the recommendation behind it.

Early TIPS may be considered when the risk of rebleeding is high.
