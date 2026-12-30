---
title: "Eye review after treatment for retinopathy of prematurity"
license: cc-by-4.0
diagram:
  summary: "Check early treatment response and plan surveillance after retinal regression."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Retinopathy of prematurity"}]
  specialties: ["Ophthalmology", "Neonatology"]
  systems: ["Sense organs"]
  stages: ["Follow-up"]
  patients: ["Infants"]
  boxes:
    n0: ["ietsi-1837/retinopathy-after-treatment-1"]
    n1: ["ietsi-1837/retinopathy-after-treatment-2"]
    n2: ["ietsi-1837/retinopathy-after-treatment-3"]
    n3: ["ietsi-1837/retinopathy-after-treatment-4"]
    n4: ["ietsi-1837/retinopathy-after-treatment-5"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Eye review after treatment for retinopathy of prematurity" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Arrange specialist indirect<br/>ophthalmoscopy 4 to 8 days<br/>after treatment"]
    n1{"Complication or need for<br/>additional treatment?"}
    n2["Arrange further management with<br/>the retinal specialist"]
    n3["Continue specialist review<br/>until regression is documented"]
    n4["Include eye follow-up at 3, 6<br/>and 12 months and then yearly<br/>under this protocol"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n2 --> n3
    n3 --> n4
```

Adapted from [EsSalud, IETSI, Peru (2020)](https://repositorio.essalud.gob.pe/handle/20.500.12959/1837) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). MedMD selected, translated and redrew these decisions. This draft reflects the cited Peruvian edition.
