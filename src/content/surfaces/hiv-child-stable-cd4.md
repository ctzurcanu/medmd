---
title: "Spacing CD4 checks in children with HIV"
license: us-government-work
diagram:
  summary: "Separate CD4 surveillance from ongoing viral load checks in stable children."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "HIV infection"}]
  specialties: ["Paediatrics", "Infectious diseases"]
  systems: ["Immune system"]
  stages: ["Follow-up"]
  patients: ["Children", "Adolescents"]
  boxes:
    n0: ["nih-hiv-paediatric/hiv-child-stable-cd4-1"]
    n1: ["nih-hiv-paediatric/hiv-child-stable-cd4-2"]
    n2: ["nih-hiv-paediatric/hiv-child-stable-cd4-3"]
    n3: ["nih-hiv-paediatric/hiv-child-stable-cd4-4"]
    n4: ["nih-hiv-paediatric/hiv-child-stable-cd4-5"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Spacing CD4 checks in children with HIV" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Child in routine HIV follow-up"]
    n1{"Adherent, clinically stable and<br/>consistently suppressed?"}
    n2{"CD4 well above the level<br/>associated with opportunistic<br/>infection risk?"}
    n3["Consider checking CD4 every 6<br/>to 12 months while continuing<br/>viral load every 3 to 4 months"]
    n4["Maintain closer review and<br/>investigate any deterioration<br/>with additional CD4 and viral<br/>load testing"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n4
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
```

Independent clinical draft based on US panel recommendations. Check the current guidance with the treating HIV team.
