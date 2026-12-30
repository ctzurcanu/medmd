---
title: "Family testing for inherited retinal disease in Portugal"
license: cc-by-4.0
diagram:
  summary: "Use a symptomatic relative to establish the genetic finding before offering family testing."
  topic: Eyes, ears, nose and teeth
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Inherited retinal disease"}]
  specialties: ["Ophthalmology", "Medical genetics"]
  systems: ["Sense organs"]
  stages: ["Diagnosis"]
  patients: ["Children", "Adults"]
  boxes:
    n0: ["portugal-ird-2025/retinal-dystrophy-family-testing-1"]
    n1: ["portugal-ird-2025/retinal-dystrophy-family-testing-2"]
    n2: ["portugal-ird-2025/retinal-dystrophy-family-testing-3"]
    n3: ["portugal-ird-2025/retinal-dystrophy-family-testing-4"]
    n4: ["portugal-ird-2025/retinal-dystrophy-family-testing-5"]
    n5: ["portugal-ird-2025/retinal-dystrophy-family-testing-6"]
    n6: ["portugal-ird-2025/retinal-dystrophy-family-testing-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Family testing for inherited retinal disease in Portugal" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Start with an affected family<br/>member. Provide genetic<br/>counselling and send clinical<br/>findings, disease course and<br/>family history with the test"]
    n1{"Disease-causing variant<br/>consistent with the clinical<br/>findings?"}
    n2["Prioritise first-degree<br/>relatives and use inheritance<br/>patterns to guide the testing<br/>sequence"]
    n3["A familial variant for targeted<br/>testing remains unconfirmed.<br/>Review the index findings with<br/>genetics"]
    n4{"Is the relative currently<br/>unaffected?"}
    n5["Arrange counselling by a<br/>medical geneticist. Consider<br/>testing with clear benefit,<br/>validated testing and respect<br/>for individual choice"]
    n6["A suitably trained<br/>ophthalmologist may provide<br/>counselling for affected<br/>relatives"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n2 --> n4
    n4 -->|"Yes"| n5
    n4 -->|"No"| n6
```

Independent adaptation of selected text from [Marques et al. (2025)](https://doi.org/10.1111/cge.14691) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Decisions are condensed and reworded for this diagram.
