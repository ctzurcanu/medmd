---
title: "Eye symptoms and CMV screening in advanced HIV"
license: us-government-work
diagram:
  summary: "Distinguish urgent ophthalmic assessment from scheduled surveillance for silent retinitis."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "HIV infection"}, {"name": "Cytomegalovirus retinitis"}]
  specialties: ["Infectious diseases", "Ophthalmology"]
  systems: ["Immune system", "Sense organs"]
  stages: ["Diagnosis", "Screening"]
  patients: ["Adults", "Adolescents"]
  boxes:
    n0: ["nih-hiv-oi-adult/hiv-cmv-eye-referral-1"]
    n1: ["nih-hiv-oi-adult/hiv-cmv-eye-referral-2"]
    n2: ["nih-hiv-oi-adult/hiv-cmv-eye-referral-3"]
    n3: ["nih-hiv-oi-adult/hiv-cmv-eye-referral-4"]
    n4: ["nih-hiv-oi-adult/hiv-cmv-eye-referral-5"]
    n5: ["nih-hiv-oi-adult/hiv-cmv-eye-referral-6"]
    n6: ["nih-hiv-oi-adult/hiv-cmv-eye-referral-7"]
    n7: ["nih-hiv-oi-adult/hiv-cmv-eye-referral-8"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Eye symptoms and CMV screening in advanced HIV" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Advanced HIV without known CMV<br/>retinitis"]
    n1{"New floaters or change in<br/>visual acuity?"}
    n2["Arrange urgent ophthalmology<br/>assessment"]
    n3{"Is CD4 below 100 cells per<br/>cubic millimetre?"}
    n4["Arrange a baseline eye<br/>examination and explain warning<br/>symptoms"]
    n5{"Is CD4 below 50 cells per cubic<br/>millimetre?"}
    n6["Schedule ophthalmic<br/>examinations every 3 to 4<br/>months even without symptoms"]
    n7["Review promptly if visual<br/>symptoms or immune<br/>deterioration develop"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n3 -->|"Yes"| n4
    n3 -->|"No"| n7
    n4 --> n5
    n5 -->|"Yes"| n6
    n5 -->|"No"| n7
```

Independent clinical draft based on US panel recommendations. Check the current guidance with the treating HIV team.
