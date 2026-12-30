---
title: "Clues to hidden injuries after chest trauma"
license: us-government-work
diagram:
  summary: "Match findings to suspected injury of the oesophagus, airway or diaphragm."
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Oesophageal perforation" }, { name: "Tracheobronchial injury" }, { name: "Diaphragmatic injury" }]
  specialties: [Emergency medicine, Cardiothoracic surgery]
  systems: [Respiratory system, Digestive system]
  stages: [Diagnosis]
  patients: [Adults]
  boxes:
    start: [jts-chest-trauma-2018/p7-oesophagus, jts-chest-trauma-2018/p7-bronchoscopy, jts-chest-trauma-2018/p7-diaphragm]
    sign: [jts-chest-trauma-2018/p7-oesophagus, jts-chest-trauma-2018/p7-bronchoscopy, jts-chest-trauma-2018/p7-diaphragm]
    oesophagus: [jts-chest-trauma-2018/p7-oesophagus]
    airway: [jts-chest-trauma-2018/p7-bronchoscopy]
    diaphragm: [jts-chest-trauma-2018/p7-diaphragm]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Clues to hidden injuries after chest trauma" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: gullet, label: Gullet, select: ['ZA:Oesophagus'], view: front }
links:
  - { from: 'box:oesophagus', to: gullet, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Chest trauma after<br/>immediate stabilisation"] --> sign{"Which finding?"}
  sign -->|digestive contents in drain| oesophagus["Suspect oesophageal injury<br/>Endoscopy, contrast study or CT"]
  sign -->|large air leak| airway["Consider airway injury<br/>Bronchoscopy if suspected"]
  sign -->|bowel in chest| diaphragm["Suspect diaphragmatic tear<br/>Small defects may be hidden"]
```

Point at a box to see its supporting recommendation.

Several injuries can coexist. A large air leak is a clue to airway disruption, and bronchoscopy can establish the site and severity.
