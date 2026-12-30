---
title: "CD4 follow-up in pregnancy"
license: us-government-work
diagram:
  summary: "Choose the interval after the initial antenatal CD4 measurement."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "HIV infection in pregnancy"}]
  specialties: ["Obstetrics", "Infectious diseases"]
  systems: ["Reproductive system", "Immune system"]
  stages: ["Follow-up"]
  patients: ["Pregnant women"]
  boxes:
    n0: ["nih-hiv-perinatal/hiv-pregnancy-cd4-1"]
    n1: ["nih-hiv-perinatal/hiv-pregnancy-cd4-2"]
    n2: ["nih-hiv-perinatal/hiv-pregnancy-cd4-3"]
    n3: ["nih-hiv-perinatal/hiv-pregnancy-cd4-4"]
    n4: ["nih-hiv-perinatal/hiv-pregnancy-cd4-5"]
    n5: ["nih-hiv-perinatal/hiv-pregnancy-cd4-6"]
    n6: ["nih-hiv-perinatal/hiv-pregnancy-cd4-7"]
    n7: ["nih-hiv-perinatal/hiv-pregnancy-cd4-8"]
    n8: ["nih-hiv-perinatal/hiv-pregnancy-cd4-9"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "CD4 follow-up in pregnancy" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Measure CD4 at entry to<br/>antenatal care and review<br/>previous results"]
    n1{"Detectable viral load or<br/>inconsistent adherence?"}
    n2["Check CD4 at least every 3<br/>months"]
    n3{"On treatment for less than 2<br/>years?"}
    n4{"CD4 below 300 cells per cubic<br/>millimetre?"}
    n5["Check CD4 every 6 months"]
    n6{"Consistently suppressed with<br/>CD4 persistently above 300 and<br/>treatment well tolerated?"}
    n7["No routine repeat CD4 needed<br/>during this pregnancy"]
    n8["Individualise repeat checks<br/>with the HIV team according to<br/>clinical and immune status"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n6
    n4 -->|"Yes"| n2
    n4 -->|"No"| n5
    n6 -->|"Yes"| n7
    n6 -->|"No"| n8
```

Independent clinical draft based on US panel recommendations. Check the current guidance with the treating HIV team.
