---
title: "Donovanosis: healing, relapse and partner care"
license: cdc-public-domain
diagram:
  summary: "How to follow a confirmed case of granuloma inguinale and evaluate recent partners."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Granuloma inguinale" }, { name: "Genital ulcer" }]
  specialties: [Sexual health, "Infectious diseases", "Dermatology"]
  systems: ["Reproductive system", "Skin"]
  stages: ["Treatment", "Follow-up"]
  patients: ["Adults"]
  boxes:
    start: [cdc-donovanosis-2021/sites]
    testing: [cdc-donovanosis-2021/hiv]
    response: [cdc-donovanosis-2021/response]
    more: [cdc-donovanosis-2021/response]
    review: [cdc-donovanosis-2021/healing]
    partners: [cdc-donovanosis-2021/partners]
    offer: [cdc-donovanosis-2021/partners]
    benefit: [cdc-donovanosis-2021/partners]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Donovanosis: healing, relapse and partner care" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: urogenital, label: "Urogenital region of the perineum", select: ["ZA:Urogenital region.l","ZA:Urogenital region.r"], view: inferior }
links:
  - { from: 'box:start', to: urogenital, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Confirmed donovanosis with<br/>genital or perineal ulcers"]
  testing["Test for HIV"]
  response{"Improving in the first<br/>few days of treatment?"}
  more["Consider adding<br/>another antibiotic"]
  review(["Follow until all signs<br/>and symptoms resolve"])
  partners["Sex partners in the 60 days<br/>before symptoms began"]
  offer["Examine and offer treatment"]
  benefit(["Benefit is uncertain if the partner<br/>has no signs or symptoms"])
  start --> testing
  start --> partners
  testing --> response
  response -->|no| more
  more --> review
  response -->|yes| review
  partners --> offer
  offer --> benefit
```

Donovanosis can cause slowly enlarging, painless ulcers that bleed easily. Relapse is possible 6–18 months after apparently successful treatment.
