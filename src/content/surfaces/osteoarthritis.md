---
title: 'Osteoarthritis'
license: za-ndoh
diagram:
  summary: 'Movement first, tablets second.'
  topic: Bones, joints and pain
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Osteoarthritis' }]
  specialties: [Rheumatology, General practice, Orthopaedics]
  systems: [Musculoskeletal system]
  stages: [Treatment]
  patients: [Adults, Older adults]
  boxes:
    start: [za-msk/o1]
    mov: [za-msk/o1]
    par: [za-msk/o2]
    ibu: [za-msk/o2]
    ami: [za-msk/o2]
    inj: [za-msk/o3]
    op: [za-msk/o3]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Osteoarthritis' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: hip, label: Hip bone, latin: 'os coxae', select: ['TA98BODY:A02.5.01.001'], view: front }
      - { id: femur, label: Thigh bone, latin: 'femur', select: ['TA98BODY:A02.5.04.001'], view: front }
links:
  - { from: 'box:start', to: hip, type: shown-on-body }
  - { from: 'box:start', to: femur, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Joint pain on effort,<br/>short morning stiffness"] --> mov["Exercise, weight loss,<br/>walking aid"]
  mov --> par["Paracetamol"]
  par -->|not enough| ibu["Ibuprofen, if safe"]
  ibu -->|not enough| ami["Amitriptyline<br/>at night"]
  ami -->|not enough| inj["Injection into<br/>the joint"]
  inj -->|not enough| op["Joint replacement?"]
```

Point at a box to see the recommendation behind it.

In older people an anti-inflammatory drug needs stomach protection.
