---
title: 'Stopping sleeping pills and tranquillisers'
license: cc-by-4.0
diagram:
  summary: 'Benzodiazepines: slowly, never at once.'
  topic: Mental health and substance use
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Benzodiazepine dependence' }]
  specialties: [Psychiatry, General practice]
  systems: [Nervous system]
  stages: [Treatment]
  patients: [Adults, Older adults]
  boxes:
    start: [asam-bzd-2025/rev]
    worth: [asam-bzd-2025/rev, asam-bzd-2025/old]
    keep: [asam-bzd-2025/rev]
    safe: [asam-bzd-2025/hosp, asam-bzd-2025/not]
    hosp: [asam-bzd-2025/hosp]
    cut: [asam-bzd-2025/five, asam-bzd-2025/cbt]
    sym: [asam-bzd-2025/slow]
    pause: [asam-bzd-2025/slow]
    next: [asam-bzd-2025/five]
    end1: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Stopping sleeping pills and tranquillisers' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: brain, label: Brain, latin: 'encephalon', select: ['ZA:collection:Brain'], view: side }
links:
  - { from: 'box:start', to: brain, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Benzodiazepine taken<br/>every day for weeks"] --> worth{"More harm<br/>than benefit?"}
  worth -->|no| keep["Lowest dose;<br/>review often"]
  worth -->|yes| safe{"High risk, such as earlier<br/>withdrawal seizures?"}
  safe -->|yes| hosp["Taper in hospital"]
  safe -->|no| cut["5–10% less every 2–4 weeks;<br/>therapy alongside"]
  cut --> sym{"Hard<br/>symptoms?"}
  sym -->|yes| pause["Pause or slow down"]
  sym -->|no| next["Next step; never over<br/>25% in 2 weeks"]
  pause --> next
  next --> end1["Until stopped, or the<br/>lowest dose that works"]
```

Point at a box to see the recommendation behind it.

After years on a high dose, steps of 5 to 10% every 6 to 8 weeks may be needed.
