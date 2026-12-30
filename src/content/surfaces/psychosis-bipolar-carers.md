---
title: "Support for carers in psychosis or bipolar disorder"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "Choose a form of psychosocial support with the person providing care."
  topic: Mental health and substance use
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Psychosis"}, {"name": "Bipolar disorder"}]
  specialties: ["Psychiatry", "Family medicine"]
  systems: ["Mental health"]
  stages: ["Follow-up"]
  patients: ["Adults"]
  boxes:
    step0: ["who-mhgap-2023/OVE1"]
    step1: ["who-mhgap-2023/OVE1"]
    step2: ["who-mhgap-2023/OVE1"]
    step3: ["who-mhgap-2023/OVE1"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Support for carers in psychosis or bipolar disorder" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    step0{"What form of help does the<br/>carer prefer?"}
    step1["Offer individual or family<br/>education on problem solving<br/>and coping"]
    step2["Consider structured self-help"]
    step3["Consider mutual support<br/>groups"]
    step0 -->|"Learning skills"| step1
    step0 -->|"Independent"| step2
    step0 -->|"With peers"| step3
```

See the [WHO mhGAP recommendations](https://www.ncbi.nlm.nih.gov/sites/books/NBK598420/) and the implementation remarks for OVE1.
