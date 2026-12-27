---
title: 'Side effects from a statin'
license: us-public-domain
diagram:
  summary: 'Pause, try again, then other medicines.'
  topic: Heart and circulation
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'High cholesterol' }, { name: 'Statin intolerance' }]
  specialties: [Cardiology, General practice]
  systems: [Cardiovascular system, Musculoskeletal system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: none
    liv: [va-lipids-2025/liv]
    p: [va-lipids-2025/wash]
    re: [va-lipids-2025/wash]
    ok: [va-lipids-2025/wash]
    go: [va-lipids-2025/wash]
    less: [va-lipids-2025/wash]
    ok2: [va-lipids-2025/wash]
    non: [va-lipids-2025/non]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Side effects from a statin' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Complaints on<br/>a statin"] --> p["Pause it"]
  p --> re["Try again: same, another<br/>or lower dose"]
  re --> ok{"Tolerated?"}
  ok -->|yes| go["Continue"]
  ok -->|no| less["Not every day"]
  less --> ok2{"Tolerated?"}
  ok2 -->|yes| go
  ok2 -->|no| non["Ezetimibe, bempedoic acid, fibrate<br/>or PCSK9 antibody"]
  start -.-> liv["Liver tests under 3 times normal<br/>are no reason to stop"]
```

Point at a box to see the recommendation behind it.

Severe muscle pain with dark urine needs care at once. That is general knowledge, not taken from the part of the guideline that was read.
