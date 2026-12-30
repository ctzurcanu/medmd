---
title: "Admission despite a lower pneumonia severity score"
license: cc-by-nc-sa-4.0
diagram:
  summary: "Identify reasons an adult with a low CRB-65 or CURB-65 score may still need inpatient care."
  topic: Lungs and breathing
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Community-acquired pneumonia"}]
  specialties: ["Pulmonology", "Emergency medicine"]
  systems: ["Respiratory system"]
  stages: ["Diagnosis"]
  patients: ["Adults"]
  boxes:
    n0: ["ietsi-5805/pneumonia-low-score-admission-1"]
    n1: ["ietsi-5805/pneumonia-low-score-admission-2"]
    n2: ["ietsi-5805/pneumonia-low-score-admission-3"]
    n3: ["ietsi-5805/pneumonia-low-score-admission-4"]
    n4: ["ietsi-5805/pneumonia-low-score-admission-5"]
    n5: ["ietsi-5805/pneumonia-low-score-admission-6"]
    n6: ["ietsi-5805/pneumonia-low-score-admission-7"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Admission despite a lower pneumonia severity score" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Adult with community-acquired<br/>bacterial pneumonia"]
    n1{"Is the chosen CRB-65 or CURB-65<br/>score at least 2?"}
    n2["Use the hospital management<br/>pathway"]
    n3{"Unable to maintain oral intake,<br/>decompensated comorbidity or<br/>deterioration from usual<br/>function or oxygenation?"}
    n4{"Substance use history or<br/>chronic cognitive or physical<br/>impairment without adequate<br/>support?"}
    n5["Reassess admission with<br/>clinical and social risk in<br/>mind despite the low score"]
    n6["Consider outpatient care with<br/>clear warning signs and<br/>reassessment"]
    n0 --> n1
    n1 -->|"Yes"| n2
    n1 -->|"No"| n3
    n3 -->|"Yes"| n5
    n3 -->|"No"| n4
    n4 -->|"Yes"| n5
    n4 -->|"No"| n6
```

Adapted from [EsSalud, IETSI, Peru (2025)](https://repositorio.essalud.gob.pe/handle/20.500.12959/5805) under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). MedMD selected, translated and redrew these decisions. This draft reflects the cited Peruvian edition.
