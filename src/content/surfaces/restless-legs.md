---
title: 'Restless legs'
license: cc-by-4.0
diagram:
  summary: 'Iron first, medicine late.'
  topic: Brain and nerves
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Restless legs syndrome' }]
  specialties: [Neurology, General practice]
  systems: [Nervous system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [rls-dgn-2024/iron]
    fe: [rls-dgn-2024/fe]
    ir: [rls-dgn-2024/fe]
    med: [rls-dgn-2024/med]
    bad: [rls-dgn-2024/late]
    wait: [rls-dgn-2024/late]
    rx: [rls-dgn-2024/one]
    aug: [rls-dgn-2024/aug]
    op: [rls-dgn-2024/aug]
    go: [rls-dgn-2024/one]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Restless legs' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Urge to move the legs at rest,<br/>worse in the evening"] --> fe{"Ferritin 75 µg/l<br/>or less?"}
  fe -->|yes| ir["Iron by mouth, or by vein<br/>if severe"]
  fe -->|no| med["Change medicines that<br/>make it worse"]
  ir --> med
  med --> bad{"Sleep or life<br/>badly affected?"}
  bad -->|no| wait["No daily medicine"]
  bad -->|yes| rx["Gabapentin or pregabalin, or<br/>one dopamine agonist, low dose"]
  rx --> aug{"Earlier in the day<br/>or stronger?"}
  aug -->|yes| op["Specialist: change;<br/>perhaps low-dose opioid"]
  aug -->|no| go["Continue"]
```

Point at a box to see the recommendation behind it.

In pregnancy only iron is usually given. Some medicines for depression, nausea and allergy make it worse; that is general knowledge.
