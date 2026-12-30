---
title: "Family visits in paediatric long-term care"
license: cc-by-4.0
diagram:
  summary: "Review visitor health and crowding with the local team and decide when temporary limits need discussion."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Candida auris colonisation"}]
  specialties: ["Paediatrics", "Infection control"]
  systems: ["Whole body"]
  stages: ["Prevention"]
  patients: ["Children"]
  boxes:
    n0: ["shea-auris-2026/auris-caregiver-visits-1"]
    n1: ["shea-auris-2026/auris-caregiver-visits-2"]
    n2: ["shea-auris-2026/auris-caregiver-visits-3"]
    n3: ["shea-auris-2026/auris-caregiver-visits-4"]
    n4: ["shea-auris-2026/auris-caregiver-visits-5"]
    n5: ["shea-auris-2026/auris-caregiver-visits-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Family visits in paediatric long-term care" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Plan visits for a child in<br/>rehabilitation or long-term<br/>care with Candida auris"]
    n1["Agree sibling visits and visits<br/>by affected caregivers with<br/>infection prevention and public<br/>health partners"]
    n2["Review visitor vulnerability<br/>and available bedside space.<br/>Limit crowding"]
    n3{"Is there an outbreak?"}
    n4["Ask local infection prevention<br/>and public health teams about<br/>temporary visiting limits"]
    n5["Follow the agreed visiting plan<br/>and review changes in risk"]
    n0 --> n1
    n1 --> n2
    n2 --> n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
```

Adapted as a clinical flowchart from Murray, Hakim, Ilboudo et al., Antimicrobial Stewardship & Healthcare Epidemiology (2026), [Infection prevention and control of Candida auris in pediatric settings](https://doi.org/10.1017/ash.2026.10419), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The selection, wording and layout are MedMD’s.
