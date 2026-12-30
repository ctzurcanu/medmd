---
title: "Imaging for suspected cerebral venous thrombosis"
license: cc-by-4.0
diagram:
  summary: "Choose venous imaging under German guidance when clinical suspicion requires imaging."
  topic: Brain and nerves
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Cerebral venous thrombosis"}]
  specialties: ["Neurology", "Radiology"]
  systems: ["Nervous system"]
  stages: ["Diagnosis"]
  patients: ["Adults", "Adolescents", "Pregnant women"]
  boxes:
    n0: ["german-cvt-2023/cerebral-venous-thrombosis-imaging-1"]
    n1: ["german-cvt-2023/cerebral-venous-thrombosis-imaging-2"]
    n2: ["german-cvt-2023/cerebral-venous-thrombosis-imaging-3"]
    n3: ["german-cvt-2023/cerebral-venous-thrombosis-imaging-4"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Imaging for suspected cerebral venous thrombosis" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Suspected cerebral venous<br/>thrombosis requiring imaging.<br/>Do not routinely use D-dimer to<br/>exclude disease"]
    n1{"Possible cortical vein<br/>involvement, younger patient or<br/>pregnancy?"}
    n2["Prefer MRI with venography. MRI<br/>better detects cortical vein<br/>thrombosis and avoids ionising<br/>radiation"]
    n3["For sinus thrombosis use either<br/>CT with venography or MRI with<br/>venography"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
```

Independent adaptation of selected text from [Weimar et al. (2024)](https://doi.org/10.1186/s42466-024-00320-9) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Decisions are condensed and reworded for this diagram.
