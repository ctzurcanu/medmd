---
title: "STI screening at entry to correctional facilities"
license: cdc-public-domain
diagram:
  summary: "Which tests to offer at intake and how local syphilis rates affect screening."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Sexually transmitted infections" }]
  specialties: ["Public health", "General practice"]
  systems: ["Reproductive system"]
  stages: ["Screening"]
  patients: ["People in correctional facilities"]
  boxes:
    start: [cdc-correctional-2021/intake]
    baseline: [cdc-correctional-2021/intake]
    age: [cdc-correctional-2021/infection]
    female: [cdc-correctional-2021/infection]
    male: [cdc-correctional-2021/infection]
    local: [cdc-correctional-2021/prevalence]
    decide: [cdc-correctional-2021/prevalence]
    link: [cdc-correctional-2021/intake]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "STI screening at entry to correctional facilities" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Entry to a juvenile or adult facility"]
  baseline["Offer opt-out HIV testing and screen for hepatitis B and C"]
  age{"Which intake group?"}
  female["Offer opt-out testing for chlamydia, gonorrhoea and trichomoniasis"]
  male["Offer opt-out testing for chlamydia and gonorrhoea"]
  local["Check local and facility rates of early syphilis"]
  decide["Use prevalence to decide on opt-out syphilis screening"]
  link["Before release, link ongoing HIV care or prevention to community services"]
  start --> baseline
  baseline --> age
  age -->|Female, 35 or younger| female
  age -->|Male, under 30| male
  age -->|Other ages| local
  female --> local
  male --> local
  local --> decide
  decide --> link
```

For US juvenile and adult facilities. Opt-out testing gives each person an opportunity to decline. The age thresholds apply to the listed routine intake screens. Other clinical indications may warrant testing.
