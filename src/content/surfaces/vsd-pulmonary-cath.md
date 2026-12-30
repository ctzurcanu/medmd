---
title: "Pulmonary hypertension with a ventricular septal defect"
license: cc-by-nc-sa-4.0
diagram:
  summary: "Identify children who need invasive haemodynamic assessment before considering closure."
  topic: Heart and circulation
  status: draft
  drafted: 2026-12-30
  conditions: [{"name": "Ventricular septal defect"}, {"name": "Pulmonary hypertension"}]
  specialties: ["Cardiology", "Paediatrics"]
  systems: ["Cardiovascular system"]
  stages: ["Diagnosis"]
  patients: ["Infants", "Children", "Adolescents"]
  boxes:
    n0: ["ietsi-5337/vsd-pulmonary-cath-1"]
    n1: ["ietsi-5337/vsd-pulmonary-cath-2"]
    n2: ["ietsi-5337/vsd-pulmonary-cath-3"]
    n3: ["ietsi-5337/vsd-pulmonary-cath-4"]
    n4: ["ietsi-5337/vsd-pulmonary-cath-5"]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Pulmonary hypertension with a ventricular septal defect" }
  - { kind: evidence, id: ev, title: Recommendations }
links: []
---

```mermaid
flowchart TD
    n0["Suspected pulmonary<br/>hypertension on imaging or ECG<br/>in a child with a ventricular<br/>septal defect"]
    n1{"Pulmonary to systemic flow<br/>ratio below 1.5, oxygen<br/>saturation below 95 percent or<br/>bidirectional shunt?"}
    n2{"Age over 2 years, genetic<br/>syndrome or heart failure<br/>findings inconsistent with<br/>defect size?"}
    n3["Refer for cardiac<br/>catheterisation to measure<br/>pulmonary resistance and its<br/>ratio to systemic resistance<br/>before assessing closure"]
    n4["Continue defect-specific<br/>assessment with paediatric<br/>cardiology"]
    n0 --> n1
    n1 -->|"Yes"| n3
    n1 -->|"No"| n2
    n2 -->|"Yes"| n3
    n2 -->|"No"| n4
```

Adapted from [EsSalud, IETSI, Peru (2024)](https://repositorio.essalud.gob.pe/handle/20.500.12959/5337) under [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). MedMD selected, translated and redrew these decisions. This draft reflects the cited Peruvian edition.
