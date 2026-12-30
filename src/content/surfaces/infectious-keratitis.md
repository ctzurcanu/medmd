---
title: 'Suspected infectious keratitis'
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: 'How contact lenses, eye injuries and immune status guide urgent assessment of a possible corneal infection.'
  topic: 'Eyes, ears, nose and teeth'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Keratitis' }, { name: 'Corneal infection' }]
  specialties: [Ophthalmology, Emergency medicine]
  systems: [Sense organs]
  stages: [Diagnosis, Treatment]
  patients: [Children, Adults]
  boxes:
    start: [who-aware-2022/10-cornea]
    urgent: [who-aware-2022/10-cornea, who-aware-2022/10-lamp]
    sample: [who-aware-2022/10-lamp]
    risks: [who-aware-2022/10-exposures, who-aware-2022/10-viral]
    lens: [who-aware-2022/10-exposures]
    soil: [who-aware-2022/10-exposures]
    virus: [who-aware-2022/10-viral]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Suspected infectious keratitis' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: eyes, label: Eyes, select: ['LOCAL:bilateral-eyes'], view: front }
links:
  - { from: 'box:start', to: eyes, type: shown-on-body }
  - { from: 'box:urgent', to: eyes, type: shown-on-body }
  - { from: 'box:sample', to: eyes, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Possible corneal infection<br/>Pain, tearing and reduced vision"] --> urgent["Emergency eye assessment<br/>Stop contact lens wear<br/>Examine with a slit lamp"]
  urgent --> sample["Consider corneal sampling<br/>for microscopy and culture"]
  sample --> risks{"Any of these<br/>risk factors?"}
  risks -->|lenses| lens(["Consider bacterial<br/>and amoebic infection"])
  risks -->|plant or soil injury| soil(["Consider fungal<br/>infection"])
  risks -->|viral risk| virus(["Consider herpes<br/>simplex testing"])
```

These clues can overlap. With or without these exposures, seek emergency ophthalmology care. A white corneal infiltrate with a surface defect is an important finding. Consider herpes in immunocompromised patients. Keep contact lenses out until the infection heals.
