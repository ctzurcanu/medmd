---
title: "Urine and respiratory cultures for fever in the surgical ICU"
license: cc-by-4.0
diagram:
  summary: "Target sampling to clinical findings in adult surgical intensive care. This addresses only two specimen types."
  topic: Emergencies and surgery
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Fever"}]
  specialties: ["Intensive care", "Surgery", "Infectious diseases"]
  systems: ["Whole body"]
  stages: ["Diagnosis"]
  patients: ["Adults"]
  boxes:
    n0: ["aast-icu-fever-2024/surgical-icu-fever-cultures-1"]
    n1: ["aast-icu-fever-2024/surgical-icu-fever-cultures-2"]
    n2: ["aast-icu-fever-2024/surgical-icu-fever-cultures-3"]
    n3: ["aast-icu-fever-2024/surgical-icu-fever-cultures-4"]
    n4: ["aast-icu-fever-2024/surgical-icu-fever-cultures-5"]
    n5: ["aast-icu-fever-2024/surgical-icu-fever-cultures-6"]
    n6: ["aast-icu-fever-2024/surgical-icu-fever-cultures-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Urine and respiratory cultures for fever in the surgical ICU" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["New fever in a surgical ICU<br/>patient. Assess for sepsis and<br/>potential sources without<br/>delaying urgent care"]
    n1{"Urinary symptoms suggesting<br/>infection or sepsis with no<br/>clear source after assessment?"}
    n2["Consider urinalysis and urine<br/>culture based on the clinical<br/>assessment"]
    n3["Avoid urine studies prompted<br/>only by fever or a urinary<br/>catheter"]
    n4{"New clinical syndrome<br/>suggesting pneumonia?"}
    n5["Assess for pneumonia and obtain<br/>appropriate respiratory samples"]
    n6["Avoid respiratory cultures for<br/>fever alone"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n2 --> n4
    n3 --> n4
    n4 -->|"Yes"| n5
    n4 -->|"No"| n6
```

Independent adaptation of selected text from [Nohra et al. (2024)](https://doi.org/10.1136/tsaco-2023-001303) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Decisions are condensed and reworded for this diagram.
