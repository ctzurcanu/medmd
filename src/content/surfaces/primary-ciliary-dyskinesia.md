---
title: 'Primary ciliary dyskinesia'
license: cc-by-nc-4.0
diagram:
  summary: 'Wet cough and a runny nose since birth.'
  topic: Lungs and breathing
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Primary ciliary dyskinesia' }]
  specialties: [Pulmonology, Paediatrics, Otorhinolaryngology]
  systems: [Respiratory system]
  stages: [Diagnosis, Treatment]
  patients: [Children, Adults]
  boxes:
    start: none
    cf: none
    test: [uk-pcd-2026/gen, uk-pcd-2026/refer]
    pcd: none
    no1: none
    care: [uk-pcd-2026/phys, uk-pcd-2026/salt, uk-pcd-2026/nose]
    rev: [uk-pcd-2026/rev, uk-pcd-2026/cult]
    exa: none
    adult: [uk-pcd-2026/fert]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Primary ciliary dyskinesia' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: lungs, label: Lungs, latin: 'pulmones', select: ['TA98PULMONARY:male:whole'], view: front }
      - { id: nose, label: Lining of the nose, latin: 'tunica mucosa nasi', select: ['ZA:Mucosa of nasal cavity'], view: front }
links:
  - { from: 'box:start', to: lungs, type: shown-on-body }
  - { from: 'box:start', to: nose, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Wet cough and runny nose every day since birth,<br/>glue ear, or organs on the other side"] --> cf["Sweat test and immune tests<br/>to exclude others"]
  cf --> test["Nasal nitric oxide, cilia under<br/>the microscope, gene test"]
  test --> pcd{"Proved?"}
  pcd -->|no| no1["Bronchiectasis of<br/>other cause?"]
  pcd -->|yes| care["Clear the airways every day,<br/>sport, rinse the nose"]
  care --> rev["Every 3 months: lung function,<br/>sputum culture, hearing"]
  rev --> exa["More cough: antibiotic<br/>early, about 2 weeks"]
  exa --> adult["Before adult age: talk about<br/>fertility and genes"]
```

Point at a box to see the recommendation behind it.

Signs, tests, hearing and the antibiotic are general knowledge. See [bronchiectasis in children](../bronchiectasis-children/).
