---
title: "Imaging in complicated urinary infection"
license: cc-by-nc-sa-4.0
diagram:
  summary: "Distinguish initial ultrasound indications from reasons for urgent CT in adults."
  topic: Kidneys and urinary tract
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Complicated urinary tract infection"}]
  specialties: ["Urology", "Radiology"]
  systems: ["Urinary system"]
  stages: ["Diagnosis"]
  patients: ["Adults"]
  boxes:
    n0: ["ietsi-6103/complicated-uti-imaging-1"]
    n1: ["ietsi-6103/complicated-uti-imaging-2"]
    n2: ["ietsi-6103/complicated-uti-imaging-3"]
    n3: ["ietsi-6103/complicated-uti-imaging-4"]
    n4: ["ietsi-6103/complicated-uti-imaging-5"]
    n5: ["ietsi-6103/complicated-uti-imaging-6"]
    n6: ["ietsi-6103/complicated-uti-imaging-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Imaging in complicated urinary infection" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Complicated urinary infection<br/>in an adult"]
    n1{"Deterioration, septic shock or<br/>persistent symptoms after 48 to<br/>72 hours of appropriate<br/>antibiotics?"}
    n2{"Suspected obstruction or<br/>structural disease, especially<br/>with stones, low filtration,<br/>alkaline urine or retention?"}
    n3["Obtain urinary tract ultrasound"]
    n4{"Is hydronephrosis present?"}
    n5["Arrange appropriate abdominal<br/>and pelvic CT assessment for<br/>obstruction or complications<br/>alongside urgent management"]
    n6["Avoid routine additional<br/>imaging and reassess the<br/>clinical course"]
    n0 --> n1
    n1 -->|"Yes"| n5
    n1 -->|"No"| n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n6
    n3 --> n4
    n4 -->|"Yes"| n5
    n4 -->|"No"| n6
```

Adapted from [EsSalud, IETSI, Peru (2026)](https://repositorio.essalud.gob.pe/handle/20.500.12959/6103) under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). MedMD selected, translated and redrew these decisions. This draft reflects the cited Peruvian edition.
