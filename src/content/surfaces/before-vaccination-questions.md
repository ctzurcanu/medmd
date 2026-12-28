---
title: 'Before a vaccine: what to ask'
license: cdc-public-domain
diagram:
  summary: 'Few real reasons not to vaccinate.'
  topic: Infections
  anamnesis: Medicines and allergies
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Vaccination' }]
  specialties: [General practice, Paediatrics]
  systems: [Immune system]
  stages: [Prevention]
  patients: [Adults, Children]
  boxes:
    start: [cdc-contra-2024/each]
    q1: [cdc-contra-2024/sev, cdc-contra-2024/enc]
    no1: [cdc-contra-2024/sev, cdc-contra-2024/enc]
    q2: [cdc-contra-2024/live]
    no2: [cdc-contra-2024/live]
    q3: [cdc-contra-2024/ill, cdc-contra-2024/gbs]
    wait: [cdc-contra-2024/ill]
    go: [cdc-contra-2024/not]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Before a vaccine: what to ask' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Before<br/>every dose"] --> q1{"Severe reaction to an earlier dose<br/>or to something in it?"}
  q1 -->|yes| no1["Not this vaccine:<br/>ask a specialist"]
  q1 -->|no| q2{"Pregnant, or immunity<br/>severely weakened?"}
  q2 -->|yes| no2["No live vaccine;<br/>others are possible"]
  q2 -->|no| q3{"Moderately or severely ill today, or nerve<br/>disease after an earlier dose?"}
  q3 -->|yes| wait["Wait, or weigh<br/>with a doctor"]
  q3 -->|no| go["Vaccinate. A cold, antibiotics, being born early<br/>or allergies in the family do not matter"]
```

Point at a box to see the recommendation behind it.

Each vaccine has a few questions of its own.
