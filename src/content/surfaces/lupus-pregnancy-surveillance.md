---
title: "Monitoring lupus in pregnancy"
license: cc-by-4.0
diagram:
  summary: "Coordinate maternal surveillance and assess the need for pre-eclampsia and thrombosis prevention."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Systemic lupus erythematosus"}]
  specialties: ["Obstetrics", "Rheumatology"]
  systems: ["Immune system", "Reproductive system"]
  stages: ["Prevention", "Follow-up"]
  patients: ["Pregnant women"]
  boxes:
    n0: ["saudi-sle/lupus-pregnancy-surveillance-1"]
    n1: ["saudi-sle/lupus-pregnancy-surveillance-2"]
    n2: ["saudi-sle/lupus-pregnancy-surveillance-3"]
    n3: ["saudi-sle/lupus-pregnancy-surveillance-4"]
    n4: ["saudi-sle/lupus-pregnancy-surveillance-5"]
    n5: ["saudi-sle/lupus-pregnancy-surveillance-6"]
    n6: ["saudi-sle/lupus-pregnancy-surveillance-7"]
    n7: ["saudi-sle/lupus-pregnancy-surveillance-8"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Monitoring lupus in pregnancy" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Coordinate high-risk<br/>obstetrics, rheumatology and<br/>medical care. Add nephrology<br/>when needed"]
    n1["Track blood pressure, kidney<br/>function, C3, C4 and<br/>anti-double-stranded DNA<br/>antibodies"]
    n2["Review hydroxychloroquine<br/>unless contraindicated and<br/>minimise steroid exposure"]
    n3{"Antiphospholipid syndrome<br/>present?"}
    n4["Assess low-dose aspirin with<br/>heparin under specialist care"]
    n5{"Increased pre-eclampsia risk,<br/>especially nephritis or<br/>antiphospholipid antibodies?"}
    n6["Assess suitability for low-dose<br/>aspirin"]
    n7["Review prevention with the<br/>obstetric team and continue<br/>flare surveillance"]
    n0 --> n1
    n1 --> n2
    n2 --> n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
    n5 -->|"Yes"| n6
    n5 -->|"Uncertain"| n7
```

Adapted as a clinical flowchart from Al-Jedai et al., Current Rheumatology Reviews, [Saudi National Clinical Practice Guidelines for Management of Adult Systemic Lupus Erythematosus](https://doi.org/10.2174/0115733971275638240429063041), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The selection, wording and layout are MedMD’s.
