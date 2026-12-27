---
title: 'Small bowel obstruction from adhesions'
license: cc-by-4.0
diagram:
  summary: 'When to operate, and when to wait up to 72 hours.'
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Small bowel obstruction' }]
  specialties: [Surgery, Emergency medicine]
  systems: [Digestive system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [wses-asbo-2018/lab, wses-asbo-2018/ct]
    bad: [wses-asbo-2018/sx]
    op: [wses-asbo-2018/sx, wses-asbo-2018/lap]
    ng: [wses-asbo-2018/ng]
    x24: [wses-asbo-2018/ct]
    feed: [wses-asbo-2018/ct]
    h72: [wses-asbo-2018/h72]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Small bowel obstruction from adhesions' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: small-intestine, label: Small intestine, latin: 'intestinum tenue', select: ['ZA:Duodenum', 'ZA:Jejunum', 'LOCAL:male:small_intestine_illium'], view: front }
links:
  - { from: 'box:start', to: small-intestine, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Suspected: blood tests with lactate,<br/>CT with contrast"] --> bad{"Peritonitis, strangulation<br/>or ischaemia?"}
  bad -->|yes| op["Emergency surgery"]
  bad -->|no| ng["Nothing by mouth, tube to<br/>empty the stomach, fluids"]
  ng --> x24{"X-ray at 24 hours:<br/>contrast in the colon?"}
  x24 -->|yes| feed["Settling: start<br/>eating again"]
  x24 -->|no| h72{"Settled within<br/>72 hours?"}
  h72 -->|yes| feed
  h72 -->|no| op
```

Point at a box to see the recommendation behind it.

Diabetes may be a reason to operate earlier. The examination also looks for a hernia: see [strangulated hernia](../strangulated-hernia/).
