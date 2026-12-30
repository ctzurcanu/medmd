---
title: "Concurrent TB testing in children and people with HIV"
license: cc-by-nc-sa-3.0-igo
diagram:
  summary: "When to request more than one test at the initial assessment for TB."
  topic: Infections
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Tuberculosis" }, { name: "HIV infection" }]
  specialties: ["Infectious diseases", "Respiratory medicine"]
  systems: ["Respiratory system", "Immune system"]
  stages: ["Diagnosis"]
  patients: ["Adults", "Adolescents", "Children"]
  boxes:
    age: [who-tb-diagnosis-2026/adult-hiv, who-tb-diagnosis-2026/child, who-tb-diagnosis-2026/child-hiv]
    adult: [who-tb-diagnosis-2026/adult-hiv]
    trigger: [who-tb-diagnosis-2026/adult-hiv]
    both: [who-tb-diagnosis-2026/adult-hiv]
    kid: [who-tb-diagnosis-2026/child, who-tb-diagnosis-2026/child-hiv]
    hiv: [who-tb-diagnosis-2026/child, who-tb-diagnosis-2026/child-hiv]
    pair: [who-tb-diagnosis-2026/child]
    triple: [who-tb-diagnosis-2026/child-hiv]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Concurrent TB testing in children and people with HIV" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: lungs, label: "Lungs", select: ["TA98PULMONARY:male:whole"], view: front }
links:
  - { from: 'box:both', to: lungs, type: shown-on-body }
  - { from: 'box:kid', to: lungs, type: shown-on-body }
---

```mermaid
flowchart TD
  age{"Who needs initial TB assessment?"}
  adult["Adult or adolescent with HIV"]
  trigger["TB symptoms, positive screen, serious illness or advanced HIV"]
  both["Respiratory NAAT plus urine LF-LAM"]
  kid["Child with pulmonary TB symptoms or positive screen"]
  hiv{"HIV status?"}
  pair["Respiratory and stool NAATs"]
  triple["Consider both NAATs plus urine LF-LAM"]
  age -->|Adult or adolescent| adult
  age -->|Child| kid
  adult --> trigger
  trigger -->|Any one| both
  kid --> hiv
  hiv -->|Negative or unknown| pair
  hiv -->|Positive| triple
```

These tests are requested together. NAAT refers to a low-complexity automated nucleic acid amplification test. LF-LAM detects a TB antigen in urine. A positive screen or symptoms of pulmonary TB prompt assessment in children regardless of HIV status.
