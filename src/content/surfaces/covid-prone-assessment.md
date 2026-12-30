---
title: "Prone positioning in COVID-19 respiratory failure"
license: cc-by-nc-sa-4.0
diagram:
  summary: "Distinguish supervised awake positioning from proning during invasive ventilation in the 2021 Peruvian guidance."
  topic: Lungs and breathing
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "COVID-19"}, {"name": "Acute respiratory distress syndrome"}]
  specialties: ["Intensive care", "Pulmonology"]
  systems: ["Respiratory system"]
  stages: ["Treatment"]
  patients: ["Adults"]
  boxes:
    n0: ["ietsi-2181/covid-prone-assessment-1"]
    n1: ["ietsi-2181/covid-prone-assessment-2"]
    n2: ["ietsi-2181/covid-prone-assessment-3"]
    n3: ["ietsi-2181/covid-prone-assessment-4"]
    n4: ["ietsi-2181/covid-prone-assessment-5"]
    n5: ["ietsi-2181/covid-prone-assessment-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Prone positioning in COVID-19 respiratory failure" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Critical care assessment for<br/>hypoxaemic respiratory failure"]
    n1{"Is the patient invasively<br/>ventilated?"}
    n2{"Moderate or severe distress<br/>syndrome with oxygenation ratio<br/>at most 200 and inadequate<br/>stabilisation in the supine<br/>position?"}
    n3["Consider prone ventilation with<br/>a trained intensive care team"]
    n4["For persistent hypoxaemia<br/>despite conventional oxygen,<br/>consider monitored awake<br/>proning alongside high-flow<br/>nasal oxygen when appropriate"]
    n5["Reassess respiratory support<br/>urgently with deterioration and<br/>follow the current critical<br/>care protocol"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n4
    n2 -->|"Yes"| n3
    n2 -->|"No"| n5
    n4 --> n5
```

Adapted from [EsSalud, IETSI, Peru (2021)](https://repositorio.essalud.gob.pe/handle/20.500.12959/2181) under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). MedMD selected, translated and redrew these decisions. This draft reflects the cited Peruvian edition.
