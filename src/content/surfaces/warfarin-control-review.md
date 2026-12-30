---
title: "Poor warfarin control in atrial fibrillation"
license: cc-by-nc-sa-4.0
diagram:
  summary: "Assess six months of INR results and recognise when anticoagulation needs reassessment."
  topic: Heart and circulation
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Atrial fibrillation"}]
  specialties: ["Cardiology", "Haematology"]
  systems: ["Cardiovascular system", "Blood"]
  stages: ["Follow-up"]
  patients: ["Adults"]
  boxes:
    n0: ["ietsi-5011/warfarin-control-review-1"]
    n1: ["ietsi-5011/warfarin-control-review-2"]
    n2: ["ietsi-5011/warfarin-control-review-3"]
    n3: ["ietsi-5011/warfarin-control-review-4"]
    n4: ["ietsi-5011/warfarin-control-review-5"]
    n5: ["ietsi-5011/warfarin-control-review-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Poor warfarin control in atrial fibrillation" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Monitor INR closely until<br/>stable then monthly and review<br/>time in range at each visit"]
    n1["Exclude the first 6 weeks when<br/>estimating time in range and<br/>use at least 6 months of<br/>maintenance data"]
    n2{"In the past 6 months were two<br/>INR values above 5, one above 8<br/>or two below 1.5?"}
    n3{"Was time in therapeutic range<br/>below 65 percent?"}
    n4["Reassess poor control, address<br/>contributing factors and weigh<br/>appropriate alternatives if it<br/>persists"]
    n5["Continue periodic INR review<br/>and reassess sooner after<br/>relevant clinical changes"]
    n0 --> n1
    n1 --> n2
    n2 -->|"Yes"| n4
    n2 -->|"No"| n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
```

Adapted from [EsSalud, IETSI, Peru (2023)](https://repositorio.essalud.gob.pe/handle/20.500.12959/5011) under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). MedMD selected, translated and redrew these decisions. This draft reflects the cited Peruvian edition.
