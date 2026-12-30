---
title: "Choosing a pain scale in paediatric palliative care"
license: cc-by-nc-sa-4.0
diagram:
  summary: "Match observation or self-report to age and cognitive ability before grading pain intensity."
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Pain in paediatric palliative care"}]
  specialties: ["Paediatrics", "Palliative care"]
  systems: ["Whole body"]
  stages: ["Diagnosis"]
  patients: ["Newborns", "Infants", "Children", "Adolescents"]
  boxes:
    n0: ["ietsi-5799/paediatric-palliative-pain-scale-1"]
    n1: ["ietsi-5799/paediatric-palliative-pain-scale-2"]
    n2: ["ietsi-5799/paediatric-palliative-pain-scale-3"]
    n3: ["ietsi-5799/paediatric-palliative-pain-scale-4"]
    n4: ["ietsi-5799/paediatric-palliative-pain-scale-5"]
    n5: ["ietsi-5799/paediatric-palliative-pain-scale-6"]
    n6: ["ietsi-5799/paediatric-palliative-pain-scale-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Choosing a pain scale in paediatric palliative care" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Assess the child’s<br/>developmental and communication<br/>abilities"]
    n1{"Cognitive impairment and age 2<br/>months to 18 years?"}
    n2["Use the revised FLACC<br/>observational scale"]
    n3{"Which age group applies?"}
    n4["Use the Neonatal Infant Pain<br/>Scale"]
    n5["Use FLACC to assess face, legs,<br/>activity, cry and consolability"]
    n6["Consider a faces scale from 4<br/>to 12 years or a visual<br/>analogue scale above age 7 if<br/>the child understands it"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n3 -->|"Under 1 month"| n4
    n3 -->|"1 month to 3 years"| n5
    n3 -->|"4 years or older"| n6
```

Adapted from [EsSalud, IETSI, Peru (2025)](https://repositorio.essalud.gob.pe/handle/20.500.12959/5799) under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). MedMD selected, translated and redrew these decisions. This draft reflects the cited Peruvian edition.
