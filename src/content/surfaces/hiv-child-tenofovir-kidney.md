---
title: "Renal monitoring for children on tenofovir disoproxil"
license: us-government-work
diagram:
  summary: "Identify signs of tubular injury and decide when to check serum phosphate."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "HIV infection"}, {"name": "Kidney injury"}]
  specialties: ["Paediatrics", "Infectious diseases", "Nephrology"]
  systems: ["Immune system", "Urinary system"]
  stages: ["Follow-up"]
  patients: ["Children", "Adolescents"]
  boxes:
    n0: ["nih-hiv-paediatric/hiv-child-tenofovir-kidney-1"]
    n1: ["nih-hiv-paediatric/hiv-child-tenofovir-kidney-2"]
    n2: ["nih-hiv-paediatric/hiv-child-tenofovir-kidney-3"]
    n3: ["nih-hiv-paediatric/hiv-child-tenofovir-kidney-4"]
    n4: ["nih-hiv-paediatric/hiv-child-tenofovir-kidney-5"]
    n5: ["nih-hiv-paediatric/hiv-child-tenofovir-kidney-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Renal monitoring for children on tenofovir disoproxil" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["While taking tenofovir<br/>disoproxil check urine protein,<br/>urine glucose and serum<br/>creatinine every 3 to 6 months"]
    n1{"Persistent urinary protein or<br/>glucose, bone or muscle pain,<br/>or weakness?"}
    n2["Measure serum phosphate and<br/>assess for tubular dysfunction"]
    n3{"Is tenofovir disoproxil a<br/>likely cause of renal injury?"}
    n4["Consider an appropriate<br/>alternative with the HIV team"]
    n5["Maintain monitoring frequency<br/>as treatment duration increases"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n2 --> n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
```

Independent clinical draft based on US panel recommendations. Check the current guidance with the treating HIV team.
