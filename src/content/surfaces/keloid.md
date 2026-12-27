---
title: 'Keloids and thick scars'
license: cc-by-4.0
diagram:
  summary: 'A scar that grows, itches and hurts.'
  topic: Skin and allergy
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Keloid' }]
  specialties: [Dermatology, Surgery]
  systems: [Skin]
  stages: [Treatment]
  patients: [Adults, Children]
  boxes:
    start: none
    beyond: none
    hyp: [jsw-2018/fix]
    child: [jsw-2018/child]
    weak: [jsw-2018/tape]
    strong: [jsw-2018/tape]
    ok: none
    keep: none
    inj: [jsw-2018/inj]
    surg: [jsw-2018/surg, jsw-2018/rt, jsw-2018/child]
    hold: [jsw-2018/fix]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Keloids and thick scars' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Raised,<br/>red scar"] --> beyond{"Grows beyond the<br/>first wound?"}
  beyond -->|no| hyp["Thick scar: silicone or tape;<br/>often fades"]
  beyond -->|yes| child{"Child?"}
  child -->|yes| weak["Weak steroid<br/>tape"]
  child -->|no| strong["Strong steroid tape<br/>for 3 months"]
  weak --> ok{"Flatter and<br/>quieter?"}
  strong --> ok
  ok -->|yes| keep["Weaker tape,<br/>then stop"]
  ok -->|no| inj["Steroid injections<br/>into the scar"]
  inj -->|not enough| surg["Surgery with radiotherapy after it;<br/>children: steroid, no radiotherapy"]
  surg --> hold["Tape or silicone<br/>for 3–6 months"]
```

Point at a box to see the recommendation behind it.

Surgery alone often brings the keloid back. People who form keloids should avoid piercings. These and the difference in the first question are general knowledge.
