---
title: "Bipolar remission and lithium monitoring"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "For adults in remission, review ongoing benefit and feasibility of safe treatment."
  topic: Mental health and substance use
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Bipolar disorder"}]
  specialties: ["Psychiatry", "Family medicine"]
  systems: ["Mental health"]
  stages: ["Follow-up"]
  patients: ["Adults"]
  boxes:
    step0: ["who-mhgap-2023/PSY3"]
    step1: ["who-mhgap-2023/PSY3-lithium"]
    step2: ["who-mhgap-2023/PSY3-lithium"]
    step3: ["who-mhgap-2023/PSY3-lithium"]
    step4: ["who-mhgap-2023/PSY3", "who-mhgap-2023/PSY12"]
    step5: ["who-mhgap-2023/PSY3-lithium"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Bipolar remission and lithium monitoring" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    step0["In remission, consider at<br/>least six months of<br/>maintenance treatment"]
    step1{"Considering lithium?"}
    step2{"Specialist, clinical and lab<br/>monitoring and reliable<br/>supply available?"}
    step3["Review suitability with the<br/>specialist"]
    step4["Review benefit and adverse<br/>effects. Consider<br/>psychological support<br/>alongside medication"]
    step5["Avoid starting lithium.<br/>Review other options with the<br/>specialist"]
    step0 --> step1
    step1 -->|"Yes"| step2
    step1 -->|"No"| step4
    step2 -->|"Yes"| step3
    step2 -->|"No"| step5
    step3 --> step4
    step5 --> step4
```

See the [WHO mhGAP recommendations](https://www.ncbi.nlm.nih.gov/sites/books/NBK598420/) and the implementation remarks for PSY3, PSY12.
