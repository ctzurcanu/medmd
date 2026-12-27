---
title: 'Fibromyalgia'
license: cc-by-4.0
diagram:
  summary: 'Pain all over: exercise is the medicine.'
  topic: "Bones, joints and pain"
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Fibromyalgia' }]
  specialties: [Rheumatology, General practice]
  systems: [Musculoskeletal system, Nervous system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [sbr-fm-2026/q]
    other: none
    oth: none
    edu: [sbr-fm-2026/edu, sbr-fm-2026/wt]
    ex: [sbr-fm-2026/aer, sbr-fm-2026/str, sbr-fm-2026/both, sbr-fm-2026/tai]
    pace: [sbr-fm-2026/aer]
    ok: [sbr-fm-2026/q]
    on: [sbr-fm-2026/both]
    add: [sbr-fm-2026/acu, sbr-fm-2026/team]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Fibromyalgia' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Pain in many places for 3 months,<br/>tired, bad sleep"] --> other{"Swollen joints, weakness,<br/>fever, abnormal blood?"}
  other -->|yes| oth["Look for<br/>another disease"]
  other -->|no| edu["Explain: the pain is real,<br/>nothing is being damaged"]
  edu --> ex["Move twice a week or more:<br/>walk, water, strength, tai chi"]
  ex --> pace["Begin below your limit,<br/>raise slowly"]
  pace --> ok{"Better after<br/>3 months?"}
  ok -->|yes| on["Go on<br/>for good"]
  ok -->|no| add["Team: behavioural therapy, acupuncture,<br/>perhaps low-dose medicine"]
```

Point at a box to see the recommendation behind it.

First box, warning signs and low-dose medicine (such as amitriptyline or duloxetine) are general knowledge; part II of the guideline covers medicines.
