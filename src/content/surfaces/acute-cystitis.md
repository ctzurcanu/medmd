---
title: "Acute cystitis in women: diagnosis and treatment"
license: cdc-public-domain
diagram:
  summary: "Signs of a simple bladder infection, and the first antibiotics."
  topic: Infections
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: Cystitis }, { name: Urinary tract infections }]
  specialties: [General practice, Gynaecology, Urology]
  systems: [Urinary system]
  stages: [Diagnosis, Treatment]
  patients: [Women]
  boxes:
    start: [cdc-outpatient-2024/cystitis]
    simple: [cdc-outpatient-2024/cystitis-treat]
    other: [cdc-outpatient-2024/cystitis-treat]
    urine: [cdc-outpatient-2024/cystitis]
    rethink: [cdc-outpatient-2024/cystitis]
    res: [cdc-outpatient-2024/cystitis-treat]
    three: [cdc-outpatient-2024/cystitis-treat]
    two: [cdc-outpatient-2024/cystitis-treat]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Acute cystitis in women: diagnosis and treatment" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    model: female-ta98
    items:
      - { id: bladder, label: "Bladder", latin: "vesica urinaria", select: ["TA98FEMALE:A08.3.01.001"], view: front }
links:
  - { from: 'box:start', to: bladder, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Painful, frequent, urgent urination"]
  simple{"Healthy, before menopause, not pregnant?"}
  other(["Outside this guidance: individual plan"])
  urine{"Nitrites or leukocyte esterase in urine?"}
  rethink(["Consider another cause"])
  res{"Local resistance to trimethoprim/ sulfamethoxazole under 20%?"}
  three(["Nitrofurantoin, fosfomycin or trimethoprim/ sulfamethoxazole"])
  two(["Nitrofurantoin or fosfomycin"])
  start --> simple
  simple -->|"no"| other
  simple -->|"yes"| urine
  urine -->|"no"| rethink
  urine -->|"yes"| res
  res -->|"yes"| three
  res -->|"no"| two
```

Fluoroquinolones, such as ciprofloxacin, are kept for when the others do not fit.
