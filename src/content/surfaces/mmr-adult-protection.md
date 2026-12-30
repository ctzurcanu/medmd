---
title: "Checking adult MMR protection in Canada"
license: ogl-canada
diagram:
  summary: "Determine how many documented doses an adult needs for measles, mumps and rubella protection."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Measles"}, {"name": "Mumps"}, {"name": "Rubella"}]
  specialties: ["Public health", "General practice"]
  systems: ["Immune system"]
  stages: ["Prevention"]
  patients: ["Adults"]
  boxes:
    n0: ["cig-4-12/a412mmradultprotect1", "cig-4-14/mumps", "cig-4-20/rubella"]
    n1: ["cig-4-12/a412mmradultprotect2", "cig-4-14/mumps"]
    n2: ["cig-4-12/a412mmradultprotect2", "cig-4-14/mumps"]
    n3: ["cig-4-12/a412mmradultprotect2", "cig-4-14/mumps"]
    n4: ["cig-4-12/a412mmradultprotect2", "cig-4-14/mumps"]
    n5: ["cig-4-12/a412mmradultprotect2", "cig-4-14/mumps"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Checking adult MMR protection in Canada" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Count valid doses. One covers<br/>rubella alone. Check measles<br/>and mumps separately"]
    n1{"Health worker or military<br/>member?"}
    n2["If susceptible, target two<br/>doses for measles and mumps"]
    n3{"Born in 1970 or later?"}
    n4["For measles and mumps target<br/>two doses for international<br/>travel or post-secondary study,<br/>otherwise one if susceptible"]
    n5["If susceptible give one for<br/>international travel. Consider<br/>one for mumps in students"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
```

For earlier birth and susceptibility, give one dose for international travel and consider one for mumps in post-secondary students. For rubella alone, one MMR dose is sufficient. When two MMR doses are needed, separate them by at least four weeks. Assess live-vaccine contraindications, including pregnancy.

Adapted from the Canadian Immunization Guide for use in Canada. Check the current provincial or territorial guidance and product information.
