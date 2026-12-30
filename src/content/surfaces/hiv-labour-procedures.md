---
title: "Invasive procedures during labour with HIV"
license: us-government-work
diagram:
  summary: "Review fetal monitoring and obstetric interventions in light of recent viral suppression."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "HIV infection in pregnancy"}]
  specialties: ["Obstetrics", "Infectious diseases"]
  systems: ["Reproductive system", "Immune system"]
  stages: ["Prevention"]
  patients: ["Pregnant women"]
  boxes:
    n0: ["nih-hiv-perinatal/hiv-labour-procedures-1"]
    n1: ["nih-hiv-perinatal/hiv-labour-procedures-2"]
    n2: ["nih-hiv-perinatal/hiv-labour-procedures-3"]
    n3: ["nih-hiv-perinatal/hiv-labour-procedures-4"]
    n4: ["nih-hiv-perinatal/hiv-labour-procedures-5"]
    n5: ["nih-hiv-perinatal/hiv-labour-procedures-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Invasive procedures during labour with HIV" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Consider fetal monitoring or an<br/>intervention during labour"]
    n1{"Is HIV RNA known to be below 50<br/>copies per mL?"}
    n2["Avoid fetal scalp electrodes"]
    n3["Use ordinary obstetric<br/>indications for artificial<br/>membrane rupture or assisted<br/>vaginal delivery"]
    n4["Do not use fetal scalp<br/>electrodes with unsuppressed<br/>HIV"]
    n5["Avoid artificial membrane<br/>rupture and operative vaginal<br/>delivery where feasible with<br/>HIV RNA at least 50 copies per<br/>mL"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n4
    n2 --> n3
    n4 --> n5
```

Independent clinical draft based on US panel recommendations. Check the current guidance with the treating HIV team.
