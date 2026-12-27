---
title: 'Enzymes for a weak pancreas'
license: cc-by-nc-4.0
diagram:
  summary: 'Test, dose and what to do when it fails.'
  topic: Digestive system
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Pancreatic exocrine insufficiency' }]
  specialties: [Gastroenterology]
  systems: [Digestive system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: none
    fel: [psgbi-pei-2021/fel]
    oth: none
    dose: [psgbi-pei-2021/dose]
    ok: [psgbi-pei-2021/ppi]
    go: none
    up: [psgbi-pei-2021/ppi]
    ppi: [psgbi-pei-2021/ppi]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Enzymes for a weak pancreas' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: pancreas, label: Pancreas, latin: 'pancreas', select: ['ZA:Pancreas'], view: front }
links:
  - { from: 'box:start', to: pancreas, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Fatty stools, bloating or weight loss<br/>with pancreas disease"] --> fel{"Faecal elastase<br/>low?"}
  fel -->|no| oth["Another cause"]
  fel -->|yes| dose["Enzymes: 50,000 units with<br/>meals, 25,000 with snacks"]
  dose --> ok{"Better?"}
  ok -->|yes| go["Continue; check<br/>vitamins"]
  ok -->|no| up["Taken through the whole meal?<br/>Higher dose"]
  up -->|still not| ppi["Add an acid blocker, then<br/>another product"]
```

Point at a box to see the recommendation behind it.

Watery stools can make the test falsely low.
