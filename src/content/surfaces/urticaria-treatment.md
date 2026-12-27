---
title: 'Treating urticaria (hives)'
license: cc-by-4.0
diagram:
  summary: 'Antihistamines first, a higher dose next, then biologics or ciclosporin.'
  topic: Skin and allergy
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Urticaria' }]
  specialties: [Dermatology, Allergology, General practice]
  systems: [Skin]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: none
    h1: [urticaria-2026/h1, urticaria-2026/daily, urticaria-2026/mix]
    a: [urticaria-2026/h1]
    keep: [urticaria-2026/daily]
    up: [urticaria-2026/up, urticaria-2026/max]
    b: [urticaria-2026/up, urticaria-2026/oma]
    keep2: [urticaria-2026/daily]
    add: [urticaria-2026/oma, urticaria-2026/dup]
    c: [urticaria-2026/oma, urticaria-2026/cic]
    keep3: [urticaria-2026/daily]
    cic: [urticaria-2026/cic]
    flare: [urticaria-2026/short, urticaria-2026/nost]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Treating urticaria (hives)' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Urticaria"] --> h1["Second-generation antihistamine,<br/>one kind, every day<br/>if chronic"]
  start --> flare["Acute flare: a short steroid<br/>course may be considered,<br/>never long term"]
  h1 --> a{"Controlled?"}
  a -->|yes| keep["Continue"]
  a -->|no| up["Same antihistamine, up to<br/>4 times the dose"]
  up --> b{"Controlled?"}
  b -->|yes| keep2["Continue"]
  b -->|no| add["Add omalizumab; or dupilumab<br/>or remibrutinib if chronic<br/>spontaneous"]
  add --> c{"Controlled?"}
  c -->|yes| keep3["Continue"]
  c -->|no| cic["Ciclosporin<br/>3 to 5 mg/kg"]
```

Point at a box to see the recommendation behind it.

Higher doses of antihistamines, ciclosporin and some of the biologics may be outside the approved use in your country.
