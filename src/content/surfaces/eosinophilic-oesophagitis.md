---
title: 'Eosinophilic oesophagitis'
license: cc-by-nc-4.0
diagram:
  summary: 'When food gets stuck.'
  topic: Digestive system
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Eosinophilic oesophagitis' }]
  specialties: [Gastroenterology, Allergology]
  systems: [Digestive system]
  stages: [Diagnosis, Treatment]
  patients: [Adults, Children]
  boxes:
    start: [bsg-eoe-2022/think]
    stuck: [bsg-eoe-2022/bolus]
    end1: [bsg-eoe-2022/bolus]
    bio: [bsg-eoe-2022/biop]
    num: [bsg-eoe-2022/num]
    oth: none
    tr: [bsg-eoe-2022/ppi, bsg-eoe-2022/ster, bsg-eoe-2022/diet]
    again: [bsg-eoe-2022/again]
    heal: [bsg-eoe-2022/again]
    on: [bsg-eoe-2022/ster]
    ch: [bsg-eoe-2022/ster, bsg-eoe-2022/diet]
    nar: [bsg-eoe-2022/dil]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Eosinophilic oesophagitis' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: gullet, label: Gullet, latin: 'oesophagus', select: ['ZA:Oesophagus'] }
links:
  - { from: 'box:start', to: gullet, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Trouble swallowing dry food,<br/>often with allergies"] --> stuck{"Food stuck<br/>now?"}
  stuck -->|yes| end1["Urgent endoscopy, with<br/>biopsies"]
  stuck -->|no| bio["Endoscopy with<br/>six biopsies"]
  end1 --> num{"15 or more<br/>eosinophils?"}
  bio --> num
  num -->|no| oth["Other cause,<br/>such as reflux"]
  num -->|yes| tr["Choose: acid blocker twice a day,<br/>swallowed steroid, or diet"]
  tr --> again["Endoscopy again after<br/>8–12 weeks"]
  again --> heal{"Healed?"}
  heal -->|yes| on["Go on with it"]
  heal -->|no| ch["Change to another<br/>of the three"]
  on --> nar["Narrow place:<br/>stretch it"]
```

Point at a box to see the recommendation behind it.

Steroid tablets for the whole body are not recommended.
