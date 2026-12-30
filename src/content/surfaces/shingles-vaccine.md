---
title: "Recombinant shingles vaccination"
license: ogl-canada
diagram:
  summary: "Assess prior shingles, previous live vaccine and upcoming immunosuppression."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Herpes zoster"}]
  specialties: ["Public health", "General practice"]
  systems: ["Immune system"]
  stages: ["Prevention"]
  patients: ["Adults"]
  boxes:
    n0: ["cig-4-8/a48shinglesvaccine1"]
    n1: ["cig-4-8/a48shinglesvaccine2"]
    n2: ["cig-4-8/a48shinglesvaccine2"]
    n3: ["cig-4-8/a48shinglesvaccine2"]
    n4: ["cig-4-8/a48shinglesvaccine2"]
    n5: ["cig-4-8/a48shinglesvaccine2"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Recombinant shingles vaccination" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"After active shingles has<br/>resolved, is the adult<br/>immunocompromised or expecting<br/>immunosuppression?"}
    n1["From 18 years plan two doses.<br/>Aim to complete 14 days before<br/>immunosuppressive therapy"]
    n2{"Age at least 50?"}
    n3["Usually 2–6 months apart. If<br/>accelerated protection is<br/>needed allow at least 4 weeks"]
    n4["Allow at least one year after<br/>prior shingles or live vaccine.<br/>Give two doses 2–6 months apart"]
    n5["Outside this routine age<br/>indication"]
    n0 -->|"Yes"| n1
    n0 -->|"No"| n2
    n1 --> n3
    n2 -->|"Yes"| n4
    n2 -->|"No"| n5
```

Adapted from the Canadian Immunization Guide for use in Canada. Check the current provincial or territorial guidance and product information.
