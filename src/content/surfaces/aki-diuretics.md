---
title: "Loop diuretics in acute kidney injury"
license: cc-by-nc-sa-4.0
diagram:
  summary: "Use fluid status to decide whether a loop diuretic has a role in hospital care."
  topic: Kidneys and urinary tract
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Acute kidney injury"}]
  specialties: ["Nephrology", "Internal medicine"]
  systems: ["Urinary system"]
  stages: ["Treatment"]
  patients: ["Adults"]
  boxes:
    n0: ["ietsi-3617/aki-diuretics-1"]
    n1: ["ietsi-3617/aki-diuretics-2"]
    n2: ["ietsi-3617/aki-diuretics-3"]
    n3: ["ietsi-3617/aki-diuretics-4"]
    n4: ["ietsi-3617/aki-diuretics-5"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Loop diuretics in acute kidney injury" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Adult inpatient with acute<br/>kidney injury"]
    n1{"Is there clinical fluid<br/>overload?"}
    n2["Consider a loop diuretic for<br/>fluid management according to<br/>clinical assessment"]
    n3["Avoid routine loop diuretics to<br/>treat kidney injury"]
    n4["In severe injury, assess the<br/>need and urgency of kidney<br/>replacement therapy<br/>independently"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n2 --> n4
    n3 --> n4
```

Adapted from [EsSalud, IETSI, Peru (2022)](https://repositorio.essalud.gob.pe/handle/20.500.12959/3617) under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). MedMD selected, translated and redrew these decisions. This draft reflects the cited Peruvian edition.
