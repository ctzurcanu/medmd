---
title: "Voluntary recovery support for drug dependence"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "Match the recovery plan to what an adult with drug dependence is willing to use."
  topic: Mental health and substance use
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Drug dependence"}]
  specialties: ["Psychiatry", "Family medicine"]
  systems: ["Mental health"]
  stages: ["Follow-up"]
  patients: ["Adults"]
  boxes:
    step0: ["who-mhgap-2023/DRU5"]
    step1: ["who-mhgap-2023/DRU5"]
    step2: ["who-mhgap-2023/DRU5"]
    step3: ["who-mhgap-2023/DRU5"]
    step4: ["who-mhgap-2023/DRU5"]
    step5: ["who-mhgap-2023/DRU5"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Voluntary recovery support for drug dependence" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    step0{"Does the person want a<br/>recovery service?"}
    step1{"Which support fits their<br/>goals?"}
    step2["Respect the voluntary nature<br/>of participation"]
    step3["Consider case management,<br/>ongoing community care or a<br/>residential program"]
    step4["Discuss occupation-based<br/>therapy"]
    step5["Consider a peer support group"]
    step0 -->|"Yes"| step1
    step0 -->|"No"| step2
    step1 -->|"Continuity"| step3
    step1 -->|"Daily roles"| step4
    step1 -->|"Shared experience"| step5
```

See the [WHO mhGAP recommendations](https://www.ncbi.nlm.nih.gov/sites/books/NBK598420/) and the implementation remarks for DRU5.
