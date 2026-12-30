---
title: "Choosing how to deliver brief therapy for anxiety"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "For adults with panic disorder or generalized anxiety, match the format to individual preferences and available staff."
  topic: Mental health and substance use
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Panic disorder"}, {"name": "Generalized anxiety disorder"}]
  specialties: ["Psychiatry", "Family medicine"]
  systems: ["Mental health"]
  stages: ["Treatment"]
  patients: ["Adults"]
  boxes:
    step0: ["who-mhgap-2023/ANX2"]
    step1: ["who-mhgap-2023/ANX3"]
    step2: ["who-mhgap-2023/ANX3"]
    step3: ["who-mhgap-2023/ANX3"]
    step4: ["who-mhgap-2023/ANX3"]
    step5: ["who-mhgap-2023/ANX7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Choosing how to deliver brief therapy for anxiety" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    step0["Offer a brief structured<br/>cognitive behavioural<br/>intervention"]
    step1{"Which format fits the person<br/>and local resources?"}
    step2["Consider individual or group<br/>sessions"]
    step3["Discuss online delivery"]
    step4["Consider guided or<br/>independent self-help"]
    step5["With coexisting physical<br/>illness consider<br/>collaborative care"]
    step0 --> step1
    step1 -->|"In person"| step2
    step1 -->|"Remote"| step3
    step1 -->|"Self-help"| step4
    step2 --> step5
    step3 --> step5
    step4 --> step5
```

See the [WHO mhGAP recommendations](https://www.ncbi.nlm.nih.gov/sites/books/NBK598420/) and the implementation remarks for ANX2, ANX3, ANX7.
