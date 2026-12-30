---
title: "Treating cutaneous lupus"
license: cc-by-4.0
diagram:
  summary: "Choose local treatment by skin site and reassess persistent disease."
  topic: Bones, joints and pain
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Systemic lupus erythematosus"}]
  specialties: ["Rheumatology"]
  systems: ["Immune system", "Skin"]
  stages: ["Treatment"]
  patients: ["Adults"]
  boxes:
    n0: ["saudi-sle/lupus-skin-care-1"]
    n1: ["saudi-sle/lupus-skin-care-2"]
    n2: ["saudi-sle/lupus-skin-care-3"]
    n3: ["saudi-sle/lupus-skin-care-4"]
    n4: ["saudi-sle/lupus-skin-care-5"]
    n5: ["saudi-sle/lupus-skin-care-6"]
    n6: ["saudi-sle/lupus-skin-care-7"]
    n7: ["saudi-sle/lupus-skin-care-8"]
    n8: ["saudi-sle/lupus-skin-care-9"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Treating cutaneous lupus" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Cutaneous lupus in an adult<br/>with systemic disease"]
    n1["Discuss smoking cessation,<br/>vitamin D and SPF 50 or higher<br/>before sun exposure"]
    n2{"Is the affected skin at high<br/>risk of steroid damage, as on<br/>the face?"}
    n3["Consider a topical calcineurin<br/>inhibitor to spare steroids"]
    n4["Select a topical corticosteroid<br/>or calcineurin inhibitor"]
    n5["Where suitable, include an<br/>antimalarial. Prefer<br/>hydroxychloroquine"]
    n6{"Is skin disease controlled?"}
    n7["Monitor benefit and local<br/>toxicity"]
    n8["Review second-line systemic<br/>options with the specialist,<br/>including suitability for<br/>methotrexate"]
    n0 --> n1
    n1 --> n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
    n3 --> n5
    n4 --> n5
    n5 --> n6
    n6 -->|"Yes"| n7
    n6 -->|"No"| n8
```

Adapted as a clinical flowchart from Al-Jedai et al., Current Rheumatology Reviews, [Saudi National Clinical Practice Guidelines for Management of Adult Systemic Lupus Erythematosus](https://doi.org/10.2174/0115733971275638240429063041), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The selection, wording and layout are MedMD’s.
