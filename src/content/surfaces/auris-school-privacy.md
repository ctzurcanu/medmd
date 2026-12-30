---
title: "Sharing a child’s Candida auris status"
license: cc-by-4.0
diagram:
  summary: "Protect confidentiality when a school or residential programme needs to coordinate care."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Candida auris colonisation"}]
  specialties: ["Paediatrics", "Infection control"]
  systems: ["Whole body"]
  stages: ["Prevention"]
  patients: ["Children"]
  boxes:
    n0: ["shea-auris-2026/auris-school-privacy-1"]
    n1: ["shea-auris-2026/auris-school-privacy-2"]
    n2: ["shea-auris-2026/auris-school-privacy-3"]
    n3: ["shea-auris-2026/auris-school-privacy-4"]
    n4: ["shea-auris-2026/auris-school-privacy-5"]
    n5: ["shea-auris-2026/auris-school-privacy-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Sharing a child’s Candida auris status" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Consider whether staff in a<br/>non-healthcare setting need to<br/>know a child’s colonisation<br/>status"]
    n1["Discuss any specific public<br/>health request with the family<br/>and public health team"]
    n2{"Has the caregiver consented to<br/>disclosure?"}
    n3{"Does the person provide medical<br/>or device care or manage<br/>uncontrolled body fluid spills?"}
    n4["Limit sharing to the relevant<br/>staff and care purpose"]
    n5["Avoid routine disclosure to<br/>school or residential staff"]
    n0 --> n1
    n1 --> n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n5
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
```

Adapted as a clinical flowchart from Murray, Hakim, Ilboudo et al., Antimicrobial Stewardship & Healthcare Epidemiology (2026), [Infection prevention and control of Candida auris in pediatric settings](https://doi.org/10.1017/ash.2026.10419), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The selection, wording and layout are MedMD’s.
