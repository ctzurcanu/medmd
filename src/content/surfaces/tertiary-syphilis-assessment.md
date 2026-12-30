---
title: "Assessment before treating tertiary syphilis"
license: cdc-public-domain
diagram:
  summary: "How nervous system involvement changes treatment planning for gummas and cardiovascular disease."
  topic: Sexual health
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: "Tertiary syphilis" }]
  specialties: ["Sexual health", "Infectious diseases"]
  systems: ["Cardiovascular system", "Nervous system"]
  stages: ["Diagnosis", "Treatment"]
  patients: ["Adults", "Adolescents"]
  boxes:
    presentation: [cdc-tertiary-syphilis-2021/tertiary-workup]
    hiv: [cdc-tertiary-syphilis-2021/tertiary-workup]
    workup: [cdc-tertiary-syphilis-2021/tertiary-workup]
    neuro: [cdc-tertiary-syphilis-2021/tertiary-neuro]
    neuroCare: [cdc-tertiary-syphilis-2021/tertiary-neuro]
    complex: [cdc-tertiary-syphilis-2021/tertiary-regimen]
    expert: [cdc-tertiary-syphilis-2021/tertiary-regimen]
    usual: [cdc-tertiary-syphilis-2021/tertiary-regimen]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: "Assessment before treating tertiary syphilis" }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: aorta, label: "Aorta", select: ["ZA:collection:Aorta"], view: front }
      - { id: meninges, label: "Meninges", select: ["ZA:collection:Meninges"], view: front }
links:
  - { from: 'box:presentation', to: aorta, type: shown-on-body }
  - { from: 'box:workup', to: meninges, type: shown-on-body }
---

```mermaid
flowchart TD
  presentation["Gummas or cardiovascular syphilis"]
  hiv["Test for HIV and offer PrEP if negative"]
  workup["Review neurological findings and cerebrospinal fluid"]
  neuro{"Evidence of neurosyphilis or abnormal spinal fluid?"}
  neuroCare["Use a neurosyphilis regimen"]
  complex{"Cardiovascular disease or penicillin allergy?"}
  expert["Consult infectious diseases"]
  usual["Three weekly doses of benzathine penicillin G"]
  presentation --> hiv
  presentation --> workup
  workup --> neuro
  neuro -->|Yes| neuroCare
  neuro -->|No| complex
  complex -->|Yes| expert
  complex -->|No| usual
```

This chart is for patients with gummas or cardiovascular syphilis. Involve an infectious disease specialist in cardiovascular cases or penicillin allergy. Some specialists use a neurosyphilis regimen for cardiovascular disease even with normal cerebrospinal fluid.
