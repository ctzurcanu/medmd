---
title: "Anaemia or macrocytosis during zidovudine treatment"
license: us-government-work
diagram:
  summary: "Differentiate an isolated rise in cell size from persistent severe anaemia in children."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "HIV infection"}, {"name": "Anaemia"}]
  specialties: ["Paediatrics", "Infectious diseases", "Haematology"]
  systems: ["Immune system", "Blood"]
  stages: ["Treatment"]
  patients: ["Children", "Adolescents"]
  boxes:
    n0: ["nih-hiv-paediatric/hiv-child-zidovudine-anaemia-1"]
    n1: ["nih-hiv-paediatric/hiv-child-zidovudine-anaemia-2"]
    n2: ["nih-hiv-paediatric/hiv-child-zidovudine-anaemia-3"]
    n3: ["nih-hiv-paediatric/hiv-child-zidovudine-anaemia-4"]
    n4: ["nih-hiv-paediatric/hiv-child-zidovudine-anaemia-5"]
    n5: ["nih-hiv-paediatric/hiv-child-zidovudine-anaemia-6"]
    n6: ["nih-hiv-paediatric/hiv-child-zidovudine-anaemia-7"]
    n7: ["nih-hiv-paediatric/hiv-child-zidovudine-anaemia-8"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Anaemia or macrocytosis during zidovudine treatment" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Child with HIV on zidovudine<br/>has a change in red cell<br/>indices"]
    n1{"Is this isolated asymptomatic<br/>macrocytosis without anaemia?"}
    n2["No specific treatment for<br/>macrocytosis is needed"]
    n3["Assess anaemia and address iron<br/>deficiency, infection or<br/>malignancy"]
    n4["Stop other marrow-toxic<br/>medicines if feasible"]
    n5{"Persistent severe anaemia<br/>attributed to antiretroviral<br/>therapy?"}
    n6["Switch to a suitable regimen<br/>without zidovudine"]
    n7["Continue clinical and blood<br/>count follow-up"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n3 --> n4
    n4 --> n5
    n5 -->|"Yes"| n6
    n5 -->|"No"| n7
```

Independent clinical draft based on US panel recommendations. Check the current guidance with the treating HIV team.
