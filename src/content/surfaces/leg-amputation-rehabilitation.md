---
title: 'Rehabilitation after a leg amputation'
license: us-public-domain
diagram:
  summary: 'From before surgery to walking.'
  topic: Bones, joints and pain
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Limb amputation' }, { name: 'Phantom limb pain' }]
  specialties: [Rehabilitation medicine, Surgery]
  systems: [Musculoskeletal system, Nervous system]
  stages: [Treatment, Follow-up]
  patients: [Adults]
  boxes:
    start: [va-amputation-2024/pre]
    op: [va-amputation-2024/cath, va-amputation-2024/dre]
    reh: [va-amputation-2024/reh, va-amputation-2024/ex]
    ph: [va-amputation-2024/mir]
    mir: [va-amputation-2024/mir, va-amputation-2024/drug]
    sev: [va-amputation-2024/pain]
    pro: [va-amputation-2024/knee, va-amputation-2024/foot]
    life: [va-amputation-2024/oss]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Rehabilitation after a leg amputation' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: tibia, label: Shin bone, latin: 'tibia', select: ['TA98BODY:A02.5.06.001'], view: front }
      - { id: femur, label: Thigh bone, latin: 'femur', select: ['TA98BODY:A02.5.04.001'], view: front }
links:
  - { from: 'box:op', to: tibia, type: shown-on-body }
  - { from: 'box:life', to: femur, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Before surgery: mood, thinking,<br/>smoking; meet a peer"] --> op["Surgery: nerve catheter;<br/>rigid dressing below<br/>the knee"]
  op --> reh["Inpatient rehabilitation:<br/>exercise and walking"]
  reh --> ph{"Phantom pain?"}
  ph -->|yes| mir["Mirror therapy"]
  mir -->|severe and lasting| sev["Nerve catheter with<br/>anaesthetic"]
  ph -->|no| pro["Fit the prosthesis: modern<br/>knee and foot"]
  mir --> pro
  pro --> life["Above the knee: consider<br/>a bone-anchored one"]
```

Point at a box to see the recommendation behind it.

For medicines against phantom pain the evidence was not enough to advise for or against.
