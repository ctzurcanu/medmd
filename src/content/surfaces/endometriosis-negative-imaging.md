---
title: "Persistent suspicion of endometriosis after negative imaging"
license: cc-by-nc-sa-4.0
diagram:
  summary: "Identify when surgery could offer treatment as well as diagnostic information."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Endometriosis"}]
  specialties: ["Gynaecology"]
  systems: ["Reproductive system"]
  stages: ["Diagnosis"]
  patients: ["Women"]
  boxes:
    n0: ["ietsi-2788/endometriosis-negative-imaging-1"]
    n1: ["ietsi-2788/endometriosis-negative-imaging-2"]
    n2: ["ietsi-2788/endometriosis-negative-imaging-3"]
    n3: ["ietsi-2788/endometriosis-negative-imaging-4"]
    n4: ["ietsi-2788/endometriosis-negative-imaging-5"]
    n5: ["ietsi-2788/endometriosis-negative-imaging-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Persistent suspicion of endometriosis after negative imaging" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Symptoms still strongly suggest<br/>endometriosis after negative<br/>imaging"]
    n1["Review other diagnoses and<br/>avoid laparoscopy solely for<br/>diagnosis"]
    n2{"Infertility or immediate<br/>pregnancy plans?"}
    n3{"Is empirical therapy<br/>contraindicated or ineffective?"}
    n4["Discuss benefits and harms of<br/>combined diagnostic and<br/>therapeutic laparoscopy and<br/>biopsy suspicious lesions if<br/>undertaken"]
    n5["Continue clinical management<br/>and review the response before<br/>considering surgery"]
    n0 --> n1
    n1 --> n2
    n2 -->|"Yes"| n4
    n2 -->|"No"| n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
```

Adapted from [EsSalud, IETSI, Peru (2022)](https://repositorio.essalud.gob.pe/handle/20.500.12959/2788) under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). MedMD selected, translated and redrew these decisions. This draft reflects the cited Peruvian edition.
