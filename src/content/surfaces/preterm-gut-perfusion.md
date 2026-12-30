---
title: "Intestinal perfusion and early preterm feeds"
license: cc-by-nc-sa-4.0
diagram:
  summary: "Review growth restriction and possible gut hypoperfusion before starting small enteral feeds in the neonatal unit."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Preterm birth"}]
  specialties: ["Neonatology", "Nutrition"]
  systems: ["Digestive system"]
  stages: ["Treatment"]
  patients: ["Newborns"]
  boxes:
    n0: ["ietsi-3612/preterm-gut-perfusion-1"]
    n1: ["ietsi-3612/preterm-gut-perfusion-2"]
    n2: ["ietsi-3612/preterm-gut-perfusion-3"]
    n3: ["ietsi-3612/preterm-gut-perfusion-4"]
    n4: ["ietsi-3612/preterm-gut-perfusion-5"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Intestinal perfusion and early preterm feeds" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Preterm infant under 1500 g or<br/>born before 32 weeks without an<br/>enteral feeding<br/>contraindication"]
    n1{"Growth restriction with<br/>abnormal Doppler or an event<br/>suggesting gut hypoperfusion at<br/>birth?"}
    n2["Reassess clinical readiness<br/>after the initial 24 to 48<br/>hours before starting under<br/>neonatal supervision"]
    n3["Begin minimal enteral nutrition<br/>before 48 hours"]
    n4["Review tolerance and clinical<br/>status before advancing feeds<br/>according to weight after 48<br/>hours"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n2 --> n4
    n3 --> n4
```

Adapted from [EsSalud, IETSI, Peru (2022)](https://repositorio.essalud.gob.pe/handle/20.500.12959/3612) under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). MedMD selected, translated and redrew these decisions. This draft reflects the cited Peruvian edition.
