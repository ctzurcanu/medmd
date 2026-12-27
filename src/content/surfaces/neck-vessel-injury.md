---
title: 'Injury to neck arteries after an accident'
license: cc-by-4.0
diagram:
  summary: 'Who gets a scan and how a stroke is prevented.'
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Carotid artery injury' }, { name: 'Vertebral artery injury' }]
  specialties: [Emergency medicine, Surgery, Neurology]
  systems: [Cardiovascular system, Nervous system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [bcvi-2018/scr]
    den: [bcvi-2018/scr]
    no: [bcvi-2018/scr]
    cta: [bcvi-2018/cta]
    sev: [bcvi-2018/end]
    hep: [bcvi-2018/tx]
    ev: [bcvi-2018/end]
    fu: [bcvi-2018/fu]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Injury to neck arteries after an accident' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: brain, label: Brain, latin: 'encephalon', select: ['ZA:collection:Brain'], view: side }
links:
  - { from: 'box:start', to: brain, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Blow to head, neck<br/>or chest"] --> den{"Denver criteria,<br/>such as neck fracture?"}
  den -->|no| no["No vessel scan"]
  den -->|yes| cta{"CT of vessels:<br/>injury?"}
  cta -->|no| no
  cta -->|yes| hep["Heparin within 24–48 hours,<br/>then aspirin 3 months"]
  hep --> sev{"Severe or<br/>pseudoaneurysm?"}
  sev -->|yes| ev["Consider treatment<br/>through the vessel"]
  sev -->|no| fu["Scan at 7 days<br/>and 3 months"]
  ev --> fu
```

Point at a box to see the recommendation behind it.

Weakness that the head scan does not explain is also a reason to look at the vessels.
