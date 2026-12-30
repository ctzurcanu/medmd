---
title: "Menopause treatment after breast cancer"
license: us-government-work
diagram:
  summary: "Distinguish local from systemic exposure and review the cancer treatment plan with oncology."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Breast cancer"}, {"name": "Menopause"}]
  specialties: ["Obstetrics and gynecology"]
  systems: ["Reproductive system"]
  stages: ["Treatment"]
  patients: ["Adults"]
  boxes:
    decision: ["va-menopause-2026/r41", "va-menopause-2026/r23"]
    path0: ["va-menopause-2026/r41"]
    path1: ["va-menopause-2026/r23"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Menopause treatment after breast cancer" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    decision{"Which treatment is under<br/>review?"}
    decision -->|"Systemic hormones after<br/>hormone-positive cancer"| path0["Generally avoid"]
    decision -->|"Local treatment for<br/>genitourinary symptoms"| path1["Discuss local vaginal<br/>estrogen with the treating<br/>team"]
```

These options apply to the adult population described in the VA/DoD guideline. Select a box for the recommendation, its strength and the source page.
