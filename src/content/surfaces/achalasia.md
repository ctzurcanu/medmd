---
title: 'Achalasia'
license: cc-by-nc-4.0
diagram:
  summary: 'Trouble swallowing with a clear endoscopy.'
  topic: Digestive system
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Achalasia' }]
  specialties: [Gastroenterology]
  systems: [Digestive system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [achalasia-2020/endo]
    man: [achalasia-2020/man]
    oth: none
    red: [achalasia-2020/can]
    ct: [achalasia-2020/can]
    fit: [achalasia-2020/tx, achalasia-2020/bot]
    tx: [achalasia-2020/tx, achalasia-2020/med]
    bot: [achalasia-2020/bot]
    rec: [achalasia-2020/rec]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Achalasia' }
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
  start["Trouble swallowing food and drink:<br/>endoscopy"] --> man{"Achalasia on<br/>manometry?"}
  man -->|no| oth["Another cause"]
  man -->|yes| red{"Over 55, short history,<br/>much weight loss?"}
  red -->|yes| ct["CT or ultrasound:<br/>hidden cancer?"]
  red -->|no| fit{"Fit for<br/>a procedure?"}
  ct -->|no cancer| fit
  fit -->|yes| tx["Balloon dilation, Heller<br/>operation or POEM"]
  fit -->|no| bot["Botulinum toxin"]
  tx -->|symptoms return| rec["Test again; another<br/>of the three"]
```

Point at a box to see the recommendation behind it.

The choice depends on age, type and the experience of the centre.
