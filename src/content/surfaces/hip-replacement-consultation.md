---
title: "Considering total hip replacement for osteoarthritis"
license: cc-by-4.0
diagram:
  summary: "Check the German consensus criteria before a shared decision about total hip replacement."
  topic: Bones, joints and pain
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Hip osteoarthritis"}]
  specialties: ["Orthopaedics"]
  systems: ["Musculoskeletal system"]
  stages: ["Treatment"]
  patients: ["Adults"]
  boxes:
    n0: ["ekit-hip-2022/hip-replacement-consultation-1"]
    n1: ["ekit-hip-2022/hip-replacement-consultation-2"]
    n2: ["ekit-hip-2022/hip-replacement-consultation-3"]
    n3: ["ekit-hip-2022/hip-replacement-consultation-4"]
    n4: ["ekit-hip-2022/hip-replacement-consultation-5"]
    n5: ["ekit-hip-2022/hip-replacement-consultation-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Considering total hip replacement for osteoarthritis" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Confirm hip osteoarthritis<br/>clinically and<br/>radiographically. Document<br/>symptoms and quality of life<br/>with validated measures"]
    n1{"Confirmed disease with<br/>documented burden and<br/>inadequate response to<br/>non-surgical care over the last<br/>three months?"}
    n2{"Any contraindication to<br/>surgery?"}
    n3["Address unmet requirements<br/>before recommending replacement"]
    n4["Review modifiable risks and how<br/>likely surgery is to achieve<br/>the individual’s goals"]
    n5["Discuss options together and<br/>document the decision"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
    n4 --> n5
```

Independent adaptation of selected text from [Lützner et al. (2022)](https://doi.org/10.3390/medicina58050574) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Decisions are condensed and reworded for this diagram.
