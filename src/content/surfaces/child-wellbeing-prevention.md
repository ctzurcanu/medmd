---
title: "Preventing anxiety and depression in children"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "Distinguish support for all children from a targeted offer when a parent has a mental health condition."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Anxiety"}, {"name": "Depression"}]
  specialties: ["Child and adolescent psychiatry", "Paediatrics"]
  systems: ["Mental health"]
  stages: ["Prevention"]
  patients: ["Children", "Adolescents"]
  boxes:
    step0: ["who-mhgap-2023/CAMH2.1"]
    step1: ["who-mhgap-2023/CAMH2.2"]
    step2: ["who-mhgap-2023/CAMH2.2"]
    step3: ["who-mhgap-2023/CAMH2.1"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Preventing anxiety and depression in children" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    step0["Consider programs to support<br/>emotional regulation"]
    step1{"Does a parent have a mental<br/>health condition?"}
    step2["Offer targeted cognitive,<br/>educational and family<br/>support"]
    step3["Use suitable school,<br/>activity, family or social<br/>skills programs"]
    step0 --> step1
    step1 -->|"Yes"| step2
    step1 -->|"No"| step3
```

See the [WHO mhGAP recommendations](https://www.ncbi.nlm.nih.gov/sites/books/NBK598420/) and the implementation remarks for CAMH2.1, CAMH2.2.
