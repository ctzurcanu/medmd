---
title: "Planning the mode of birth with HIV"
license: us-government-work
diagram:
  summary: "Decide when a scheduled caesarean birth is indicated for transmission prevention."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "HIV infection in pregnancy"}]
  specialties: ["Obstetrics", "Infectious diseases"]
  systems: ["Reproductive system", "Immune system"]
  stages: ["Prevention"]
  patients: ["Pregnant women"]
  boxes:
    n0: ["nih-hiv-perinatal/hiv-birth-planning-1"]
    n1: ["nih-hiv-perinatal/hiv-birth-planning-2"]
    n2: ["nih-hiv-perinatal/hiv-birth-planning-3"]
    n3: ["nih-hiv-perinatal/hiv-birth-planning-4"]
    n4: ["nih-hiv-perinatal/hiv-birth-planning-5"]
    n5: ["nih-hiv-perinatal/hiv-birth-planning-6"]
    n6: ["nih-hiv-perinatal/hiv-birth-planning-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Planning the mode of birth with HIV" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Assess HIV RNA within 4 weeks<br/>of birth"]
    n1{"Above 1000 copies per mL or<br/>unknown?"}
    n2{"Already in labour or membranes<br/>ruptured?"}
    n3["Seek immediate perinatal HIV<br/>advice and individualise the<br/>delivery plan"]
    n4["Recommend caesarean birth at 38<br/>weeks and discuss any change in<br/>timing with an expert if viral<br/>load falls rapidly"]
    n5["With ongoing treatment, use<br/>usual obstetric indications for<br/>timing and mode of birth"]
    n6["Avoid induction or caesarean<br/>birth solely for HIV prevention<br/>in this setting"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n5
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
    n5 --> n6
```

Independent clinical draft based on US panel recommendations. Check the current guidance with the treating HIV team.
