---
title: "Referral timing for a child with a squint"
license: za-ndoh
diagram:
  summary: "Check when the squint appeared and whether eye movements are restricted."
  topic: Eyes, ears, nose and teeth
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Strabismus" }, { name: "Amblyopia" }]
  specialties: ["Paediatrics", "Ophthalmology"]
  systems: ["Sense organs"]
  stages: ["Diagnosis"]
  patients: ["Children"]
  boxes:
    start: [za-paediatric-2026/squint-onset]
    acute: [za-paediatric-2026/squint-onset]
    urgent: [za-paediatric-2026/squint-onset]
    restricted: [za-paediatric-2026/squint-movement]
    neuro: [za-paediatric-2026/squint-movement]
    complication: [za-paediatric-2026/squint-complication]
    week: [za-paediatric-2026/squint-complication]
    month: [za-paediatric-2026/squint-concomitant]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Referral timing for a child with a squint" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: eyes, label: "Eyes", select: ["TA98GROUP:A15.2.01.001"], view: front }
      - { id: brain, label: "Brain", select: ["ZA:collection:Brain"], view: front }
links:
  - { from: 'box:start', to: eyes, type: shown-on-body }
  - { from: 'box:neuro', to: brain, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Child with misaligned eyes"]
  acute{"Acute onset?"}
  urgent["Refer urgently"]
  restricted{"Any restriction of eye movement?"}
  neuro["Full neurological examination and referral within 24 hours"]
  complication{"Amblyopia, double vision or other complication?"}
  week["Refer within one week"]
  month["Refer within one month"]
  start --> acute
  acute -->|Yes| urgent
  acute -->|No| restricted
  restricted -->|Yes| neuro
  restricted -->|No| complication
  complication -->|Yes| week
  complication -->|No| month
```

South African paediatric hospital guidance. Refer every child with strabismus. Restricted movement can indicate a cranial nerve palsy. Amblyopia means poor visual development in an eye that the brain is not using normally.
