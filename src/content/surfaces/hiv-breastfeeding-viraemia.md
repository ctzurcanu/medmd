---
title: "Detectable maternal HIV RNA during breastfeeding"
license: us-government-work
diagram:
  summary: "Protect the infant while clarifying a new rise in viral load."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Perinatal HIV exposure"}]
  specialties: ["Paediatrics", "Infectious diseases", "Neonatology"]
  systems: ["Immune system"]
  stages: ["Prevention", "Follow-up"]
  patients: ["Newborns", "Infants"]
  boxes:
    n0: ["nih-hiv-perinatal/hiv-breastfeeding-viraemia-1"]
    n1: ["nih-hiv-perinatal/hiv-breastfeeding-viraemia-2"]
    n2: ["nih-hiv-perinatal/hiv-breastfeeding-viraemia-3"]
    n3: ["nih-hiv-perinatal/hiv-breastfeeding-viraemia-4"]
    n4: ["nih-hiv-perinatal/hiv-breastfeeding-viraemia-5"]
    n5: ["nih-hiv-perinatal/hiv-breastfeeding-viraemia-6"]
    n6: ["nih-hiv-perinatal/hiv-breastfeeding-viraemia-7"]
    n7: ["nih-hiv-perinatal/hiv-breastfeeding-viraemia-8"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Detectable maternal HIV RNA during breastfeeding" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Maternal HIV RNA reaches at<br/>least 50 copies per mL while<br/>breastfeeding"]
    n1["Interrupt breastfeeding and<br/>arrange safe replacement<br/>feeding immediately"]
    n2["Recheck viral load, evaluate<br/>adherence and causes, test the<br/>infant promptly and review<br/>infant therapy"]
    n3{"Did maternal HIV RNA reach 200<br/>copies per mL or more?"}
    n4["Most experts recommend<br/>permanently discontinuing<br/>breastfeeding"]
    n5{"Is repeat maternal HIV RNA<br/>below 50 copies per mL?"}
    n6["Discuss whether to resume<br/>breastfeeding in a shared<br/>decision with the family and<br/>team"]
    n7["Continue replacement feeding<br/>and specialist assessment of<br/>persistent viraemia"]
    n0 --> n1
    n1 --> n2
    n2 --> n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
    n5 -->|"Yes"| n6
    n5 -->|"No"| n7
```

Independent clinical draft based on US panel recommendations. Check the current guidance with the treating HIV team.
