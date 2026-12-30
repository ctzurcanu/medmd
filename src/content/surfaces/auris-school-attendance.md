---
title: "School attendance and Candida auris colonisation"
license: cc-by-4.0
diagram:
  summary: "Distinguish colonisation alone from an open wound with uncontrolled drainage."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Candida auris colonisation"}]
  specialties: ["Paediatrics", "Infection control"]
  systems: ["Whole body"]
  stages: ["Prevention"]
  patients: ["Children"]
  boxes:
    n0: ["shea-auris-2026/auris-school-attendance-1"]
    n1: ["shea-auris-2026/auris-school-attendance-2"]
    n2: ["shea-auris-2026/auris-school-attendance-3"]
    n3: ["shea-auris-2026/auris-school-attendance-4"]
    n4: ["shea-auris-2026/auris-school-attendance-5"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "School attendance and Candida auris colonisation" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["A child with Candida auris<br/>colonisation attends school or<br/>early childcare"]
    n1{"Does an open wound drain?"}
    n2{"Can drainage be contained with<br/>a clean, dry dressing?"}
    n3["Defer attendance until drainage<br/>is contained. Reassess when the<br/>wound can be covered"]
    n4["Allow attendance. Colonisation<br/>alone does not justify<br/>exclusion"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n4
    n2 -->|"Yes"| n4
    n2 -->|"No"| n3
```

Adapted as a clinical flowchart from Murray, Hakim, Ilboudo et al., Antimicrobial Stewardship & Healthcare Epidemiology (2026), [Infection prevention and control of Candida auris in pediatric settings](https://doi.org/10.1017/ash.2026.10419), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The selection, wording and layout are MedMD’s.
