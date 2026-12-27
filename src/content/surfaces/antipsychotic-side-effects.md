---
title: 'Side effects of antipsychotics'
license: cc-by-nc-4.0
diagram:
  summary: 'What to do about weight gain, restlessness, late movements and high prolactin.'
  topic: Mental health and substance use
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Schizophrenia' }, { name: 'Antipsychotic side effects' }]
  specialties: [Psychiatry, General practice]
  systems: [Nervous system, Endocrine system]
  stages: [Follow-up, Treatment]
  patients: [Adults]
  boxes:
    start: none
    w: [anzjp-schizophrenia-2026/life, anzjp-schizophrenia-2026/met]
    w2: [anzjp-schizophrenia-2026/switch]
    aka: [anzjp-schizophrenia-2026/aka]
    td: [anzjp-schizophrenia-2026/td]
    prl: [anzjp-schizophrenia-2026/prl]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Side effects of antipsychotics' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: brain, label: Brain, latin: 'encephalon', select: ['ZA:collection:Brain'], view: side }
links:
  - { from: 'box:aka', to: brain, type: shown-on-body }
---

```mermaid
flowchart TD
  start{"Side effect of an<br/>antipsychotic?"}
  start -->|weight gain| w["Lifestyle support;<br/>metformin early"]
  w -->|not enough| w2["More neutral antipsychotic,<br/>or a GLP-1 agonist"]
  start -->|restlessness| aka["Propranolol or<br/>mirtazapine"]
  start -->|late movements| td["VMAT2 inhibitor"]
  start -->|high prolactin| prl["Add aripiprazole"]
```

Point at a box to see the recommendation behind it.

Any change of antipsychotic is weighed against the risk of relapse. See [choosing the antipsychotic](../schizophrenia-treatment/).
