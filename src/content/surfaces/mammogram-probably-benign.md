---
title: "Follow-up after a BI-RADS 3 screening mammogram"
license: cc-by-nc-sa-4.0
diagram:
  summary: "Set surveillance intervals and act on any change in the imaging category."
  topic: Cancer
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Breast cancer screening"}]
  specialties: ["Radiology", "Oncology"]
  systems: ["Reproductive system"]
  stages: ["Follow-up"]
  patients: ["Women"]
  boxes:
    n0: ["ietsi-3613/mammogram-probably-benign-1"]
    n1: ["ietsi-3613/mammogram-probably-benign-2"]
    n2: ["ietsi-3613/mammogram-probably-benign-3"]
    n3: ["ietsi-3613/mammogram-probably-benign-4"]
    n4: ["ietsi-3613/mammogram-probably-benign-5"]
    n5: ["ietsi-3613/mammogram-probably-benign-6"]
    n6: ["ietsi-3613/mammogram-probably-benign-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Follow-up after a BI-RADS 3 screening mammogram" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Probably benign finding on<br/>screening mammography"]
    n1["Repeat mammography in 6 months"]
    n2{"How is the finding classified<br/>on reassessment?"}
    n3["Return to screening appropriate<br/>for risk after downgrade to<br/>BI-RADS 2"]
    n4["If unchanged at 6 months repeat<br/>at 12 months from baseline"]
    n5["If still BI-RADS 3 at one year,<br/>consider annual monitoring to<br/>document 2 years of stability"]
    n6["Arrange biopsy for BI-RADS 4 or<br/>5 at any follow-up"]
    n0 --> n1
    n1 --> n2
    n2 -->|"Clearly benign"| n3
    n2 -->|"Still probably benign"| n4
    n2 -->|"Suspicious"| n6
    n4 --> n5
```

Adapted from [EsSalud, IETSI, Peru (2022)](https://repositorio.essalud.gob.pe/handle/20.500.12959/3613) under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). MedMD selected, translated and redrew these decisions. This draft reflects the cited Peruvian edition.
