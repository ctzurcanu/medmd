---
title: 'Creeping eruption (hookworm larvae in the skin)'
license: cdc-public-domain
diagram:
  summary: 'Winding itchy track after a beach holiday.'
  topic: Skin and allergy
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Cutaneous larva migrans' }]
  specialties: [Dermatology, General practice, Travel medicine]
  systems: [Skin]
  stages: [Treatment]
  patients: [Adults, Children]
  boxes:
    start: none
    want: [cdc-clm-2024/self]
    wait: [cdc-clm-2024/self]
    age: [cdc-clm-2024/top]
    top: [cdc-clm-2024/top]
    rx: [cdc-clm-2024/alb, cdc-clm-2024/iver]
    re: [cdc-clm-2024/re]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Creeping eruption (hookworm larvae in the skin)' }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
  start["Itchy winding track<br/>in the skin"] --> want{"Troublesome<br/>or infected?"}
  want -->|no| wait["Usually gone within<br/>5–6 weeks"]
  want -->|yes| age{"Under 2 years or<br/>under 15 kg?"}
  age -->|yes| top["Treatment on<br/>the skin"]
  age -->|no| rx["Albendazole 3–7 days, or<br/>ivermectin once"]
  rx --> re["Severe or back again:<br/>more doses"]
```

Point at a box to see the recommendation behind it.

The larvae come from the droppings of dogs and cats in sand or soil and cannot finish their life in people.
