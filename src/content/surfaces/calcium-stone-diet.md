---
title: "Diet after calcium stones"
license: cc-by-nc-4.0
diagram:
  summary: "Set sodium and calcium goals while preserving a varied diet for calcium oxalate stone formers."
  topic: Kidneys and urinary tract
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Kidney stones"}]
  specialties: ["Nephrology", "Urology"]
  systems: ["Urinary system"]
  stages: ["Prevention"]
  patients: ["Adults"]
  boxes:
    n0: ["cari-stones-2026/calcium-stone-diet-1"]
    n1: ["cari-stones-2026/calcium-stone-diet-2"]
    n2: ["cari-stones-2026/calcium-stone-diet-3"]
    n3: ["cari-stones-2026/calcium-stone-diet-4"]
    n4: ["cari-stones-2026/calcium-stone-diet-5"]
    n5: ["cari-stones-2026/calcium-stone-diet-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Diet after calcium stones" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Confirm calcium-based stones<br/>and review diet"]
    n1["Aim for less than 2300 mg<br/>sodium daily"]
    n2["Use the recommended dietary<br/>calcium intake for age,<br/>including 1000 mg daily for<br/>adults under 70"]
    n3{"Calcium oxalate stones?"}
    n4["Avoid a blanket low-oxalate<br/>diet. Preserve adequate calcium<br/>even with high urine oxalate"]
    n5["Emphasise fruit and vegetables<br/>and limit nondairy animal<br/>protein"]
    n0 --> n1
    n1 --> n2
    n2 --> n3
    n3 -->|"Yes"| n4
    n3 -->|"Other calcium stones"| n5
    n4 --> n5
```

Adapted from Tunnicliffe et al., Kidney International Reports 11 (2026), 106346, [Prevention of Recurrent Kidney Stones: A CARI Guidelines Summary](https://doi.org/10.1016/j.ekir.2026.106346), [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). MedMD selected and reworded the recommendations for this flowchart.
