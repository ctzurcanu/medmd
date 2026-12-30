---
title: "Escalation for suspected infected pancreatic necrosis"
license: cc-by-nc-sa-4.0
diagram:
  summary: "Reassess the response to supportive treatment and drainage before surgical escalation."
  topic: Digestive system
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Necrotising pancreatitis"}]
  specialties: ["Gastroenterology", "Surgery"]
  systems: ["Digestive system"]
  stages: ["Treatment"]
  patients: ["Adults"]
  boxes:
    n0: ["ietsi-3616/pancreatic-necrosis-escalation-1"]
    n1: ["ietsi-3616/pancreatic-necrosis-escalation-2"]
    n2: ["ietsi-3616/pancreatic-necrosis-escalation-3"]
    n3: ["ietsi-3616/pancreatic-necrosis-escalation-4"]
    n4: ["ietsi-3616/pancreatic-necrosis-escalation-5"]
    n5: ["ietsi-3616/pancreatic-necrosis-escalation-6"]
    n6: ["ietsi-3616/pancreatic-necrosis-escalation-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Escalation for suspected infected pancreatic necrosis" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Necrotising pancreatitis under<br/>close clinical monitoring"]
    n1{"Is infection strongly<br/>suspected?"}
    n2["Start appropriate antibiotics<br/>and supportive care with the<br/>specialist team"]
    n3{"Clinical improvement on<br/>reassessment?"}
    n4["Arrange endoscopic or<br/>percutaneous drainage and<br/>reassess for further drainage<br/>or surgery if response remains<br/>poor"]
    n5["Maintain close observation and<br/>adjust treatment to response"]
    n6["Continue supportive monitoring<br/>without routine prophylactic<br/>antibiotics"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n6
    n2 --> n3
    n3 -->|"Yes"| n5
    n3 -->|"No"| n4
```

Adapted from [EsSalud, IETSI, Peru (2022)](https://repositorio.essalud.gob.pe/handle/20.500.12959/3616) under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). MedMD selected, translated and redrew these decisions. This draft reflects the cited Peruvian edition.
