---
title: "Rabies: treatment after an exposure"
license: cdc-public-domain
diagram:
  summary: "Wound care, immune globulin and the days of the vaccine."
  topic: Infections
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: Rabies }, { name: Post-exposure prophylaxis }]
  specialties: [Emergency medicine, General practice, Infectious diseases]
  systems: [Nervous system, Immune system]
  stages: [Prevention, Treatment]
  patients: [Adults, Children]
  boxes:
    start: [cdc-rabies-2026/wound]
    signs: [cdc-rabies-2026/late]
    ill: [cdc-rabies-2026/late]
    before: [cdc-rabies-2026/before, cdc-rabies-2026/hrig]
    v2: [cdc-rabies-2026/before]
    hrig: [cdc-rabies-2026/hrig]
    v4: [cdc-rabies-2026/vaccine]
    weak: [cdc-rabies-2026/immune]
    v5: [cdc-rabies-2026/immune]
    done: [cdc-rabies-2026/vaccine]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Rabies: treatment after an exposure" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: deltoid, label: "Deltoid muscle", latin: "m. deltoideus", select: ["ZA:collection:Deltoid muscle"] }
links:
  - { from: 'box:v4', to: deltoid, type: shown-on-body }
  - { from: 'box:v2', to: deltoid, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Exposure to rabies: wash the wounds at once with soap and water"]
  signs{"Signs of rabies already?"}
  ill(["Too late for prophylaxis: emergency care"])
  before{"Vaccinated against rabies before?"}
  v2(["Vaccine on days 0 and 3, no immune globulin"])
  hrig["Immune globulin 20 IU/kg, in and around the wounds"]
  v4["Vaccine on days 0, 3, 7 and 14, in the deltoid"]
  weak{"Weak immunity?"}
  v5(["Fifth dose on day 28"])
  done(["Complete"])
  start --> signs
  signs -->|"yes"| ill
  signs -->|"no"| before
  before -->|"yes"| v2
  before -->|"no"| hrig
  hrig --> v4
  v4 --> weak
  weak -->|"yes"| v5
  weak -->|"no"| done
```

Whether an animal contact counts as an exposure is decided first, with the local health department. That step is not drawn here.
