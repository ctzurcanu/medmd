---
title: 'Fever with low neutrophils after chemotherapy'
license: cc-by-nc-4.0
diagram:
  summary: 'Who can have tablets, and when to stop.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Febrile neutropenia' }]
  specialties: [Oncology, Haematology, Emergency medicine]
  systems: [Immune system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [swab-neutropenia-2022/def]
    dur: [swab-neutropenia-2022/dur]
    mascc: [swab-neutropenia-2022/low, swab-neutropenia-2022/sep]
    oral: [swab-neutropenia-2022/low]
    sep: [swab-neutropenia-2022/sep]
    hi: [swab-neutropenia-2022/hi]
    day2: [swab-neutropenia-2022/cvc]
    stop: [swab-neutropenia-2022/stop]
    src: [swab-neutropenia-2022/cvc]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Fever with low neutrophils after chemotherapy' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["38.3 °C or more, neutrophils<br/>below 0.5: cultures"] --> dur{"Low for more than<br/>7 days expected?"}
  dur -->|yes| hi["Broad antibiotic by vein<br/>that covers Pseudomonas"]
  dur -->|no| mascc{"MASCC score?"}
  mascc -->|high: low risk| oral["Amoxicillin–clavulanate + ciprofloxacin,<br/>or moxifloxacin, by mouth"]
  mascc -->|low: high risk| sep["Treat as sepsis"]
  hi --> day2{"At 48 hours: no fever,<br/>cultures negative,<br/>stable?"}
  oral --> day2
  sep --> day2
  day2 -->|yes| stop["Stop antibiotics"]
  day2 -->|no| src["Look for the source; remove a<br/>central line not needed"]
```

Point at a box to see the recommendation behind it.

This is a Dutch guideline: the choice of antibiotic elsewhere depends on local resistance. Treatment should not wait for test results.
