---
title: "Relapse prevention after alcohol withdrawal"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "For adults with alcohol dependence, assess readiness for post-withdrawal care and availability of psychosocial treatment."
  topic: Mental health and substance use
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Alcohol dependence"}]
  specialties: ["Psychiatry", "Family medicine"]
  systems: ["Mental health"]
  stages: ["Treatment"]
  patients: ["Adults"]
  boxes:
    step0: ["who-mhgap-2023/ALC1-timing"]
    step1: ["who-mhgap-2023/ALC1-timing"]
    step2: ["who-mhgap-2023/ALC1-support", "who-mhgap-2023/ALC2"]
    step3: ["who-mhgap-2023/ALC4"]
    step4: ["who-mhgap-2023/ALC1-support"]
    step5: ["who-mhgap-2023/ALC1"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Relapse prevention after alcohol withdrawal" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    step0{"Withdrawal management<br/>completed at least three days<br/>ago?"}
    step1["Outside this post-withdrawal<br/>recommendation"]
    step2{"Is structured psychosocial<br/>care available?"}
    step3["Offer combined psychosocial<br/>treatment and medication"]
    step4["Medication alone may be<br/>considered in this setting"]
    step5["Consider whether baclofen is<br/>suitable after detoxification"]
    step0 -->|"No"| step1
    step0 -->|"Yes"| step2
    step2 -->|"Yes"| step3
    step2 -->|"No"| step4
    step3 --> step5
    step4 --> step5
```

This recommendation concerns relapse prevention after detoxification. For active symptoms see [alcohol withdrawal](../alcohol-withdrawal/).

See the [WHO mhGAP recommendations](https://www.ncbi.nlm.nih.gov/sites/books/NBK598420/) and the implementation remarks for ALC1, ALC2, ALC4.
