---
title: 'Myositis: inflamed muscles'
license: cc-by-4.0
diagram:
  summary: 'Weak shoulders and hips, sometimes with a rash.'
  topic: "Bones, joints and pain"
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Myositis' }, { name: 'Dermatomyositis' }]
  specialties: [Rheumatology, Neurology]
  systems: [Musculoskeletal system, Skin]
  stages: [Diagnosis, Treatment]
  patients: [Adults, Children]
  boxes:
    start: none
    test: [bsr-myositis-2022/ab]
    risk: [bsr-myositis-2022/sw]
    exp: [bsr-myositis-2022/sw]
    tr: [bsr-myositis-2022/first, bsr-myositis-2022/bone]
    with: [bsr-myositis-2022/ex]
    ok: none
    down: [bsr-myositis-2022/dmard]
    more: [bsr-myositis-2022/more, bsr-myositis-2022/skin]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Myositis: inflamed muscles' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Trouble with stairs or lifting the<br/>arms, perhaps a violet rash"] --> test["CK, myositis antibodies,<br/>MRI or biopsy"]
  test --> risk{"Trouble swallowing<br/>or breathing?"}
  risk -->|yes| exp["Hospital the<br/>same day"]
  risk -->|no| tr["High-dose glucocorticoid with<br/>methotrexate; protect bones"]
  exp --> tr
  tr --> with["Exercise with<br/>a therapist"]
  with --> ok{"Stronger?"}
  ok -->|yes| down["Lower the steroid slowly;<br/>the other medicine stays"]
  ok -->|no| more["Rituximab, immunoglobulin<br/>or cyclophosphamide"]
```

Point at a box to see the recommendation behind it.

In adults look for cancer, above all with dermatomyositis; that, CK and MRI, and the same-day advice are general knowledge. Children need a specialist for children.
