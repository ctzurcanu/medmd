---
title: "Local ablation for early hepatocellular carcinoma"
license: cc-by-nc-sa-4.0
diagram:
  summary: "Decide when ethanol injection can be considered if radiofrequency ablation is unavailable or unsuitable."
  topic: Cancer
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Hepatocellular carcinoma"}]
  specialties: ["Oncology", "Hepatology"]
  systems: ["Digestive system"]
  stages: ["Treatment"]
  patients: ["Adults"]
  boxes:
    n0: ["ietsi-5289/early-hcc-ablation-1"]
    n1: ["ietsi-5289/early-hcc-ablation-2"]
    n2: ["ietsi-5289/early-hcc-ablation-3"]
    n3: ["ietsi-5289/early-hcc-ablation-4"]
    n4: ["ietsi-5289/early-hcc-ablation-5"]
    n5: ["ietsi-5289/early-hcc-ablation-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Local ablation for early hepatocellular carcinoma" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Early or very early liver<br/>cancer selected for local<br/>ablation by the liver team"]
    n1{"Is radiofrequency ablation<br/>feasible?"}
    n2["Prefer radiofrequency ablation<br/>over ethanol injection"]
    n3{"Very early disease with a<br/>nodule smaller than 2 cm?"}
    n4["Consider percutaneous ethanol<br/>injection"]
    n5["Return to multidisciplinary<br/>assessment for other options"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
```

Adapted from [EsSalud, IETSI, Peru (2024)](https://repositorio.essalud.gob.pe/handle/20.500.12959/5289) under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). MedMD selected, translated and redrew these decisions. This draft reflects the cited Peruvian edition.
