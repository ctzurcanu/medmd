---
title: "Antiphospholipid antibodies in lupus"
license: cc-by-4.0
diagram:
  summary: "Distinguish primary prevention from a history of thrombosis or pregnancy complications."
  topic: Bones, joints and pain
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Systemic lupus erythematosus"}]
  specialties: ["Rheumatology"]
  systems: ["Immune system"]
  stages: ["Screening", "Prevention"]
  patients: ["Adults"]
  boxes:
    n0: ["saudi-sle/lupus-antiphospholipid-risk-1"]
    n1: ["saudi-sle/lupus-antiphospholipid-risk-2"]
    n2: ["saudi-sle/lupus-antiphospholipid-risk-3"]
    n3: ["saudi-sle/lupus-antiphospholipid-risk-4"]
    n4: ["saudi-sle/lupus-antiphospholipid-risk-5"]
    n5: ["saudi-sle/lupus-antiphospholipid-risk-6"]
    n6: ["saudi-sle/lupus-antiphospholipid-risk-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Antiphospholipid antibodies in lupus" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Check antiphospholipid<br/>antibodies at lupus diagnosis"]
    n1{"Established antiphospholipid<br/>syndrome with prior thrombosis<br/>or pregnancy morbidity?"}
    n2["Plan secondary prevention as<br/>for primary antiphospholipid<br/>syndrome"]
    n3{"Multiple positive tests for<br/>different antibodies or<br/>persistent moderate to high<br/>titres?"}
    n4["Weigh bleeding risk against<br/>additional vascular and<br/>clotting risks"]
    n5["Consider aspirin for primary<br/>prevention if the balance<br/>favours it"]
    n6["Continue vascular risk review<br/>without assuming an indication<br/>for aspirin"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n6
    n4 --> n5
```

Adapted as a clinical flowchart from Al-Jedai et al., Current Rheumatology Reviews, [Saudi National Clinical Practice Guidelines for Management of Adult Systemic Lupus Erythematosus](https://doi.org/10.2174/0115733971275638240429063041), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The selection, wording and layout are MedMD’s.
