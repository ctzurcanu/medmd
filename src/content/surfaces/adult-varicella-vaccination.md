---
title: "Varicella susceptibility in adults"
license: ogl-canada
diagram:
  summary: "Use age and documented susceptibility to distinguish varicella prevention from shingles vaccination."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Varicella"}]
  specialties: ["Public health", "General practice"]
  systems: ["Immune system"]
  stages: ["Prevention"]
  patients: ["Adults"]
  boxes:
    n0: ["cig-4-24/a424adultvaricellav1"]
    n1: ["cig-4-24/a424adultvaricellav2"]
    n2: ["cig-4-24/a424adultvaricellav2"]
    n3: ["cig-4-24/a424adultvaricellav2"]
    n4: ["cig-4-24/a424adultvaricellav2"]
    n5: ["cig-4-24/a424adultvaricellav2"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Varicella susceptibility in adults" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Healthy nonpregnant adult<br/>eligible for live vaccine. Age?"}
    n1{"Meets immunity criteria?"}
    n2{"Susceptible on previous<br/>antibody testing?"}
    n3["Complete two single-antigen<br/>varicella doses at least 4<br/>weeks apart"]
    n4["No varicella catch-up required"]
    n5["Assess shingles protection"]
    n0 -->|"Under 50"| n1
    n0 -->|"50 or older"| n2
    n1 -->|"No"| n3
    n1 -->|"Yes"| n4
    n2 -->|"Yes"| n3
    n2 -->|"No"| n5
```

See [shingles vaccination](../shingles-vaccine/) for a different indication.

Adapted from the Canadian Immunization Guide for use in Canada. Check the current provincial or territorial guidance and product information.
