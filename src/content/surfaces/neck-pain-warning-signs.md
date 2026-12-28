---
title: 'Neck pain: warning signs'
license: cc-by-nc-4.0
diagram:
  summary: 'Injury, arteries, spinal cord, infection, cancer.'
  topic: "Bones, joints and pain"
  anamnesis: Warning signs
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Neck pain' }]
  specialties: [General practice, Neurology, Orthopaedics]
  systems: [Musculoskeletal system, Nervous system]
  stages: [Diagnosis]
  patients: [Adults]
  boxes:
    start: [neck-redflags-2024/care]
    inj: [neck-redflags-2024/cspine]
    rule: [neck-redflags-2024/cspine]
    art: [msk-redflags-2025/diss, msk-redflags-2025/cran]
    emer: [msk-redflags-2025/diss]
    cord: [msk-redflags-2025/myel]
    mri: [msk-redflags-2025/myel]
    gen: [msk-redflags-2025/inf, msk-redflags-2025/ca]
    test: [msk-redflags-2025/clus]
    ok: [neck-redflags-2024/none]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Neck pain: warning signs' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: spine, label: Spine, latin: 'columna vertebralis', select: ['TA98BODY:A02.2.00.001'], view: back }
links:
  - { from: 'box:rule', to: spine, type: shown-on-body }
  - { from: 'box:mri', to: spine, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Neck pain"] --> inj{"After an<br/>injury?"}
  inj -->|yes| rule["Canadian C-spine rule:<br/>is a picture needed?"]
  inj -->|no| art{"Sudden severe one-sided pain, dizzy, double<br/>vision, small pupil, drooping lid?"}
  art -->|yes| emer["Emergency: torn neck<br/>artery or bleeding"]
  art -->|no| cord{"Clumsy hands, stiff walk,<br/>bladder trouble?"}
  cord -->|yes| mri["Spinal cord pressed:<br/>MRI soon"]
  cord -->|no| gen{"Fever, weak immunity, earlier cancer,<br/>weight loss, pain at night?"}
  gen -->|several| test["Look for infection<br/>or cancer"]
  gen -->|no| ok["Most likely harmless; but<br/>ask again if it does not heal"]
```

Point at a box to see the recommendation behind it.

MRI and the order of the questions are general knowledge.
