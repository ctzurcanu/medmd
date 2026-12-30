---
title: "Lumbar puncture during early neonatal sepsis care"
license: cc-by-nc-sa-4.0
diagram:
  summary: "Reassess the need for lumbar puncture if antibiotics started before investigation for meningitis."
  topic: Pregnancy and newborn
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Early-onset neonatal sepsis"}, {"name": "Neonatal meningitis"}]
  specialties: ["Neonatology", "Infectious diseases"]
  systems: ["Nervous system", "Whole body"]
  stages: ["Diagnosis"]
  patients: ["Newborns"]
  boxes:
    n0: ["ietsi-6106/neonatal-sepsis-lumbar-review-1"]
    n1: ["ietsi-6106/neonatal-sepsis-lumbar-review-2"]
    n2: ["ietsi-6106/neonatal-sepsis-lumbar-review-3"]
    n3: ["ietsi-6106/neonatal-sepsis-lumbar-review-4"]
    n4: ["ietsi-6106/neonatal-sepsis-lumbar-review-5"]
    n5: ["ietsi-6106/neonatal-sepsis-lumbar-review-6"]
    n6: ["ietsi-6106/neonatal-sepsis-lumbar-review-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Lumbar puncture during early neonatal sepsis care" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Newborn at risk of early sepsis<br/>under urgent neonatal<br/>assessment"]
    n1{"Already receiving antibiotics<br/>without an initial lumbar<br/>puncture?"}
    n2{"Neurological compromise<br/>present?"}
    n3["Arrange lumbar puncture if safe<br/>without delaying antibiotics<br/>and coordinate immediate<br/>transfer if unavailable"]
    n4{"Neurological compromise, strong<br/>infection concern, inadequate<br/>response or positive blood<br/>culture other than<br/>coagulase-negative<br/>staphylococci?"}
    n5["Consider lumbar puncture once<br/>safe with the neonatal team"]
    n6["Maintain close clinical review<br/>and reassess if concerns emerge"]
    n0 --> n1
    n1 -->|"Yes"| n4
    n1 -->|"No"| n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n6
    n4 -->|"Yes"| n5
    n4 -->|"No"| n6
```

Adapted from [EsSalud, IETSI, Peru (2026)](https://repositorio.essalud.gob.pe/handle/20.500.12959/6106) under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). MedMD selected, translated and redrew these decisions. This draft reflects the cited Peruvian edition.
