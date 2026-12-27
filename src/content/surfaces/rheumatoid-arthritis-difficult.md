---
title: 'Rheumatoid arthritis that is difficult to treat'
license: cc-by-nc-4.0
diagram:
  summary: 'Checking the diagnosis, the inflammation and adherence before changing treatment.'
  topic: Bones, joints and pain
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Rheumatoid arthritis' }]
  specialties: [Rheumatology]
  systems: [Musculoskeletal system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: none
    mis: [eular-d2t-ra-2022/mis]
    other: [eular-d2t-ra-2022/mis]
    adh: [eular-d2t-ra-2022/adh, eular-d2t-ra-2022/edu]
    inf: [eular-d2t-ra-2022/infl, eular-d2t-ra-2022/comp]
    pain: [eular-d2t-ra-2022/com, eular-d2t-ra-2022/non]
    target: [eular-d2t-ra-2022/target]
    max: [eular-d2t-ra-2022/dose]
    hep: [eular-d2t-ra-2022/hep]
    supp: [eular-d2t-ra-2022/com, eular-d2t-ra-2022/non]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Rheumatoid arthritis that is difficult to treat' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Symptoms persist after two or more<br/>biological or targeted drugs"] --> mis{"Is it really rheumatoid<br/>arthritis?"}
  mis -->|no| other["Treat the other<br/>disease"]
  mis -->|yes| adh["Discuss how the medicines<br/>are taken"]
  adh --> inf{"Inflammation<br/>present?"}
  inf -->|no| pain["Exercise, psychological support,<br/>treat other illnesses"]
  inf -->|yes| target["Drug with a<br/>different target"]
  target --> max["Third or later drug:<br/>full effective dose"]
  max --> supp["Add exercise, education<br/>and self-management"]
  target --> hep["Hepatitis B or C: together<br/>with a hepatologist"]
```

Point at a box to see the recommendation behind it.

Obesity and fibromyalgia can raise activity scores without more inflammation.
