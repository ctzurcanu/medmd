---
title: "Hormonal treatment of hot flushes"
license: us-government-work
diagram:
  summary: "First review contraindications and individual risk. The presence of the uterus changes which hormonal regimens can be considered."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Menopause"}]
  specialties: ["Obstetrics and gynecology"]
  systems: ["Reproductive system"]
  stages: ["Treatment"]
  patients: ["Adults"]
  boxes:
    decision: ["va-menopause-2026/r2", "va-menopause-2026/r3", "va-menopause-2026/r4", "va-menopause-2026/r5"]
    path0: ["va-menopause-2026/r2", "va-menopause-2026/r3"]
    path1: ["va-menopause-2026/r4"]
    path2: ["va-menopause-2026/r5"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Hormonal treatment of hot flushes" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    decision{"If systemic therapy is<br/>appropriate, is the uterus<br/>present?"}
    decision -->|"Yes"| path0["Use systemic estradiol with<br/>progesterone or review the<br/>combined alternative"]
    decision -->|"No"| path1["Consider systemic estradiol<br/>alone"]
    decision -->|"Considering progestogen alone"| path2["Generally avoid for this<br/>indication"]
```

These options apply to the adult population described in the VA/DoD guideline. Select a box for the recommendation, its strength and the source page.
