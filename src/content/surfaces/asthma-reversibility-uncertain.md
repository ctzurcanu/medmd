---
title: "Asthma symptoms despite negative bronchodilator testing"
license: cc-by-nc-sa-4.0
diagram:
  summary: "Decide when to repeat spirometry and when to pursue other explanations."
  topic: Lungs and breathing
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Asthma"}]
  specialties: ["Pulmonology"]
  systems: ["Respiratory system"]
  stages: ["Diagnosis"]
  patients: ["Adults", "Adolescents"]
  boxes:
    n0: ["ietsi-6107/asthma-reversibility-uncertain-1"]
    n1: ["ietsi-6107/asthma-reversibility-uncertain-2"]
    n2: ["ietsi-6107/asthma-reversibility-uncertain-3"]
    n3: ["ietsi-6107/asthma-reversibility-uncertain-4"]
    n4: ["ietsi-6107/asthma-reversibility-uncertain-5"]
    n5: ["ietsi-6107/asthma-reversibility-uncertain-6"]
    n6: ["ietsi-6107/asthma-reversibility-uncertain-7"]
    n7: ["ietsi-6107/asthma-reversibility-uncertain-8"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Asthma symptoms despite negative bronchodilator testing" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Variable respiratory symptoms<br/>with a negative bronchodilator<br/>response"]
    n1["If acutely unwell treat<br/>urgently without waiting for<br/>further diagnostic testing"]
    n2{"When stable, does clinical<br/>suspicion remain high?"}
    n3["Review factors limiting<br/>reversibility and repeat<br/>testing during active symptoms"]
    n4{"Does uncertainty persist?"}
    n5["Consider further testing or a<br/>supervised treatment trial with<br/>follow-up"]
    n6["Evaluate alternative diagnoses"]
    n7["Base diagnosis on the complete<br/>findings since a low FEV1 alone<br/>is insufficient"]
    n0 --> n1
    n1 --> n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n6
    n3 --> n4
    n4 -->|"Yes"| n5
    n4 -->|"No"| n7
```

Adapted from [EsSalud, IETSI, Peru (2026)](https://repositorio.essalud.gob.pe/handle/20.500.12959/6107) under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). MedMD selected, translated and redrew these decisions. This draft reflects the cited Peruvian edition.
