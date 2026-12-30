---
title: "A forehead port-wine birthmark in a child"
license: cc-by-4.0
diagram:
  summary: "Plan eye surveillance and neurological assessment even if the child has no symptoms."
  topic: Heart and circulation
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Capillary malformation"}]
  specialties: ["Dermatology", "Neurology", "Ophthalmology"]
  systems: ["Cardiovascular system", "Skin"]
  stages: ["Diagnosis", "Follow-up"]
  patients: ["Infants", "Children"]
  boxes:
    n0: ["vascern-capillary/forehead-port-wine-1"]
    n1: ["vascern-capillary/forehead-port-wine-2"]
    n2: ["vascern-capillary/forehead-port-wine-3"]
    n3: ["vascern-capillary/forehead-port-wine-4"]
    n4: ["vascern-capillary/forehead-port-wine-5"]
    n5: ["vascern-capillary/forehead-port-wine-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "A forehead port-wine birthmark in a child" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Child with a forehead port-wine<br/>birthmark"]
    n1["Refer to neurology and<br/>ophthalmology because of<br/>Sturge-Weber risk"]
    n2["Check vision, intraocular<br/>pressure and the dilated eye<br/>and arrange follow-up for<br/>delayed glaucoma"]
    n3{"Seizures, stroke-like events,<br/>headaches or cognitive<br/>concerns?"}
    n4["Arrange urgent clinical<br/>assessment and specialist brain<br/>MRI with appropriate sequences"]
    n5["Discuss the limitations of<br/>screening MRI with neurology<br/>since early imaging can miss<br/>disease"]
    n0 --> n1
    n1 --> n2
    n2 --> n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
```

Independent English flowchart adapted from the [working group article by Baselga et al.](https://doi.org/10.1097/jova.0000000000000102) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Decisions are selected and reworded from the text. Consult a specialist centre for individual care.
