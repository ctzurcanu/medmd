---
title: "Genitourinary symptoms after menopause"
license: us-government-work
diagram:
  summary: "Review the predominant symptom, personal cancer history and contraindications before choosing therapy."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Menopause"}]
  specialties: ["Obstetrics and gynecology"]
  systems: ["Reproductive system"]
  stages: ["Treatment"]
  patients: ["Adults"]
  boxes:
    decision: ["va-menopause-2026/r22", "va-menopause-2026/r24", "va-menopause-2026/r25", "va-menopause-2026/r29"]
    path0: ["va-menopause-2026/r22"]
    path1: ["va-menopause-2026/r24"]
    path2: ["va-menopause-2026/r25"]
    path3: ["va-menopause-2026/r29"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Genitourinary symptoms after menopause" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    decision{"What is causing difficulty?"}
    decision -->|"Genitourinary syndrome"| path0["Consider local vaginal<br/>estrogen"]
    decision -->|"Pain with intercourse"| path1["Consider local estrogen or<br/>vaginal DHEA"]
    decision -->|"Vaginal dryness"| path2["Discuss moisturizers or<br/>suitable prescription options"]
    decision -->|"Laser treatment proposed"| path3["Vaginal lasers are<br/>discouraged"]
```

These options apply to the adult population described in the VA/DoD guideline. Select a box for the recommendation, its strength and the source page.
