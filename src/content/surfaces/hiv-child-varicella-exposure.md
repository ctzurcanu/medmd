---
title: "Chickenpox exposure in a child with HIV"
license: us-government-work
diagram:
  summary: "Select post-exposure protection and plan later vaccination according to immune status."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Chickenpox"}, {"name": "HIV infection"}]
  specialties: ["Paediatrics", "Infectious diseases"]
  systems: ["Immune system"]
  stages: ["Prevention"]
  patients: ["Children", "Adolescents"]
  boxes:
    n0: ["nih-hiv-oi-child/hiv-child-varicella-exposure-1"]
    n1: ["nih-hiv-oi-child/hiv-child-varicella-exposure-2"]
    n2: ["nih-hiv-oi-child/hiv-child-varicella-exposure-3"]
    n3: ["nih-hiv-oi-child/hiv-child-varicella-exposure-4"]
    n4: ["nih-hiv-oi-child/hiv-child-varicella-exposure-5"]
    n5: ["nih-hiv-oi-child/hiv-child-varicella-exposure-6"]
    n6: ["nih-hiv-oi-child/hiv-child-varicella-exposure-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Chickenpox exposure in a child with HIV" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Significant exposure to<br/>chickenpox or shingles"]
    n1{"Susceptible to varicella or<br/>severe stage 3<br/>immunosuppression?"}
    n2["Arrange varicella-zoster immune<br/>globulin as soon as possible,<br/>ideally within 96 hours and up<br/>to 10 days after exposure"]
    n3["Reassess vaccine eligibility 5<br/>months after immune globulin"]
    n4{"At least 12 months old, HIV<br/>stage 1 or 2 and no evidence of<br/>immunity?"}
    n5["Give single-antigen varicella<br/>vaccine according to the<br/>two-dose schedule"]
    n6["Review immunity and stage at<br/>follow-up and avoid varicella<br/>vaccine in stage 3"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n6
    n2 --> n3
    n3 --> n4
    n4 -->|"Yes"| n5
    n4 -->|"No"| n6
```

Independent clinical draft based on US panel recommendations. Check the current guidance with the treating HIV team.
