---
title: 'The last days of life'
license: za-ndoh
diagram:
  summary: 'Comfort, and medicines ready in advance.'
  topic: Cancer
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Terminal care' }]
  specialties: [Palliative care, General practice]
  systems: [Whole body]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: [za-pall/l1]
    stop: [za-pall/l1]
    pre: [za-pall/l2]
    sw: [za-pall/l3]
    sip: [za-pall/l3]
    mo: [za-pall/l3]
    sym: [za-pall/l2]
    rat: [za-pall/l4]
    rest: [za-pall/l5]
    go: [za-pall/l2]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'The last days of life' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Sleeping most of the time, eating<br/>and drinking little, mottled skin"] --> stop["Stop what no<br/>longer helps"]
  stop --> pre["Medicines ready for pain, nausea,<br/>secretions, restlessness"]
  pre --> sw{"Can swallow?"}
  sw -->|yes| sip["Sips"]
  sw -->|no| mo["Mouth care; a drip<br/>is not routine"]
  sip --> sym{"Discomfort?"}
  mo --> sym
  sym -->|rattling breath| rat["Turn on the side, explain,<br/>hyoscine"]
  sym -->|restless| rest["Exclude pain; then midazolam,<br/>small doses"]
  sym -->|none| go["Be there; support<br/>the family"]
```

Point at a box to see the recommendation behind it.

Mouth care is general knowledge, not taken from the part that was read.
