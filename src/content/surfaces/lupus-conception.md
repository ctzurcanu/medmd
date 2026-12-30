---
title: "Planning a pregnancy with lupus"
license: cc-by-4.0
diagram:
  summary: "Review disease control, antibody status and time for medicine changes before conception."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Systemic lupus erythematosus"}]
  specialties: ["Obstetrics", "Rheumatology"]
  systems: ["Immune system", "Reproductive system"]
  stages: ["Prevention"]
  patients: ["Adults"]
  boxes:
    n0: ["saudi-sle/lupus-conception-1"]
    n1: ["saudi-sle/lupus-conception-2"]
    n2: ["saudi-sle/lupus-conception-3"]
    n3: ["saudi-sle/lupus-conception-4"]
    n4: ["saudi-sle/lupus-conception-5"]
    n5: ["saudi-sle/lupus-conception-6"]
    n6: ["saudi-sle/lupus-conception-7"]
    n7: ["saudi-sle/lupus-conception-8"]
    n8: ["saudi-sle/lupus-conception-9"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Planning a pregnancy with lupus" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Before conception, check<br/>antiphospholipid, anti-Ro and<br/>anti-La antibodies"]
    n1["Review all medicines with the<br/>specialist team"]
    n2{"Which drugs need a planned<br/>change? Check each one"}
    n3["Arrange withdrawal three months<br/>before trying to conceive"]
    n4["Plan withdrawal at least six<br/>weeks before conception and<br/>assess switching to<br/>azathioprine"]
    n5["Replace incompatible agents and<br/>review hydroxychloroquine<br/>unless contraindicated"]
    n6{"Remission or low activity on<br/>compatible therapy for four to<br/>six months?"}
    n7["Agree a high-risk pregnancy<br/>monitoring plan"]
    n8["Work towards stable control.<br/>Postpone conception with<br/>moderate or severe activity"]
    n0 --> n1
    n1 --> n2
    n2 -->|"Methotrexate"| n3
    n2 -->|"Mycophenolate"| n4
    n2 -->|"Other"| n5
    n3 --> n6
    n4 --> n6
    n5 --> n6
    n6 -->|"Yes"| n7
    n6 -->|"No"| n8
```

Adapted as a clinical flowchart from Al-Jedai et al., Current Rheumatology Reviews, [Saudi National Clinical Practice Guidelines for Management of Adult Systemic Lupus Erythematosus](https://doi.org/10.2174/0115733971275638240429063041), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The selection, wording and layout are MedMD’s.
