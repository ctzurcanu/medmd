---
title: "Imaging suspected recurrent kidney stones"
license: cc-by-nc-4.0
diagram:
  summary: "Identify when ultrasound can be considered instead of repeat CT in nonpregnant adults."
  topic: Kidneys and urinary tract
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Kidney stones"}]
  specialties: ["Nephrology", "Urology"]
  systems: ["Urinary system"]
  stages: ["Diagnosis"]
  patients: ["Adults"]
  boxes:
    n0: ["cari-stones-2026/stone-imaging-recurrence-1"]
    n1: ["cari-stones-2026/stone-imaging-recurrence-2"]
    n2: ["cari-stones-2026/stone-imaging-recurrence-3"]
    n3: ["cari-stones-2026/stone-imaging-recurrence-4"]
    n4: ["cari-stones-2026/stone-imaging-recurrence-5"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Imaging suspected recurrent kidney stones" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Nonpregnant adult with<br/>suspected stone recurrence"]
    n1{"Acute abdominal, flank or loin<br/>pain?"}
    n2{"Concern for obstruction,<br/>infection or threat to the<br/>urinary tract?"}
    n3["Assess urgently. Low-dose<br/>noncontrast CT is recommended<br/>for acute stone detection"]
    n4["Consider ultrasound for<br/>uncomplicated recurrence or<br/>non-acute follow-up"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"Non-acute review"| n4
    n2 -->|"Yes or uncertain"| n3
    n2 -->|"Uncomplicated recurrence"| n4
```

Adapted from Tunnicliffe et al., Kidney International Reports 11 (2026), 106346, [Prevention of Recurrent Kidney Stones: A CARI Guidelines Summary](https://doi.org/10.1016/j.ekir.2026.106346), [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). MedMD selected and reworded the recommendations for this flowchart.
