---
title: "When oral HIV medicines cannot be swallowed"
license: us-government-work
diagram:
  summary: "Check tube compatibility before interrupting a complete oral regimen."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "HIV infection"}]
  specialties: ["Infectious diseases", "Pharmacy"]
  systems: ["Immune system"]
  stages: ["Treatment"]
  patients: ["Adults", "Adolescents"]
  boxes:
    n0: ["nih-hiv-adult/hiv-enteral-interruption-1"]
    n1: ["nih-hiv-adult/hiv-enteral-interruption-2"]
    n2: ["nih-hiv-adult/hiv-enteral-interruption-3"]
    n3: ["nih-hiv-adult/hiv-enteral-interruption-4"]
    n4: ["nih-hiv-adult/hiv-enteral-interruption-5"]
    n5: ["nih-hiv-adult/hiv-enteral-interruption-6"]
    n6: ["nih-hiv-adult/hiv-enteral-interruption-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "When oral HIV medicines cannot be swallowed" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["A patient on oral therapy<br/>cannot swallow medicines"]
    n1{"Can medication still be given<br/>by an enteral route?"}
    n2["Ask the HIV pharmacist or<br/>specialist about liquids,<br/>powders and which tablets may<br/>be crushed"]
    n3["Check enteral feeds for<br/>interactions with integrase<br/>inhibitors"]
    n4["Plan delivery of the complete<br/>effective regimen with the team"]
    n5["If interruption is unavoidable,<br/>hold all oral components<br/>together and minimise the gap"]
    n6["Once enteral treatment is<br/>possible, restart all<br/>components together"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n5
    n2 --> n3
    n3 --> n4
    n5 --> n6
```

Independent clinical draft based on US panel recommendations. Check the current guidance with the treating HIV team.
