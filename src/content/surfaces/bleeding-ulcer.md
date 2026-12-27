---
title: 'Bleeding peptic ulcer'
license: cc-by-4.0
diagram:
  summary: 'How soon the endoscopy is done, which ulcers are treated through it, and the medicines around it.'
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Peptic ulcer haemorrhage' }]
  specialties: [Surgery, Emergency medicine, Gastroenterology]
  systems: [Digestive system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: none
    resus: [wses-ulcer-2020/b-hb, wses-ulcer-2020/b-ppi]
    score: [wses-ulcer-2020/b-vlow, wses-ulcer-2020/b-low, wses-ulcer-2020/b-high]
    out: [wses-ulcer-2020/b-vlow]
    day: [wses-ulcer-2020/b-low]
    urgent: [wses-ulcer-2020/b-high]
    look: [wses-ulcer-2020/b-stop]
    treat: [wses-ulcer-2020/b-stop]
    inf: [wses-ulcer-2020/b-72]
    weeks: [wses-ulcer-2020/b-weeks]
    none: [wses-ulcer-2020/b-stop]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Bleeding peptic ulcer' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: stomach, label: Stomach, latin: 'gaster', select: ['ZA:Stomach'] }
      - { id: duodenum, label: Duodenum, latin: 'duodenum', select: ['ZA:Duodenum'], view: front, around: [skeletal, digestive] }
links:
  - { from: 'box:treat', to: stomach, type: shown-on-body }
  - { from: 'box:treat', to: duodenum, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Suspected<br/>bleeding ulcer"] --> resus["Haemoglobin above 7 g/dl;<br/>start a proton pump inhibitor"]
  resus --> score{"Risk on the<br/>Blatchford score"}
  score -->|very low| out["Endoscopy as<br/>an outpatient"]
  score -->|low| day["Endoscopy<br/>within 24 hours"]
  score -->|high| urgent["Endoscopy<br/>within 12 hours"]
  out --> look{"Spurting, oozing or<br/>a visible vessel?"}
  day --> look
  urgent --> look
  look -->|yes| treat["Stop the bleeding<br/>through the endoscope"]
  treat --> inf["High-dose infusion<br/>for 72 hours"]
  inf --> weeks["Proton pump inhibitor<br/>for 6 to 8 weeks"]
  look -->|no| none["This recommendation does<br/>not call for haemostasis"]
```

Point at a box to see the recommendation behind it.

These are Forrest classes 1a, 1b and 2a. After endoscopy, treatment without surgery remains the first line.
