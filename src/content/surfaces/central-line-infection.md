---
title: 'Infected central line in cancer'
license: cc-by-4.0
diagram:
  summary: 'Two samples at once; which germs mean the line goes.'
  topic: Infections
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Catheter-related bloodstream infection' }]
  specialties: [Infectious diseases, Oncology]
  systems: [Blood]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [agiho-cvc-2020/bc]
    two: [agiho-cvc-2020/bc]
    ab: none
    sick: none
    out: [agiho-cvc-2020/tip]
    germ: [agiho-cvc-2020/dttp]
    remove: [agiho-cvc-2020/dttp, agiho-cvc-2020/tip]
    keep: none
    need: [agiho-cvc-2020/prev]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Infected central line in cancer' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Fever with a central line,<br/>no other cause"] --> two["Blood from the line and from<br/>a vein at the same time"]
  two --> ab["Antibiotic at once, above all<br/>with few white cells"]
  ab --> sick{"Shock, or pus<br/>along the line?"}
  sick -->|yes| out["Take the line out<br/>and send the tip"]
  sick -->|no| germ{"Staphylococcus aureus<br/>or Candida?"}
  germ -->|yes| remove["Take the<br/>line out"]
  germ -->|no| keep["The line may stay<br/>with treatment"]
  keep --> need["Still needed?<br/>If not, remove"]
```

Point at a box to see the recommendation behind it.

When to begin antibiotics, and removal with shock, pus or these two germs, are general knowledge. See [fever with few white cells](../febrile-neutropenia/).
