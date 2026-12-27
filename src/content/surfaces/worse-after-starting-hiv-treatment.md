---
title: 'Worse after starting HIV treatment'
license: za-ndoh
diagram:
  summary: 'The immune system wakes up and shows a hidden infection.'
  topic: Infections
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Immune reconstitution inflammatory syndrome' }]
  specialties: [Infectious diseases]
  systems: [Immune system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [za-hiv/i1]
    go: [za-hiv/i1]
    sev: [za-hiv/i2]
    sym: [za-hiv/i1]
    ks: [za-hiv/i2]
    no: [za-hiv/i2]
    pred: [za-hiv/i2]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Worse after starting HIV treatment' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Fever, larger glands or worse infection<br/>weeks after starting HIV treatment"] --> go["Go on with HIV treatment and<br/>treat the infection"]
  go --> sev{"Severe?"}
  sev -->|no| sym["Paracetamol or<br/>ibuprofen"]
  sev -->|yes| ks{"Kaposi sarcoma?"}
  ks -->|yes| no["No steroids"]
  ks -->|no| pred["Prednisone, less<br/>after 2 weeks"]
```

Point at a box to see the recommendation behind it.

First exclude a new infection, resistance and side effects: that is general knowledge. In people with a CD4 count of 100 or less who have just started tuberculosis treatment, prednisone can prevent it.
