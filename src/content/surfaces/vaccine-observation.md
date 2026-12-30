---
title: "Observation after a vaccination"
license: ogl-canada
diagram:
  summary: "Choose an observation period and recognise when prompt emergency assessment is needed."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Vaccine allergy"}]
  specialties: ["Public health", "General practice"]
  systems: ["Immune system"]
  stages: ["Prevention"]
  patients: ["Adults", "Children"]
  boxes:
    n0: ["cig-2-4/a24vaccineobservat1"]
    n1: ["cig-2-4/a24vaccineobservat2"]
    n2: ["cig-2-4/a24vaccineobservat2"]
    n3: ["cig-2-4/a24vaccineobservat2"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Observation after a vaccination" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Before vaccination, was there<br/>a specific allergy concern<br/>cleared for vaccination?"}
    n1["Observe for 30 minutes<br/>after vaccination"]
    n2["Observe for at least 15 minutes<br/>after vaccination"]
    n3["Assess any new symptoms<br/>immediately. Activate emergency<br/>care for suspected anaphylaxis"]
    n0 -->|"Yes"| n1
    n0 -->|"No"| n2
    n1 --> n3
    n2 --> n3
```

For eligible recipients after screening. See [anaphylaxis](../anaphylaxis/) for emergency management.

Adapted from the Canadian Immunization Guide for use in Canada. Check the current provincial or territorial guidance and product information.
