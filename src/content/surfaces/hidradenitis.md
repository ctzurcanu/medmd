---
title: 'Hidradenitis suppurativa'
license: cc-by-4.0
diagram:
  summary: 'Painful lumps in armpits and groin.'
  topic: Skin and allergy
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Hidradenitis suppurativa' }]
  specialties: [Dermatology, Surgery]
  systems: [Skin]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: [hs-aus-2024/dx]
    all: [hs-aus-2024/com]
    sev: [hs-aus-2024/mild, hs-aus-2024/mod]
    mi: [hs-aus-2024/mild]
    bi: [hs-aus-2024/mod]
    tun: [hs-aus-2024/sur]
    ops: [hs-aus-2024/sur]
    go: [hs-aus-2024/loss]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Hidradenitis suppurativa' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Painful lumps in the folds that<br/>keep coming back"] --> all["Pain, weight, smoking,<br/>diabetes, mood"]
  all --> sev{"Severity?"}
  sev -->|mild| mi["Antibiotic on the skin or tablets;<br/>small operation"]
  sev -->|moderate, severe| bi["Biologic medicine<br/>by injection"]
  bi --> tun{"Tunnels or<br/>scars?"}
  tun -->|yes| ops["Add surgery"]
  tun -->|no| go["Continue; change if<br/>it stops working"]
  mi -->|worse| bi
```

Point at a box to see the recommendation behind it.

It is not caused by poor hygiene and it is not contagious. Stopping smoking is general knowledge, not taken from the part that was read.
