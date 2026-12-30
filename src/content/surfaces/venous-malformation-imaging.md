---
title: "Imaging a suspected venous malformation"
license: cc-by-4.0
diagram:
  summary: "Define flow and deeper involvement before intervention."
  topic: Heart and circulation
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Venous malformation"}]
  specialties: ["Vascular surgery", "Radiology"]
  systems: ["Cardiovascular system"]
  stages: ["Diagnosis"]
  patients: ["Children", "Adults"]
  boxes:
    n0: ["vascern-venous/venous-malformation-imaging-1"]
    n1: ["vascern-venous/venous-malformation-imaging-2"]
    n2: ["vascern-venous/venous-malformation-imaging-3"]
    n3: ["vascern-venous/venous-malformation-imaging-4"]
    n4: ["vascern-venous/venous-malformation-imaging-5"]
    n5: ["vascern-venous/venous-malformation-imaging-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Imaging a suspected venous malformation" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Examine the suspected lesion<br/>and use ultrasound beyond the<br/>visible margins"]
    n1{"Does ultrasound confirm a<br/>slow-flow lesion?"}
    n2{"Is an intervention being<br/>considered or the extent<br/>unclear?"}
    n3["Map the full lesion and nearby<br/>nerves, muscles, tendons and<br/>organs with MRI before planning<br/>treatment"]
    n4["Reassess venous, lymphatic and<br/>fast-flow alternatives with<br/>specialist imaging"]
    n5["Review symptoms and clinical<br/>evolution with the vascular<br/>anomalies team"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No or uncertain"| n4
    n2 -->|"Yes"| n3
    n2 -->|"No"| n5
    n4 --> n3
```

Independent English flowchart adapted from the [working group article by Dompmartin et al.](https://doi.org/10.1097/JOVA.0000000000000064) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Decisions are selected and reworded from the text. Consult a specialist centre for individual care.
