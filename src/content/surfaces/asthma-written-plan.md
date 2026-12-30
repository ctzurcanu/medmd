---
title: "Checking a written asthma action plan"
license: cc-by-nc-sa-4.0
diagram:
  summary: "Identify practical barriers and check that the patient knows when to seek urgent help."
  topic: Lungs and breathing
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Asthma"}]
  specialties: ["Pulmonology"]
  systems: ["Respiratory system"]
  stages: ["Follow-up"]
  patients: ["Adults", "Adolescents"]
  boxes:
    n0: ["ietsi-6107/asthma-written-plan-1"]
    n1: ["ietsi-6107/asthma-written-plan-2"]
    n2: ["ietsi-6107/asthma-written-plan-3"]
    n3: ["ietsi-6107/asthma-written-plan-4"]
    n4: ["ietsi-6107/asthma-written-plan-5"]
    n5: ["ietsi-6107/asthma-written-plan-6"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Checking a written asthma action plan" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Review controller and reliever<br/>roles, inhaler technique and<br/>symptom monitoring"]
    n1{"Are there barriers such as<br/>cost, missed doses, adverse<br/>effect concerns or a need for<br/>assistance?"}
    n2["Adapt education and involve a<br/>caregiver when needed"]
    n3["Record usual treatment, warning<br/>signs, adjustments and trigger<br/>reduction"]
    n4["Include prescribed rescue<br/>doses, emergency signs,<br/>contacts and nearby services"]
    n5["Check understanding during<br/>routine, emergency and hospital<br/>visits"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n2 --> n3
    n3 --> n4
    n4 --> n5
```

Adapted from [EsSalud, IETSI, Peru (2026)](https://repositorio.essalud.gob.pe/handle/20.500.12959/6107) under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). MedMD selected, translated and redrew these decisions. This draft reflects the cited Peruvian edition.
