---
title: "After delivery with maternal glomerular disease"
license: cc-by-nc-4.0
diagram:
  summary: "Recognise inherited kidney risks for the newborn and review medicines during breastfeeding."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Glomerular disease"}]
  specialties: ["Nephrology", "Obstetrics"]
  systems: ["Urinary system", "Reproductive system"]
  stages: ["Prevention", "Follow-up"]
  patients: ["Postpartum women", "Newborns"]
  boxes:
    n0: ["cari-glomerular/glomerular-after-birth-1"]
    n1: ["cari-glomerular/glomerular-after-birth-2"]
    n2: ["cari-glomerular/glomerular-after-birth-3"]
    n3: ["cari-glomerular/glomerular-after-birth-4"]
    n4: ["cari-glomerular/glomerular-after-birth-5"]
    n5: ["cari-glomerular/glomerular-after-birth-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "After delivery with maternal glomerular disease" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Review family history and known<br/>parental kidney disease<br/>variants"]
    n1{"Could the newborn have a<br/>single-gene kidney disorder?"}
    n2["Consider neonatal screening and<br/>paediatric nephrology input"]
    n3{"Does the parent plan to<br/>breastfeed while taking a<br/>medicine that may pass into<br/>milk?"}
    n4["Involve a pharmacist in the<br/>feeding and medicine plan"]
    n5["Continue individual postnatal<br/>follow-up"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n2 --> n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
```

Adapted from Bose et al., Nephrology, [CARI Guidelines Commentary on the KDIGO Clinical Practice Guideline for the Management of Glomerular Diseases](https://doi.org/10.1111/nep.70119), [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). MedMD selected and reworded the recommendations for this flowchart.
