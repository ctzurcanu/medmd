---
title: "HIV testing during and after breastfeeding"
license: us-government-work
diagram:
  summary: "Schedule infant nucleic acid testing throughout exposure and after the final feed."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Perinatal HIV exposure"}]
  specialties: ["Paediatrics", "Infectious diseases", "Neonatology"]
  systems: ["Immune system"]
  stages: ["Diagnosis"]
  patients: ["Newborns", "Infants"]
  boxes:
    n0: ["nih-hiv-perinatal/hiv-breastfed-testing-1"]
    n1: ["nih-hiv-perinatal/hiv-breastfed-testing-2"]
    n2: ["nih-hiv-perinatal/hiv-breastfed-testing-3"]
    n3: ["nih-hiv-perinatal/hiv-breastfed-testing-4"]
    n4: ["nih-hiv-perinatal/hiv-breastfed-testing-5"]
    n5: ["nih-hiv-perinatal/hiv-breastfed-testing-6"]
    n6: ["nih-hiv-perinatal/hiv-breastfed-testing-7"]
    n7: ["nih-hiv-perinatal/hiv-breastfed-testing-8"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "HIV testing during and after breastfeeding" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Test at birth, 14 to 21 days, 1<br/>to 2 months and 4 to 6 months"]
    n1["Insert an extra test if the gap<br/>between the last two visits<br/>would exceed 3 months"]
    n2{"Breastfeeding continuing beyond<br/>6 months?"}
    n3["Test at least every 3 months<br/>while exposure continues"]
    n4["Test again 4 to 6 weeks and 3<br/>months after breastfeeding<br/>stops"]
    n5{"Did the infant receive extended<br/>prophylaxis?"}
    n6["Ensure negative tests also<br/>cover 2 to 6 weeks after<br/>stopping prophylaxis and 3<br/>months after the final feed"]
    n7["Review all results with the<br/>paediatric HIV team"]
    n0 --> n1
    n1 --> n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
    n3 --> n4
    n4 --> n5
    n5 -->|"Yes"| n6
    n5 -->|"No"| n7
```

Independent clinical draft based on US panel recommendations. Check the current guidance with the treating HIV team.
