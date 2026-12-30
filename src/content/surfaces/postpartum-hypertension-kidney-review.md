---
title: "Blood pressure and proteinuria after hypertensive pregnancy"
license: cc-by-nc-sa-4.0
diagram:
  summary: "Identify persistent abnormalities and prepare for longer-term cardiovascular and renal care."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Hypertensive disorders of pregnancy"}]
  specialties: ["Obstetrics", "Cardiology", "Nephrology"]
  systems: ["Cardiovascular system", "Urinary system"]
  stages: ["Follow-up"]
  patients: ["Postpartum women"]
  boxes:
    n0: ["ietsi-2186/postpartum-hypertension-kidney-review-1"]
    n1: ["ietsi-2186/postpartum-hypertension-kidney-review-2"]
    n2: ["ietsi-2186/postpartum-hypertension-kidney-review-3"]
    n3: ["ietsi-2186/postpartum-hypertension-kidney-review-4"]
    n4: ["ietsi-2186/postpartum-hypertension-kidney-review-5"]
    n5: ["ietsi-2186/postpartum-hypertension-kidney-review-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Blood pressure and proteinuria after hypertensive pregnancy" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Arrange obstetric follow-up in<br/>the first month alongside any<br/>urgent or early postpartum<br/>checks"]
    n1["Check blood pressure and<br/>proteinuria"]
    n2{"Do abnormalities persist?"}
    n3["Arrange cardiology or<br/>nephrology assessment according<br/>to the findings"]
    n4["Discuss future cardiovascular<br/>and renal risk and ways to<br/>reduce it"]
    n5["If another pregnancy is<br/>planned, offer advance<br/>preconception review and<br/>recurrence counselling"]
    n0 --> n1
    n1 --> n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
    n3 --> n4
    n4 --> n5
```

Adapted from [EsSalud, IETSI, Peru (2021)](https://repositorio.essalud.gob.pe/handle/20.500.12959/2186) under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). MedMD selected, translated and redrew these decisions. This draft reflects the cited Peruvian edition.
