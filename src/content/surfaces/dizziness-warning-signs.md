---
title: 'Dizzy: when is it dangerous?'
license: cc-by-4.0
diagram:
  summary: 'Six questions before anything else.'
  topic: Skin and allergy
  anamnesis: Warning signs
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Vertigo' }, { name: 'Stroke' }]
  specialties: [Emergency medicine, Neurology, General practice]
  systems: [Nervous system]
  stages: [Diagnosis]
  patients: [Adults]
  boxes:
    ds_: [vertigo-2025/red]
    ear: [vertigo-2025/red]
    head_: [vertigo-2025/red]
    faint: [vertigo-2025/red]
    fev: [vertigo-2025/red]
    vom: [vertigo-2025/thi]
    b1: [vertigo-2025/thi]
    stroke: [vertigo-2025/stroke, vertigo-2025/red]
    start: none
    scan: none
    ecg: none
    men: none
    hist: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Dizzy: when is it dangerous?' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: brain, label: Brain, latin: 'encephalon', select: ['ZA:collection:Brain'], view: side }
links:
  - { from: 'box:stroke', to: brain, type: shown-on-body }
---

```mermaid
flowchart TD
  start["New, strong<br/>dizziness"] --> ds_{"Double vision, slurred, cannot swallow,<br/>numb, clumsy, cannot sit?"}
  ds_ -->|yes| stroke["Stroke unit<br/>now"]
  ds_ -->|no| ear{"One ear suddenly deaf, or start<br/>in seconds with vessel risks?"}
  ear -->|yes| stroke
  ear -->|no| head_{"New headache<br/>or neck pain?"}
  head_ -->|yes| scan["Emergency: scan of the<br/>brain and neck vessels"]
  head_ -->|no| faint{"Fainted?"}
  faint -->|yes| ecg["Emergency: ECG, brain scan,<br/>medicines"]
  faint -->|no| fev{"Fever?"}
  fev -->|yes| men["Emergency: infection<br/>of the brain?"]
  fev -->|no| vom{"Vomiting for days,<br/>hardly eating?"}
  vom -->|yes| b1["Vitamin B1 at once,<br/>in high dose"]
  vom -->|no| hist["Take the<br/>full history"]
  click hist "/diagrams/dizziness-history"
```

Point at a box to see the recommendation behind it.


