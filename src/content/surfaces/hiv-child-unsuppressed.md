---
title: "Detectable HIV RNA after six months in children"
license: us-government-work
diagram:
  summary: "Confirm suspected failure while allowing for a slower response in some infants."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "HIV infection"}]
  specialties: ["Paediatrics", "Infectious diseases"]
  systems: ["Immune system"]
  stages: ["Diagnosis"]
  patients: ["Infants", "Children", "Adolescents"]
  boxes:
    n0: ["nih-hiv-paediatric/hiv-child-unsuppressed-1"]
    n1: ["nih-hiv-paediatric/hiv-child-unsuppressed-2"]
    n2: ["nih-hiv-paediatric/hiv-child-unsuppressed-3"]
    n3: ["nih-hiv-paediatric/hiv-child-unsuppressed-4"]
    n4: ["nih-hiv-paediatric/hiv-child-unsuppressed-5"]
    n5: ["nih-hiv-paediatric/hiv-child-unsuppressed-6"]
    n6: ["nih-hiv-paediatric/hiv-child-unsuppressed-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Detectable HIV RNA after six months in children" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["After 6 months on treatment,<br/>HIV RNA is at least 200 copies<br/>per mL"]
    n1["Confirm with repeat testing"]
    n2{"Does HIV RNA remain at least<br/>200 copies per mL?"}
    n3{"Infant with a high starting<br/>viral load that is still<br/>falling?"}
    n4["Some specialists continue<br/>therapy with close monitoring<br/>while assessing resistance risk"]
    n5["Evaluate virologic failure with<br/>the paediatric team, including<br/>dosing, adherence and<br/>resistance"]
    n6["Continue viral load monitoring<br/>and reassess recurrent<br/>elevations"]
    n0 --> n1
    n1 --> n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n6
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
```

Independent clinical draft based on US panel recommendations. Check the current guidance with the treating HIV team.
