---
title: 'Contact with measles'
license: ogl-3.0
diagram:
  summary: 'Vaccine, immunoglobulin or advice, by who was exposed.'
  topic: Infections
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Measles' }]
  specialties: [Infectious diseases, Paediatrics, Public health]
  systems: [Immune system]
  stages: [Prevention]
  patients: [Adults, Children, Pregnant women]
  boxes:
    start: [ukhsa-measles-2026/pri]
    who: [ukhsa-measles-2026/pri]
    imm: [ukhsa-measles-2026/imm]
    preg: [ukhsa-measles-2026/preg]
    age: [ukhsa-measles-2026/u6, ukhsa-measles-2026/six, ukhsa-measles-2026/nine]
    ig: [ukhsa-measles-2026/u6, ukhsa-measles-2026/six]
    mmr: [ukhsa-measles-2026/six, ukhsa-measles-2026/nine]
    hea: [ukhsa-measles-2026/hea]
    hcw: [ukhsa-measles-2026/hcw]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Contact with measles' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Contact with measles"] --> who{"Who?"}
  who -->|immunosuppressed| imm["Test unless known immune;<br/>immunoglobulin by vein<br/>within 6 days"]
  who -->|pregnant| preg["Test unless immune by history;<br/>immunoglobulin into muscle<br/>within 6 days"]
  who -->|infant| age{"Age?"}
  age -->|under 6 months, or<br/>6–8 months at home| ig["Immunoglobulin into muscle<br/>within 6 days"]
  age -->|6–8 months elsewhere,<br/>or 9 months and over| mmr["MMR within<br/>72 hours"]
  who -->|healthcare worker| hcw["Not protected: off work<br/>day 5 to day 21"]
  who -->|healthy| hea["Offer missing<br/>MMR doses"]
```

Point at a box to see the recommendation behind it.

Immunoglobulin works best within 72 hours. Some severely immunosuppressed people get it whatever their antibodies are.
