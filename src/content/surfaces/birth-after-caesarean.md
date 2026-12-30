---
title: "Considering vaginal birth after caesarean"
license: cc-by-4.0
diagram:
  summary: "Use the documented uterine incision and obstetric history to assess options for birth under FIGO guidance."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Previous caesarean birth"}]
  specialties: ["Obstetrics"]
  systems: ["Reproductive system"]
  stages: ["Treatment"]
  patients: ["Pregnant women"]
  boxes:
    n0: ["figo-vbac-2025/birth-after-caesarean-1"]
    n1: ["figo-vbac-2025/birth-after-caesarean-2"]
    n2: ["figo-vbac-2025/birth-after-caesarean-3"]
    n3: ["figo-vbac-2025/birth-after-caesarean-4"]
    n4: ["figo-vbac-2025/birth-after-caesarean-5"]
    n5: ["figo-vbac-2025/birth-after-caesarean-6"]
    n6: ["figo-vbac-2025/birth-after-caesarean-7"]
    n7: ["figo-vbac-2025/birth-after-caesarean-8"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Considering vaginal birth after caesarean" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Review the operative records<br/>and exclude other<br/>contraindications to vaginal<br/>birth"]
    n1{"Classical, inverted T or J<br/>incision, extension into the<br/>upper segment, or at least<br/>three prior caesareans?"}
    n2["Recommend planned repeat<br/>caesarean"]
    n3{"One previous caesarean with a<br/>low transverse or low vertical<br/>incision?"}
    n4["Offer discussion of vaginal<br/>birth with counselling and<br/>close monitoring in an<br/>appropriately equipped unit"]
    n5{"Two prior low-segment<br/>caesareans, a previous vaginal<br/>birth and a strong preference<br/>for vaginal birth?"}
    n6["Generally discouraged. Only<br/>consider after senior<br/>counselling and confirmation of<br/>all FIGO staffing, surgery,<br/>transfusion and monitoring<br/>requirements"]
    n7["Seek specialist review. FIGO<br/>generally advises against<br/>vaginal birth after two<br/>caesareans"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
    n5 -->|"Yes"| n6
    n5 -->|"No"| n7
```

Independent adaptation of selected text from [Barnea et al. (2025)](https://doi.org/10.1002/ijgo.70406) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Decisions are condensed and reworded for this diagram.
