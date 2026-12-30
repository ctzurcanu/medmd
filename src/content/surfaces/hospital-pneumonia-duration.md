---
title: "When hospital pneumonia may require longer treatment"
license: cc-by-nc-sa-4.0
diagram:
  summary: "Review indications for extending antibiotics in hospital-acquired or ventilator-associated pneumonia."
  topic: Lungs and breathing
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Hospital-acquired pneumonia"}, {"name": "Ventilator-associated pneumonia"}]
  specialties: ["Pulmonology", "Intensive care", "Infectious diseases"]
  systems: ["Respiratory system"]
  stages: ["Follow-up"]
  patients: ["Adults"]
  boxes:
    n0: ["ietsi-5789/hospital-pneumonia-duration-1"]
    n1: ["ietsi-5789/hospital-pneumonia-duration-2"]
    n2: ["ietsi-5789/hospital-pneumonia-duration-3"]
    n3: ["ietsi-5789/hospital-pneumonia-duration-4"]
    n4: ["ietsi-5789/hospital-pneumonia-duration-5"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "When hospital pneumonia may require longer treatment" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Reassess response and<br/>microbiology before deciding<br/>total duration"]
    n1{"Structural lung disease, lung<br/>abscess, severe respiratory<br/>distress syndrome or septic<br/>shock?"}
    n2{"Immunocompromised or concurrent<br/>bloodstream infection with MRSA<br/>or multidrug-resistant<br/>Gram-negative bacteria?"}
    n3["Individualise duration and<br/>consider extending treatment<br/>with specialist review"]
    n4["In a responding patient without<br/>another indication, favour a<br/>short course of at most 8 days<br/>under this protocol"]
    n0 --> n1
    n1 -->|"Yes"| n3
    n1 -->|"No"| n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
```

Adapted from [EsSalud, IETSI, Peru (2025)](https://repositorio.essalud.gob.pe/handle/20.500.12959/5789) under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). MedMD selected, translated and redrew these decisions. This draft reflects the cited Peruvian edition.
