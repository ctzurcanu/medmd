---
title: "Switching or adding treatment for persistent depression"
license: cc-by-nc-sa-4.0
diagram:
  summary: "Review an inadequate response to an adequate antidepressant trial in moderate or severe depression."
  topic: Mental health and substance use
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Depression"}]
  specialties: ["Psychiatry"]
  systems: ["Mental health"]
  stages: ["Treatment"]
  patients: ["Adults"]
  boxes:
    n0: ["ietsi-5013/depression-switch-or-augment-1"]
    n1: ["ietsi-5013/depression-switch-or-augment-2"]
    n2: ["ietsi-5013/depression-switch-or-augment-3"]
    n3: ["ietsi-5013/depression-switch-or-augment-4"]
    n4: ["ietsi-5013/depression-switch-or-augment-5"]
    n5: ["ietsi-5013/depression-switch-or-augment-6"]
    n6: ["ietsi-5013/depression-switch-or-augment-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Switching or adding treatment for persistent depression" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Review diagnosis, symptom<br/>progression, adherence and<br/>barriers with the patient"]
    n1{"Has addressing these factors<br/>produced a response?"}
    n2["Continue response and safety<br/>monitoring"]
    n3["Review comorbidities,<br/>interactions, preferences and<br/>feasibility with the<br/>prescribing team"]
    n4{"Which strategy fits the<br/>individual risk and benefit<br/>discussion?"}
    n5["Plan a supervised transition to<br/>another suitable antidepressant"]
    n6["Discuss a suitable<br/>complementary medicine with<br/>specialist oversight and<br/>monitoring"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n3 --> n4
    n4 -->|"Switch"| n5
    n4 -->|"Augment"| n6
```

Adapted from [EsSalud, IETSI, Peru (2023)](https://repositorio.essalud.gob.pe/handle/20.500.12959/5013) under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). MedMD selected, translated and redrew these decisions. This draft reflects the cited Peruvian edition.
