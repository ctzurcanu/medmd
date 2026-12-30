---
title: "Benzodiazepines in acute and ongoing anxiety"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "For adults with generalized anxiety disorder or panic disorder, distinguish an acute emergency from routine treatment."
  topic: Mental health and substance use
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Panic disorder"}, {"name": "Generalized anxiety disorder"}]
  specialties: ["Psychiatry", "Family medicine"]
  systems: ["Mental health"]
  stages: ["Treatment"]
  patients: ["Adults"]
  boxes:
    step0: ["who-mhgap-2023/ANX6"]
    step1: ["who-mhgap-2023/ANX6"]
    step2: ["who-mhgap-2023/ANX6"]
    step3: ["who-mhgap-2023/ANX4", "who-mhgap-2023/ANX5"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Benzodiazepines in acute and ongoing anxiety" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    step0{"Are symptoms acute, severe<br/>and an emergency?"}
    step1["Only consider short emergency<br/>use for a maximum of 3–7 days"]
    step2["Avoid benzodiazepines for<br/>routine treatment"]
    step3["Consider relaxation,<br/>mindfulness or structured<br/>exercise"]
    step0 -->|"Yes"| step1
    step0 -->|"No"| step2
    step2 --> step3
```

For someone already taking a benzodiazepine, see [planned withdrawal](../stopping-benzodiazepines/).

See the [WHO mhGAP recommendations](https://www.ncbi.nlm.nih.gov/sites/books/NBK598420/) and the implementation remarks for ANX6, ANX4, ANX5.
