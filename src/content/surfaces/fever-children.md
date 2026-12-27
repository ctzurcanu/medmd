---
title: 'Fever in a child: which medicine?'
license: cc-by-4.0
diagram:
  summary: 'Relieve discomfort, dose by weight.'
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Fever' }]
  specialties: [Paediatrics, General practice]
  systems: [Immune system]
  stages: [Treatment]
  patients: [Children]
  boxes:
    start: [italy-fever-2021/aim]
    no: [italy-fever-2021/aim]
    age: [italy-fever-2021/ibu]
    par: [italy-fever-2021/par, italy-fever-2021/wt]
    dry: [italy-fever-2021/avoid]
    either: [italy-fever-2021/par, italy-fever-2021/ibu, italy-fever-2021/wt]
    more: [italy-fever-2021/alt]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Fever in a child: which medicine?' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start{"Child uncomfortable<br/>with fever?"} -->|no| no["Drinks and watching;<br/>no medicine needed"]
  start -->|yes| age{"Under 3 months?"}
  age -->|yes| par["Paracetamol 15 mg/kg,<br/>up to 4 times a day"]
  age -->|no| dry{"Chickenpox or<br/>dehydrated?"}
  dry -->|yes| par
  dry -->|no| either["Paracetamol 15 mg/kg or<br/>ibuprofen 10 mg/kg"]
  par --> more["Do not routinely combine<br/>or alternate the two"]
  either --> more
```

Point at a box to see the recommendation behind it.

Not from this source, but important: a baby under 3 months with fever needs to be seen by a doctor at once. In newborns the dose of paracetamol is set by the doctor.
