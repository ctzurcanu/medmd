---
title: "Recurrence risk after stage II colon cancer resection"
license: cc-by-nc-sa-4.0
diagram:
  summary: "Use the operation and pathology reports to guide the adjuvant chemotherapy discussion."
  topic: Cancer
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Colon cancer"}]
  specialties: ["Oncology", "Surgery"]
  systems: ["Digestive system"]
  stages: ["Treatment"]
  patients: ["Adults"]
  boxes:
    n0: ["ietsi-5012/colon-stage-two-risk-1"]
    n1: ["ietsi-5012/colon-stage-two-risk-2"]
    n2: ["ietsi-5012/colon-stage-two-risk-3"]
    n3: ["ietsi-5012/colon-stage-two-risk-4"]
    n4: ["ietsi-5012/colon-stage-two-risk-5"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Recurrence risk after stage II colon cancer resection" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Review pathological T stage,<br/>differentiation and<br/>lymphovascular or perineural<br/>invasion"]
    n1["Check margins, whether fewer<br/>than 12 nodes were removed and<br/>emergency surgery for<br/>perforation or obstruction"]
    n2{"Any high-risk feature including<br/>T4, poor differentiation,<br/>invasion, inadequate nodes or a<br/>positive margin?"}
    n3["Discuss adjuvant chemotherapy<br/>and individual tumour factors<br/>with oncology"]
    n4["Avoid routine adjuvant<br/>chemotherapy in this lower-risk<br/>group"]
    n0 --> n1
    n1 --> n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
```

Adapted from [EsSalud, IETSI, Peru (2023)](https://repositorio.essalud.gob.pe/handle/20.500.12959/5012) under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). MedMD selected, translated and redrew these decisions. This draft reflects the cited Peruvian edition.
