---
title: 'Schizophrenia: choosing the antipsychotic'
license: cc-by-nc-4.0
diagram:
  summary: 'First medicine, long-acting injections and clozapine.'
  topic: Mental health and substance use
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Schizophrenia' }, { name: 'Psychosis' }]
  specialties: [Psychiatry]
  systems: [Nervous system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: none
    first: [anzjp-schizophrenia-2026/first, anzjp-schizophrenia-2026/lai, anzjp-schizophrenia-2026/life]
    resp: none
    keep: [anzjp-schizophrenia-2026/laim, anzjp-schizophrenia-2026/life]
    res: [anzjp-schizophrenia-2026/trs]
    cloz: [anzjp-schizophrenia-2026/cloz]
    ect: [anzjp-schizophrenia-2026/ect]
    next: [anzjp-schizophrenia-2026/first]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Schizophrenia: choosing the antipsychotic' }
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
  start["Schizophrenia"] --> first["Oral second-generation antipsychotic<br/>with low metabolic risk<br/>+ lifestyle support"]
  first --> resp{"Good response?"}
  resp -->|yes| keep["Maintenance: offer a<br/>long-acting injection"]
  resp -->|no| res{"Two antipsychotics tried,<br/>each with enough dose, time<br/>and adherence?"}
  res -->|no| next["Review dose and adherence;<br/>another antipsychotic"]
  next --> resp
  res -->|yes| cloz["Clozapine"]
  cloz -->|not enough| ect["ECT may be offered"]
```

Point at a box to see the recommendation behind it.

Low metabolic risk includes aripiprazole, brexiprazole, cariprazine and lurasidone. The guideline also covers psychological, family and social support, which is not drawn here. See [side effects](../antipsychotic-side-effects/).
