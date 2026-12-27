---
title: 'Hereditary angioedema'
license: cc-by-4.0
diagram:
  summary: 'Swelling without itch, again and again.'
  topic: Skin and allergy
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Hereditary angioedema' }]
  specialties: [Allergology]
  systems: [Immune system, Skin]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [hae-2019/dx]
    low: [hae-2019/dx]
    other: none
    plan: [hae-2019/plan, hae-2019/self, hae-2019/two, hae-2019/trig]
    att: [hae-2019/acute]
    ther: [hae-2019/acute, hae-2019/not]
    often: [hae-2019/ltp]
    prev: [hae-2019/ltp]
    go: [hae-2019/plan]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Hereditary angioedema' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Swelling again and again, no itch,<br/>belly pain, others in the family"] --> low{"Low C4 and<br/>C1-inhibitor?"}
  low -->|no| other["Look for<br/>other causes"]
  low -->|yes| plan["Plan and two doses at home; learn to<br/>inject; stop medicines that provoke"]
  plan --> att{"Attack?"}
  att -->|yes| ther["C1-inhibitor, icatibant or<br/>ecallantide as early as possible"]
  att -->|between attacks| often{"Often or<br/>severe?"}
  often -->|yes| prev["Prevention: C1-inhibitor under<br/>the skin, or lanadelumab"]
  often -->|no| go["Keep the plan<br/>up to date"]
```

Point at a box to see the recommendation behind it.

Swelling of tongue or throat is an emergency even after the injection (general knowledge). See [angioedema](../angioedema/) for the first minutes.
