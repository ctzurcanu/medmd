---
title: "Reviewing antibiotics for suspected central line infection"
license: cc-by-nc-sa-4.0
diagram:
  summary: "Revisit source control and antimicrobial coverage when results become available in an adult."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Central venous catheter infection"}]
  specialties: ["Infectious diseases", "Intensive care"]
  systems: ["Cardiovascular system"]
  stages: ["Follow-up"]
  patients: ["Adults"]
  boxes:
    n0: ["ietsi-6104/central-line-therapy-review-1"]
    n1: ["ietsi-6104/central-line-therapy-review-2"]
    n2: ["ietsi-6104/central-line-therapy-review-3"]
    n3: ["ietsi-6104/central-line-therapy-review-4"]
    n4: ["ietsi-6104/central-line-therapy-review-5"]
    n5: ["ietsi-6104/central-line-therapy-review-6"]
    n6: ["ietsi-6104/central-line-therapy-review-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Reviewing antibiotics for suspected central line infection" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Review microbiology and<br/>reassess the suspected source"]
    n1{"Confirmed catheter-related<br/>bloodstream infection?"}
    n2["Remove the line immediately<br/>even if haemodynamically stable"]
    n3["Narrow treatment using<br/>susceptibility results"]
    n4{"Negative cultures and a<br/>non-infectious explanation<br/>identified?"}
    n5["Stop unnecessary empirical<br/>treatment for line infection"]
    n6["Review alternative sources and<br/>narrow therapy according to the<br/>remaining suspicion and results"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n4
    n2 --> n3
    n4 -->|"Yes"| n5
    n4 -->|"No"| n6
```

Adapted from [EsSalud, IETSI, Peru (2026)](https://repositorio.essalud.gob.pe/handle/20.500.12959/6104) under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). MedMD selected, translated and redrew these decisions. This draft reflects the cited Peruvian edition.
