---
title: "Reporting a possible vaccine adverse event"
license: ogl-canada
diagram:
  summary: "Determine whether an event warrants prompt public health notification without waiting for proof of causality."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Adverse event following immunisation"}]
  specialties: ["Public health", "General practice"]
  systems: ["Immune system"]
  stages: ["Follow-up"]
  patients: ["Adults", "Children"]
  boxes:
    n0: ["cig-2-aefi/criteria"]
    n1: ["cig-2-aefi/urgent"]
    n2: ["cig-2-aefi/urgent"]
    n3: ["cig-2-aefi/criteria"]
    n4: ["cig-2-aefi/criteria"]
    n5: ["cig-2-aefi/criteria"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Reporting a possible vaccine adverse event" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["After clinical care, assess<br/>timing and other explanations"]
    n1{"Serious event after<br/>vaccination?"}
    n2["Report without delay to the<br/>appropriate public health<br/>authority"]
    n3{"Plausible timing with no clear<br/>alternative cause?"}
    n4["Report unexpected events.<br/>Routine mild fever or<br/>injection-site reactions need<br/>no report"]
    n5["Review the event under the<br/>local surveillance protocol"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n3 -->|"Yes"| n4
    n3 -->|"Unclear"| n5
```

Adapted from the Canadian Immunization Guide for use in Canada. Check the current provincial or territorial guidance and product information.
