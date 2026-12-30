---
title: "Staging fibrosis in chronic hepatitis C"
license: cc-by-4.0
diagram:
  summary: "Decide when non-invasive scores need clarification by elastography."
  topic: Digestive system
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Chronic hepatitis C"}]
  specialties: ["Hepatology", "Infectious diseases"]
  systems: ["Digestive system"]
  stages: ["Diagnosis"]
  patients: ["Adults"]
  boxes:
    n0: ["ietsi-1822/hepatitis-c-fibrosis-1"]
    n1: ["ietsi-1822/hepatitis-c-fibrosis-2"]
    n2: ["ietsi-1822/hepatitis-c-fibrosis-3"]
    n3: ["ietsi-1822/hepatitis-c-fibrosis-4"]
    n4: ["ietsi-1822/hepatitis-c-fibrosis-5"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Staging fibrosis in chronic hepatitis C" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Confirmed chronic hepatitis C"]
    n1["Assess general health and<br/>calculate APRI or FIB-4 as the<br/>initial fibrosis assessment"]
    n2{"Is the fibrosis estimate<br/>conclusive?"}
    n3["Use the fibrosis assessment in<br/>specialist care planning"]
    n4["Obtain liver elastography to<br/>clarify the stage"]
    n0 --> n1
    n1 --> n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
```

Adapted from [EsSalud, IETSI, Peru (2019)](https://repositorio.essalud.gob.pe/handle/20.500.12959/1822) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). MedMD selected, translated and redrew these decisions. This draft reflects the cited Peruvian edition.
