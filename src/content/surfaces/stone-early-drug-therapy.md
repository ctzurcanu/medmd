---
title: "When to combine diet and medicines for stone prevention"
license: cc-by-nc-4.0
diagram:
  summary: "Check stone type, severe urine abnormalities and symptom burden before relying on diet alone."
  topic: Kidneys and urinary tract
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Kidney stones"}]
  specialties: ["Nephrology", "Urology"]
  systems: ["Urinary system"]
  stages: ["Prevention", "Treatment"]
  patients: ["Adults"]
  boxes:
    n0: ["cari-stones-2026/stone-early-drug-therapy-1"]
    n1: ["cari-stones-2026/stone-early-drug-therapy-2"]
    n2: ["cari-stones-2026/stone-early-drug-therapy-3"]
    n3: ["cari-stones-2026/stone-early-drug-therapy-4"]
    n4: ["cari-stones-2026/stone-early-drug-therapy-5"]
    n5: ["cari-stones-2026/stone-early-drug-therapy-6"]
    n6: ["cari-stones-2026/stone-early-drug-therapy-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "When to combine diet and medicines for stone prevention" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Plan individual nutrition<br/>therapy for recurrent kidney<br/>stones"]
    n1{"Uric acid stones or cystinuria?"}
    n2["Discuss early urine<br/>alkalinisation and<br/>stone-specific treatment with<br/>the specialist"]
    n3{"Urine citrate below 0.5 mmol or<br/>calcium above 10 mmol per 24<br/>hours?"}
    n4["Discuss early medication<br/>alongside nutrition therapy for<br/>severe abnormalities or high<br/>symptom burden"]
    n5{"High symptom burden?"}
    n6["Begin with nutrition therapy<br/>and reassess urine findings<br/>before adding medicines"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
    n5 -->|"Yes"| n4
    n5 -->|"No"| n6
```

Adapted from Tunnicliffe et al., Kidney International Reports 11 (2026), 106346, [Prevention of Recurrent Kidney Stones: A CARI Guidelines Summary](https://doi.org/10.1016/j.ekir.2026.106346), [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). MedMD selected and reworded the recommendations for this flowchart.
