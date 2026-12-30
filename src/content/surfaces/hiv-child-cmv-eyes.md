---
title: "Retinal screening in young children with HIV"
license: us-government-work
diagram:
  summary: "Plan screening for children who may be unable to describe sight changes."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Cytomegalovirus retinitis"}, {"name": "HIV infection"}]
  specialties: ["Paediatrics", "Infectious diseases", "Ophthalmology"]
  systems: ["Immune system", "Sense organs"]
  stages: ["Screening"]
  patients: ["Children"]
  boxes:
    n0: ["nih-hiv-oi-child/hiv-child-cmv-eyes-1"]
    n1: ["nih-hiv-oi-child/hiv-child-cmv-eyes-2"]
    n2: ["nih-hiv-oi-child/hiv-child-cmv-eyes-3"]
    n3: ["nih-hiv-oi-child/hiv-child-cmv-eyes-4"]
    n4: ["nih-hiv-oi-child/hiv-child-cmv-eyes-5"]
    n5: ["nih-hiv-oi-child/hiv-child-cmv-eyes-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Retinal screening in young children with HIV" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Child younger than 5 years with<br/>HIV and positive CMV serology"]
    n1{"What is the HIV stage?"}
    n2["Arrange a dilated retinal<br/>examination by an<br/>ophthalmologist every 6 months"]
    n3{"Can the child reliably describe<br/>visual symptoms?"}
    n4["Review visual symptoms with the<br/>family and assess new concerns<br/>promptly"]
    n5["Consider ophthalmic screening<br/>even at a higher CD4 count"]
    n0 --> n1
    n1 -->|"Stage 3"| n2
    n1 -->|"Stage 1 or 2"| n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n5
```

Independent clinical draft based on US panel recommendations. Check the current guidance with the treating HIV team.
