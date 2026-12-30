---
title: "Pneumocystis prevention in infants with HIV exposure"
license: us-government-work
diagram:
  summary: "Distinguish confirmed infection from an exposure still being evaluated."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Pneumocystis pneumonia"}, {"name": "HIV infection"}]
  specialties: ["Paediatrics", "Infectious diseases"]
  systems: ["Immune system"]
  stages: ["Prevention"]
  patients: ["Infants"]
  boxes:
    n0: ["nih-hiv-oi-child/hiv-infant-pcp-1"]
    n1: ["nih-hiv-oi-child/hiv-infant-pcp-2"]
    n2: ["nih-hiv-oi-child/hiv-infant-pcp-3"]
    n3: ["nih-hiv-oi-child/hiv-infant-pcp-4"]
    n4: ["nih-hiv-oi-child/hiv-infant-pcp-5"]
    n5: ["nih-hiv-oi-child/hiv-infant-pcp-6"]
    n6: ["nih-hiv-oi-child/hiv-infant-pcp-7"]
    n7: ["nih-hiv-oi-child/hiv-infant-pcp-8"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Pneumocystis prevention in infants with HIV exposure" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Infant with perinatal HIV<br/>exposure"]
    n1{"Is HIV confirmed?"}
    n2["Start prophylaxis at 4 to 6<br/>weeks regardless of CD4 and<br/>continue through the first year"]
    n3["At 12 months reassess using<br/>age-specific CD4 criteria"]
    n4{"Can HIV be presumptively<br/>excluded by 4 to 8 weeks?"}
    n5["Continue scheduled HIV testing<br/>and reassess ongoing exposure"]
    n6["Consider prophylaxis until<br/>presumptive exclusion"]
    n7["For breastfeeding with<br/>sustained maternal suppression,<br/>close monitoring and qualifying<br/>negative tests, most experts<br/>omit prophylaxis"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n4
    n2 --> n3
    n4 -->|"Yes"| n5
    n4 -->|"No"| n6
    n6 --> n7
```

Independent clinical draft based on US panel recommendations. Check the current guidance with the treating HIV team.
