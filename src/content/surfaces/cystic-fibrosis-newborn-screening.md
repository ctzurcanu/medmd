---
title: 'Cystic fibrosis: test after birth'
license: cc-by-4.0
diagram:
  summary: 'From the drop of blood to the diagnosis.'
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Cystic fibrosis' }]
  specialties: [Neonatology, Paediatrics, Pulmonology]
  systems: [Respiratory system, Digestive system]
  stages: [Screening]
  patients: [Children]
  boxes:
    start: [cff-nbs-2025/irt]
    irt: [cff-nbs-2025/irt]
    neg: none
    gene: [cff-nbs-2025/pan, cff-nbs-2025/seq]
    num: [cff-nbs-2025/carr, cff-nbs-2025/sweat]
    carr: [cff-nbs-2025/carr]
    sweat: [cff-nbs-2025/sweat]
    sw: none
    cf: none
    unc: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Cystic fibrosis: test after birth' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: lungs, label: Lungs, latin: 'pulmones', select: ['TA98PULMONARY:male:whole'], view: front }
      - { id: pancreas, label: Pancreas, latin: 'pancreas', select: ['ZA:Pancreas'], view: front }
links:
  - { from: 'box:cf', to: lungs, type: shown-on-body }
  - { from: 'box:cf', to: pancreas, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Drop of blood from the heel<br/>in the first days"] --> irt{"IRT high?"}
  irt -->|no| neg["Unlikely; salty skin, poor growth or<br/>long cough still need a test"]
  irt -->|yes| gene["Gene test with many<br/>changes, then the whole gene"]
  gene --> num{"How many<br/>changes?"}
  num -->|one| carr["Mostly a healthy carrier:<br/>counselling for parents"]
  num -->|two| sweat["Sweat test within days,<br/>in a centre"]
  sweat --> sw{"Chloride?"}
  sw -->|60 or more| cf["Cystic fibrosis: enzymes, vitamins, salt,<br/>physiotherapy, CFTR medicine"]
  sw -->|30 to 59| unc["Unclear: repeat<br/>and follow"]
```

Point at a box to see the recommendation behind it.

The limits of the sweat test and the treatment box are general knowledge. A sick baby is treated before all results are there.
