---
title: 'Nephrotic syndrome in children'
license: cc-by-4.0
diagram:
  summary: 'Prednisolone, and what the answer means.'
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Nephrotic syndrome' }]
  specialties: [Nephrology, Paediatrics]
  systems: [Urinary system]
  stages: [Treatment]
  patients: [Children]
  boxes:
    start: [ipna-ssns-2022/def]
    pr: [ipna-ssns-2022/pred]
    rem: [ipna-ssns-2022/rem]
    alt: [ipna-ssns-2022/pred]
    res: none
    rel: [ipna-ssns-2022/rel]
    many: [ipna-ssns-2022/spa]
    sp: [ipna-ssns-2022/spa]
    ok: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Nephrotic syndrome in children' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: kidneys, label: Kidneys, latin: 'renes', select: ['ZA:Kidney.l', 'ZA:Kidney.r'], view: back }
links:
  - { from: 'box:start', to: kidneys, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Swelling, much protein in the urine,<br/>low albumin"] --> pr["Prednisolone every day<br/>for 4–6 weeks"]
  pr --> rem{"Protein gone<br/>within 4 weeks?"}
  rem -->|no| res["Resistant: kidney<br/>specialist"]
  rem -->|yes| alt["Every other day for the<br/>same number of weeks"]
  alt --> rel{"Comes back?"}
  rel -->|no| ok["Follow-up"]
  rel -->|yes| many["Prednisolone until clear, then<br/>4 weeks every other day"]
  many -->|again and again| sp["Specialist: steroid-<br/>sparing medicine"]
```

Point at a box to see the recommendation behind it.

For ages 1 to 18, and for infants over 3 months without another cause.
