---
title: "When to assess for factor inhibitors"
license: cc-by-nc-sa-4.0
diagram:
  summary: "Recognise an unexpected response to clotting factor and other indications for inhibitor testing."
  topic: Blood
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Haemophilia"}]
  specialties: ["Haematology"]
  systems: ["Blood"]
  stages: ["Follow-up"]
  patients: ["Adults", "Children"]
  boxes:
    n0: ["ietsi-2179/haemophilia-inhibitor-review-1"]
    n1: ["ietsi-2179/haemophilia-inhibitor-review-2"]
    n2: ["ietsi-2179/haemophilia-inhibitor-review-3"]
    n3: ["ietsi-2179/haemophilia-inhibitor-review-4"]
    n4: ["ietsi-2179/haemophilia-inhibitor-review-5"]
    n5: ["ietsi-2179/haemophilia-inhibitor-review-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "When to assess for factor inhibitors" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Person with haemophilia A or B<br/>receiving factor concentrate"]
    n1{"Poor haemostatic response<br/>despite adequate replacement or<br/>shorter than expected factor<br/>recovery or half-life?"}
    n2["Arrange prompt haematology<br/>assessment for an inhibitor"]
    n3{"More than 5 consecutive<br/>treatment days or undergoing<br/>surgery?"}
    n4["Consider inhibitor testing with<br/>the haemophilia team"]
    n5["For new diagnoses consider<br/>screening every 6 to 12 months<br/>after replacement starts"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
```

Adapted from [EsSalud, IETSI, Peru (2021)](https://repositorio.essalud.gob.pe/handle/20.500.12959/2179) under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). MedMD selected, translated and redrew these decisions. This draft reflects the cited Peruvian edition.
