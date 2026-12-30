---
title: "Orbital and brain imaging for retinoblastoma"
license: cc-by-4.0
diagram:
  summary: "Distinguish initial staging from imaging during eye-preserving treatment."
  topic: Cancer
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Retinoblastoma"}]
  specialties: ["Ophthalmology", "Radiology"]
  systems: ["Sense organs", "Nervous system"]
  stages: ["Diagnosis"]
  patients: ["Infants", "Children"]
  boxes:
    n0: ["retinoblastoma-imaging-2025/retinoblastoma-imaging-timing-1"]
    n1: ["retinoblastoma-imaging-2025/retinoblastoma-imaging-timing-2"]
    n2: ["retinoblastoma-imaging-2025/retinoblastoma-imaging-timing-3"]
    n3: ["retinoblastoma-imaging-2025/retinoblastoma-imaging-timing-4"]
    n4: ["retinoblastoma-imaging-2025/retinoblastoma-imaging-timing-5"]
    n5: ["retinoblastoma-imaging-2025/retinoblastoma-imaging-timing-6"]
    n6: ["retinoblastoma-imaging-2025/retinoblastoma-imaging-timing-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Orbital and brain imaging for retinoblastoma" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Child under specialist<br/>assessment for retinoblastoma"]
    n1{"Is the view on fundoscopy<br/>limited by cataract, retinal<br/>detachment or haemorrhage?"}
    n2["Use ocular ultrasound to<br/>complement the examination and<br/>assess for calcifications"]
    n3["Once diagnosed, obtain<br/>high-resolution contrast MRI of<br/>the orbits and brain within two<br/>weeks, including assessment for<br/>a midline tumour"]
    n4{"Is monitoring by fundoscopy<br/>limited during eye-preserving<br/>care?"}
    n5["Consider follow-up MRI,<br/>particularly for uncontrolled<br/>disease or a tumour near the<br/>optic disc"]
    n6["Continue ophthalmic<br/>surveillance without routine<br/>repeat imaging for this<br/>indication"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n2 --> n3
    n3 --> n4
    n4 -->|"Yes"| n5
    n4 -->|"No"| n6
```

Independent adaptation of selected text from [Cardoen et al. (2026)](https://doi.org/10.1007/s00330-025-11853-1) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Decisions are condensed and reworded for this diagram.
