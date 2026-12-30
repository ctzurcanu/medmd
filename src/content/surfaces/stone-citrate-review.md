---
title: "Persistent low urine pH or citrate after dietary changes"
license: cc-by-nc-4.0
diagram:
  summary: "Consider potassium citrate and review alternatives when potassium is unsuitable."
  topic: Kidneys and urinary tract
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Kidney stones"}]
  specialties: ["Nephrology", "Urology"]
  systems: ["Urinary system"]
  stages: ["Prevention", "Treatment"]
  patients: ["Adults"]
  boxes:
    n0: ["cari-stones-2026/stone-citrate-review-1"]
    n1: ["cari-stones-2026/stone-citrate-review-2"]
    n2: ["cari-stones-2026/stone-citrate-review-3"]
    n3: ["cari-stones-2026/stone-citrate-review-4"]
    n4: ["cari-stones-2026/stone-citrate-review-5"]
    n5: ["cari-stones-2026/stone-citrate-review-6"]
    n6: ["cari-stones-2026/stone-citrate-review-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Persistent low urine pH or citrate after dietary changes" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Recurrent stones despite<br/>nutrition therapy"]
    n1{"Urine citrate still low or<br/>urine pH persistently low?"}
    n2["Review whether potassium<br/>citrate is appropriate and<br/>tolerated"]
    n3{"Suitable for potassium citrate?"}
    n4["Offer potassium citrate to<br/>reduce recurrence"]
    n5["Review other metabolic findings<br/>for a different prevention<br/>approach"]
    n6["Discuss sodium-based alkali<br/>alternatives. Review high<br/>urinary urate before choosing<br/>sodium bicarbonate"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n5
    n2 --> n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n6
```

Adapted from Tunnicliffe et al., Kidney International Reports 11 (2026), 106346, [Prevention of Recurrent Kidney Stones: A CARI Guidelines Summary](https://doi.org/10.1016/j.ekir.2026.106346), [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). MedMD selected and reworded the recommendations for this flowchart.
