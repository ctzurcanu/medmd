---
title: 'Unexpected difficult intubation in adults'
license: cc-by-nc-4.0
diagram:
  summary: 'Plans A to D when the windpipe cannot be intubated.'
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Difficult airway' }]
  specialties: [Anaesthesia, Emergency medicine, Intensive care]
  systems: [Respiratory system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [das-intubation-2015/pre]
    a: [das-intubation-2015/a]
    ok1: [das-intubation-2015/decl]
    done: [das-intubation-2015/a]
    b: [das-intubation-2015/b]
    ok2: [das-intubation-2015/decl, das-intubation-2015/b]
    think: [das-intubation-2015/think, das-intubation-2015/blind]
    c: [das-intubation-2015/c]
    ok3: [das-intubation-2015/decl, das-intubation-2015/c]
    wake: [das-intubation-2015/c]
    d: [das-intubation-2015/d]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Unexpected difficult intubation in adults' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: trachea, label: Windpipe, latin: 'trachea', select: ['LOCAL:male:trachea'], view: front }
links:
  - { from: 'box:a', to: trachea, type: shown-on-body }
  - { from: 'box:d', to: trachea, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Anaesthesia induced after<br/>full preoxygenation"] --> a["Plan A: laryngoscopy, at most<br/>3 attempts plus 1 by an expert"]
  a --> ok1{"Intubated?"}
  ok1 -->|yes| done["Confirm with<br/>capnography"]
  ok1 -->|no| b["Plan B: supraglottic airway,<br/>at most 3 attempts"]
  b --> ok2{"Oxygenated?"}
  ok2 -->|yes| think["Stop and think: wake the<br/>patient if surgery can wait"]
  ok2 -->|no| c["Plan C: face mask,<br/>muscles relaxed"]
  c --> ok3{"Oxygenated?"}
  ok3 -->|yes| wake["Wake the patient"]
  ok3 -->|no| d["Plan D: scalpel<br/>cricothyroidotomy"]
```

Point at a box to see the recommendation behind it.

The team says aloud that a plan has failed before moving to the next one. This is the edition of 2015; the society may have published a newer one, so check before use.
