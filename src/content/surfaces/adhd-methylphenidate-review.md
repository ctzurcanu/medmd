---
title: "Before prescribing methylphenidate to a child"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "For diagnosed ADHD from age six through adolescence, assess impairment, support and specialist involvement."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Attention deficit hyperactivity disorder"}]
  specialties: ["Child and adolescent psychiatry", "Paediatrics"]
  systems: ["Mental health"]
  stages: ["Treatment", "Follow-up"]
  patients: ["Children", "Adolescents"]
  boxes:
    step0: ["who-mhgap-2023/CAMH1"]
    step1: ["who-mhgap-2023/CAMH1"]
    step2: ["who-mhgap-2023/CAMH1", "who-mhgap-2023/CAMH1-plan"]
    step3: ["who-mhgap-2023/CAMH1"]
    step4: ["who-mhgap-2023/CAMH1", "who-mhgap-2023/CAMH1-plan"]
    step5: ["who-mhgap-2023/CAMH1-monitor"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Before prescribing methylphenidate to a child" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    step0{"Significant impairment still<br/>present in at least one area<br/>despite environmental<br/>changes?"}
    step1{"Assessment complete and child<br/>and caregivers supported in<br/>an informed choice?"}
    step2["Address unmet requirements<br/>and review the support plan"]
    step3{"Is a specialist prescribing<br/>or advising?"}
    step4["Consider methylphenidate<br/>within the broader care plan"]
    step5["Monitor closely and arrange<br/>specialist review at least<br/>yearly"]
    step0 -->|"Yes"| step1
    step0 -->|"No"| step2
    step1 -->|"Yes"| step3
    step1 -->|"No"| step2
    step3 -->|"Yes"| step4
    step3 -->|"No"| step2
    step4 --> step5
```

See the [WHO mhGAP recommendations](https://www.ncbi.nlm.nih.gov/sites/books/NBK598420/) and the implementation remarks for CAMH1.
