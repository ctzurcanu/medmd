---
title: "Tetanus: vaccine and immune globulin after a wound"
license: cdc-public-domain
diagram:
  summary: "By wound and vaccination history: vaccine, immune globulin, both or neither."
  topic: Infections
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: Tetanus }, { name: Wounds and injuries }]
  specialties: [Emergency medicine, General practice, Surgery]
  systems: [Nervous system, Skin]
  stages: [Prevention]
  patients: [Adults, Children]
  boxes:
    start: none
    full: [cdc-tetanus-2026/unknown]
    major0: [cdc-tetanus-2026/unknown]
    both: [cdc-tetanus-2026/unknown, cdc-tetanus-2026/tig]
    vac0: [cdc-tetanus-2026/unknown]
    major: [cdc-tetanus-2026/dirty, cdc-tetanus-2026/clean]
    five: [cdc-tetanus-2026/dirty]
    ten: [cdc-tetanus-2026/clean]
    vac5: [cdc-tetanus-2026/dirty]
    vac10: [cdc-tetanus-2026/clean]
    none: [cdc-tetanus-2026/dirty, cdc-tetanus-2026/clean]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Tetanus: vaccine and immune globulin after a wound" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: deltoid, label: "Deltoid muscle", latin: "m. deltoideus", select: ["ZA:collection:Deltoid muscle"] }
links:
  - { from: 'box:vac10', to: deltoid, type: shown-on-body }
  - { from: 'box:vac5', to: deltoid, type: shown-on-body }
  - { from: 'box:vac0', to: deltoid, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Person with a wound"]
  full{"Primary vaccination complete?"}
  major0{"Dirty or major wound?"}
  both(["Vaccine and immune globulin 250 units"])
  vac0(["Vaccine only"])
  major{"Dirty or major wound?"}
  five{"Last dose 5 years ago or more?"}
  ten{"Last dose 10 years ago or more?"}
  vac5(["Vaccine"])
  vac10(["Vaccine"])
  none(["No vaccine"])
  start --> full
  full -->|"no or unknown"| major0
  major0 -->|"yes"| both
  major0 -->|"no"| vac0
  full -->|"yes"| major
  major -->|"yes"| five
  major -->|"no"| ten
  five -->|"yes"| vac5
  five -->|"no"| none
  ten -->|"yes"| vac10
  ten -->|"no"| none
```

**HIV or severe immunodeficiency:** with a dirty or major wound, immune globulin is given whatever the vaccination history.
