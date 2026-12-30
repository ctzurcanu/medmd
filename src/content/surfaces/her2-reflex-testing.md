---
title: "Reflex testing after breast HER2 immunohistochemistry"
license: cc-by-nc-sa-4.0
diagram:
  summary: "Distinguish an equivocal result from clearly positive or negative staining in the cited HER2 classification."
  topic: Cancer
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Breast cancer"}]
  specialties: ["Oncology"]
  systems: ["Reproductive system"]
  stages: ["Diagnosis"]
  patients: ["Women"]
  boxes:
    n0: ["ietsi-2187/her2-reflex-testing-1"]
    n1: ["ietsi-2187/her2-reflex-testing-2"]
    n2: ["ietsi-2187/her2-reflex-testing-3"]
    n3: ["ietsi-2187/her2-reflex-testing-4"]
    n4: ["ietsi-2187/her2-reflex-testing-5"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Reflex testing after breast HER2 immunohistochemistry" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Technically valid stain with<br/>concordant pathology"]
    n1{"What score has pathology<br/>assigned?"}
    n2["Classify as negative for HER2<br/>overexpression and retain the<br/>exact score"]
    n3["Obtain in situ hybridisation<br/>and interpret together with the<br/>staining pattern"]
    n4["Classify as HER2 positive"]
    n0 --> n1
    n1 -->|"Zero or 1 plus"| n2
    n1 -->|"2 plus"| n3
    n1 -->|"3 plus"| n4
```

Adapted from [EsSalud, IETSI, Peru (2021)](https://repositorio.essalud.gob.pe/handle/20.500.12959/2187) under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). MedMD selected, translated and redrew these decisions. This draft reflects the cited Peruvian edition.
