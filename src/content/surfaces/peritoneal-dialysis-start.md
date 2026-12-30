---
title: "Starting peritoneal dialysis"
license: cc-by-nc-sa-4.0
diagram:
  summary: "Prepare the patient and caregiver for a planned or urgent start after catheter insertion."
  topic: Kidneys and urinary tract
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Chronic kidney disease"}]
  specialties: ["Nephrology"]
  systems: ["Urinary system"]
  stages: ["Treatment"]
  patients: ["Adults"]
  boxes:
    n0: ["ietsi-6111/peritoneal-dialysis-start-1"]
    n1: ["ietsi-6111/peritoneal-dialysis-start-2"]
    n2: ["ietsi-6111/peritoneal-dialysis-start-3"]
    n3: ["ietsi-6111/peritoneal-dialysis-start-4"]
    n4: ["ietsi-6111/peritoneal-dialysis-start-5"]
    n5: ["ietsi-6111/peritoneal-dialysis-start-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Starting peritoneal dialysis" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Adult with stage 5 kidney<br/>disease choosing peritoneal<br/>dialysis"]
    n1["Give a single intravenous<br/>prophylactic antibiotic dose<br/>before catheter placement"]
    n2{"Is unplanned dialysis needed<br/>urgently?"}
    n3["Use a low fill volume with the<br/>patient lying down"]
    n4["Start at least 2 weeks after<br/>catheter insertion"]
    n5["Provide structured training for<br/>patient and caregiver and<br/>retrain after peritonitis or a<br/>change in circumstances"]
    n0 --> n1
    n1 --> n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
    n3 --> n5
    n4 --> n5
```

Adapted from [EsSalud, IETSI, Peru (2026)](https://repositorio.essalud.gob.pe/handle/20.500.12959/6111) under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). MedMD selected, translated and redrew these decisions. This draft reflects the cited Peruvian edition.
