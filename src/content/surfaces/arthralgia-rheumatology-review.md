---
title: "Monitoring arthralgia suspicious for rheumatoid arthritis"
license: cc-by-4.0
diagram:
  summary: "Set the referral and surveillance plan for unexplained joint symptoms before clinical arthritis appears."
  topic: Bones, joints and pain
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Arthralgia"}, {"name": "Rheumatoid arthritis"}]
  specialties: ["Rheumatology", "General practice"]
  systems: ["Musculoskeletal system"]
  stages: ["Follow-up"]
  patients: ["Adults"]
  boxes:
    n0: ["ietsi-1819/arthralgia-rheumatology-review-1"]
    n1: ["ietsi-1819/arthralgia-rheumatology-review-2"]
    n2: ["ietsi-1819/arthralgia-rheumatology-review-3"]
    n3: ["ietsi-1819/arthralgia-rheumatology-review-4"]
    n4: ["ietsi-1819/arthralgia-rheumatology-review-5"]
    n5: ["ietsi-1819/arthralgia-rheumatology-review-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Monitoring arthralgia suspicious for rheumatoid arthritis" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Arthralgia without clinical<br/>arthritis or another<br/>explanation"]
    n1["Review symptom duration,<br/>knuckle involvement, morning<br/>features and first-degree<br/>family history"]
    n2["Assess difficulty making a fist<br/>and pain on squeezing the<br/>knuckle joints"]
    n3{"At least three features on the<br/>cited EULAR assessment<br/>including an examination<br/>finding?"}
    n4["Refer to rheumatology for<br/>review every 3 months for up to<br/>2 years"]
    n5["If concern persists repeat<br/>assessment in primary care<br/>every 3 months for up to one<br/>year"]
    n0 --> n1
    n1 --> n2
    n2 --> n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
```

Adapted from [EsSalud, IETSI, Peru (2019)](https://repositorio.essalud.gob.pe/handle/20.500.12959/1819) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). MedMD selected, translated and redrew these decisions. This draft reflects the cited Peruvian edition.
