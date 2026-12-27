---
title: 'Suspected appendicitis: scores and imaging'
license: cc-by-4.0
diagram:
  summary: 'How the clinical risk decides who needs imaging for suspected acute appendicitis, and which.'
  topic: Digestive system
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Appendicitis' }]
  specialties: [Surgery, Emergency medicine, Radiology]
  systems: [Digestive system]
  stages: [Diagnosis]
  patients: [Adults, Children]
  boxes:
    start: none
    score: [wses-appendicitis-2020/1.2.1, wses-appendicitis-2020/1.4]
    risk: [wses-appendicitis-2020/1.2.1]
    low: [wses-appendicitis-2020/1.2.1]
    preg: [wses-appendicitis-2020/1.13]
    us: [wses-appendicitis-2020/1.10, wses-appendicitis-2020/1.8]
    mri: [wses-appendicitis-2020/1.13]
    found: [wses-appendicitis-2020/1.10]
    ct: [wses-appendicitis-2020/1.11]
    high: [wses-appendicitis-2020/1.9]
    treat: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Suspected appendicitis: scores and imaging' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: appendix, label: Appendix, latin: 'appendix vermiformis', select: ['ZA:Vermiform appendix'], view: front, around: [skeletal, digestive] }
links:
  - { from: 'box:us', to: appendix, type: shown-on-body }
  - { from: 'box:ct', to: appendix, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Suspected<br/>acute appendicitis"] --> score["Clinical score:<br/>AIR or AAS"]
  score --> risk{"Risk of<br/>appendicitis?"}
  risk -->|low| low["Appendicitis<br/>can be excluded"]
  risk -->|intermediate| preg{"Pregnant?"}
  risk -->|"high, under 40"| high["CT scan may be skipped<br/>before laparoscopy"]
  preg -->|no| us["Ultrasound<br/>at the bedside first"]
  preg -->|yes| mri["Graded compression ultrasound,<br/>then MRI if inconclusive"]
  us --> found{"Appendicitis<br/>seen?"}
  found -->|no, still suspected| ct["Contrast-enhanced<br/>low-dose CT"]
  found -->|yes| treat(["Treating appendicitis"])
  mri --> treat
  ct --> treat
  high --> treat
  click treat "/diagrams/appendicitis-treatment"
```

Point at a box to see the recommendation behind it.

**In children**, the guideline suggests against a diagnosis from a clinical score alone. **Persistent pain** with normal tests calls for cross-sectional imaging before surgery.
