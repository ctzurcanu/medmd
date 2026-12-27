---
title: 'Premature ejaculation'
license: cc-by-nc-4.0
diagram:
  summary: 'Lifelong or new, and what helps.'
  topic: Sexual health
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Premature ejaculation' }]
  specialties: [Urology, General practice]
  systems: [Reproductive system]
  stages: [Treatment]
  patients: [Men]
  boxes:
    start: none
    new: [gaf-pe-2025/acq]
    cause: [gaf-pe-2025/acq]
    rx: [gaf-pe-2025/one, gaf-pe-2025/beh]
    ok: [gaf-pe-2025/ssri]
    day: [gaf-pe-2025/ssri]
    go: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Premature ejaculation' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Ejaculation much sooner than wished,<br/>and it causes distress"] --> new{"Began later<br/>in life?"}
  new -->|yes| cause["Look for erection trouble,<br/>thyroid, prostatitis"]
  new -->|no, always| rx["Dapoxetine before sex, or numbing<br/>cream; behavioural therapy"]
  cause --> rx
  rx --> ok{"Better?"}
  ok -->|no| day["SSRI every day;<br/>never stop suddenly"]
  ok -->|yes| go["Use as needed"]
```

Point at a box to see the recommendation behind it.

The causes named in the box are general knowledge, not taken from the part that was read. Dapoxetine is not sold in every country.
