---
title: 'Asthma with allergy to mould in the lungs'
license: cc-by-nc-4.0
diagram:
  summary: 'Allergic bronchopulmonary aspergillosis.'
  topic: Lungs and breathing
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Allergic bronchopulmonary aspergillosis' }, { name: 'Asthma' }]
  specialties: [Pulmonology]
  systems: [Respiratory system, Immune system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [isham-abpa-2024/scr]
    sens: [isham-abpa-2024/scr, isham-abpa-2024/dx]
    no: none
    tot: [isham-abpa-2024/dx]
    as: none
    tx: [isham-abpa-2024/tx]
    again: [isham-abpa-2024/mon]
    both: [isham-abpa-2024/rec]
    rem: [isham-abpa-2024/rem]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Asthma with allergy to mould in the lungs' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: lungs, label: Lungs, latin: 'pulmones', select: ['TA98PULMONARY:male:whole'], view: front }
links:
  - { from: 'box:start', to: lungs, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Asthma that is hard<br/>to control"] --> sens{"IgE against<br/>Aspergillus?"}
  sens -->|no| no["Not this disease"]
  sens -->|yes| tot{"Total IgE 500 or more and two of: IgG,<br/>eosinophils, typical scan?"}
  tot -->|no| as["Treat the asthma;<br/>test again later"]
  tot -->|yes| tx["Prednisolone or<br/>itraconazole"]
  tx --> again{"Attacks<br/>return?"}
  again -->|yes| both["Both together"]
  again -->|no| rem["Remission after 6 months<br/>without steroids"]
```

Point at a box to see the recommendation behind it.

Total IgE is used for follow-up: a rise by half with symptoms means a new attack.
