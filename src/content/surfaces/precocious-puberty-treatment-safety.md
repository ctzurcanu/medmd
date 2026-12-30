---
title: "New symptoms during treatment for central precocious puberty"
license: cc-by-nc-4.0
diagram:
  summary: "Recognise urgent adverse events during treatment with a gonadotropin-releasing hormone agonist."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Central precocious puberty"}]
  specialties: ["Paediatrics", "Endocrinology"]
  systems: ["Endocrine system"]
  stages: ["Follow-up"]
  patients: ["Children"]
  boxes:
    n0: ["kspe-cpp-2022/precocious-puberty-treatment-safety-1"]
    n1: ["kspe-cpp-2022/precocious-puberty-treatment-safety-2"]
    n2: ["kspe-cpp-2022/precocious-puberty-treatment-safety-3"]
    n3: ["kspe-cpp-2022/precocious-puberty-treatment-safety-4"]
    n4: ["kspe-cpp-2022/precocious-puberty-treatment-safety-5"]
    n5: ["kspe-cpp-2022/precocious-puberty-treatment-safety-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "New symptoms during treatment for central precocious puberty" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Child receiving a GnRH agonist<br/>for central precocious puberty"]
    n1{"Possible anaphylaxis, slipped<br/>capital femoral epiphysis or<br/>raised intracranial pressure?"}
    n2["Arrange immediate assessment<br/>and treatment"]
    n3{"Are symptoms minor and<br/>transient, such as mild hot<br/>flushes?"}
    n4["Consider continuing therapy<br/>with monitoring"]
    n5["Review persistent or<br/>unexplained effects with<br/>paediatric endocrinology"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
```

Independent English adaptation of [Kim et al., Korean Society of Pediatric Endocrinology](https://pmc.ncbi.nlm.nih.gov/articles/PMC10556443/) under [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). The recommendations have been selected and reworded.
