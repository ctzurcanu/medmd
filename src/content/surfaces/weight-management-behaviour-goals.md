---
title: "Revising a behaviour goal in weight management"
license: cc-by-4.0
diagram:
  summary: "Choose an achievable change, agree on support and use the result of a review to refine the next goal."
  topic: Metabolism and weight
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Obesity" }, { name: "Overweight" }]
  specialties: [General practice, Nutrition, Psychology]
  systems: [Endocrine system]
  stages: [Treatment, Follow-up]
  patients: [Adults]
  boxes:
    start: [nz-adult-weight-2017/p12plan]
    family: [nz-adult-weight-2017/p05support]
    include: [nz-adult-weight-2017/p05support]
    goal: [nz-adult-weight-2017/p25monitor]
    record: [nz-adult-weight-2017/p25monitor]
    progress: [nz-adult-weight-2017/p25revise]
    reward: [nz-adult-weight-2017/p25revise]
    barriers: [nz-adult-weight-2017/p25revise]
    revise: [nz-adult-weight-2017/p25revise]
    review: [nz-adult-weight-2017/p10review]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Revising a behaviour goal in weight management" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Choose a change that matters<br/>to the person"] --> family{"Wants family involvement?"}
  family -->|yes| include["Agree who can offer support"]
  family -->|no| goal["Set a small, measurable<br/>behaviour goal"]
  include --> goal
  goal --> record["Record the behaviour<br/>and what affects it"]
  record --> review["Plan regular review<br/>ideally every 3–6 months"]
  review --> progress{"Goal met?"}
  progress -->|yes| reward["Acknowledge progress"]
  progress -->|no| barriers["Explore what got in the way"]
  reward --> revise["Agree on the next realistic step"]
  barriers --> revise
```

Point at a box to see its supporting recommendation.

Weight maintenance may be an appropriate goal. New Zealand’s 2017 guidance recommends involving family only when the person agrees.
