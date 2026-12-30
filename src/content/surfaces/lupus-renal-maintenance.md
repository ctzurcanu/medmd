---
title: "Maintenance after induction for class III to V lupus nephritis"
license: cc-by-nc-sa-4.0
diagram:
  summary: "Use renal response and pregnancy plans to guide specialist maintenance treatment."
  topic: Kidneys and urinary tract
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Lupus nephritis"}]
  specialties: ["Nephrology", "Rheumatology"]
  systems: ["Urinary system", "Immune system"]
  stages: ["Treatment", "Follow-up"]
  patients: ["Adults"]
  boxes:
    n0: ["ietsi-2183/lupus-renal-maintenance-1"]
    n1: ["ietsi-2183/lupus-renal-maintenance-2"]
    n2: ["ietsi-2183/lupus-renal-maintenance-3"]
    n3: ["ietsi-2183/lupus-renal-maintenance-4"]
    n4: ["ietsi-2183/lupus-renal-maintenance-5"]
    n5: ["ietsi-2183/lupus-renal-maintenance-6"]
    n6: ["ietsi-2183/lupus-renal-maintenance-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Maintenance after induction for class III to V lupus nephritis" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0{"Has induction achieved at least<br/>a partial renal response?"}
    n1{"Considering pregnancy or unable<br/>to take mycophenolate?"}
    n2["Reassess for refractory<br/>nephritis with the specialist<br/>team"]
    n3["Consider azathioprine with<br/>glucocorticoids and arrange<br/>preconception review when<br/>relevant"]
    n4["Consider mycophenolate with<br/>glucocorticoids"]
    n5["Taper steroids towards the<br/>lowest effective dose while<br/>accounting for other lupus<br/>activity"]
    n6["After at least 12 months of<br/>complete renal response,<br/>individualise possible steroid<br/>withdrawal"]
    n0 -->|"Yes"| n1
    n0 -->|"No"| n2
    n1 -->|"Yes"| n3
    n1 -->|"No"| n4
    n3 --> n5
    n4 --> n5
    n5 --> n6
```

Adapted from [EsSalud, IETSI, Peru (2021)](https://repositorio.essalud.gob.pe/handle/20.500.12959/2183) under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). MedMD selected, translated and redrew these decisions. This draft reflects the cited Peruvian edition.
