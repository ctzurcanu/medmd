---
title: "Procedure selection for symptomatic kidney stones"
license: cc-by-nc-sa-4.0
diagram:
  summary: "Compare first procedures by renal stone size after medical treatment fails in adults. This framework reflects the 2019 edition."
  topic: Kidneys and urinary tract
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Kidney stones"}]
  specialties: ["Urology"]
  systems: ["Urinary system"]
  stages: ["Treatment"]
  patients: ["Adults"]
  boxes:
    n0: ["ietsi-journal-17255/renal-stone-operation-1"]
    n1: ["ietsi-journal-17255/renal-stone-operation-2"]
    n2: ["ietsi-journal-17255/renal-stone-operation-3"]
    n3: ["ietsi-journal-17255/renal-stone-operation-4"]
    n4: ["ietsi-journal-17255/renal-stone-operation-5"]
    n5: ["ietsi-journal-17255/renal-stone-operation-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Procedure selection for symptomatic kidney stones" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Adult with a symptomatic renal<br/>stone larger than 5 mm being<br/>assessed for elective<br/>intervention"]
    n1["Review anatomy, bleeding risk,<br/>comorbidity and available<br/>expertise"]
    n2{"What is the renal stone<br/>diameter?"}
    n3["Generally favour percutaneous<br/>nephrolithotomy and review<br/>flexible ureteroscopy when risk<br/>is high"]
    n4["Discuss shock wave lithotripsy<br/>or flexible ureteroscopy<br/>according to anatomy and<br/>fragment clearance"]
    n5["Favour shock wave lithotripsy<br/>if anatomy and other safety<br/>factors permit"]
    n0 --> n1
    n1 --> n2
    n2 -->|"Over 20 mm"| n3
    n2 -->|"10 to 20 mm"| n4
    n2 -->|"Under 10 mm"| n5
```

English adaptation of selected EsSalud recommendations in the [journal article by Pereyra Velásquez et al. (2019)](https://doi.org/10.15381/anales.v80i4.17255), [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). MedMD selected, translated and redrew the decisions. The licence applies to the journal version.
