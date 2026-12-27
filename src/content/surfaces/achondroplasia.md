---
title: 'Achondroplasia: care by age'
license: cc-by-4.0
diagram:
  summary: 'What to look for, from birth to adult.'
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Achondroplasia' }]
  specialties: [Paediatrics, Orthopaedics, Medical genetics]
  systems: [Musculoskeletal system]
  stages: [Follow-up]
  patients: [Children, Adolescents, Adults]
  boxes:
    start: [achon-2025/team, achon-2025/chart]
    inf: [achon-2025/mri, achon-2025/sleep]
    press: [achon-2025/op]
    op: [achon-2025/op]
    pos: [achon-2025/pos]
    child: [achon-2025/late]
    leg: [achon-2025/late]
    orth: [achon-2025/late]
    adult: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Achondroplasia: care by age' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: spine, label: Spine, latin: 'columna vertebralis', select: ['TA98BODY:A02.2.00.001'], view: back }
      - { id: skull, label: Skull, latin: 'cranium', select: ['ZA:collection:Cranium'] }
links:
  - { from: 'box:pos', to: spine, type: shown-on-body }
  - { from: 'box:inf', to: skull, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Diagnosis before or after birth:<br/>team, own growth charts"] --> inf["First year: MRI of the skull base,<br/>sleep study"]
  inf --> press{"Pauses in breath, weak<br/>or brisk reflexes?"}
  press -->|yes| op["Surgery to<br/>give room"]
  press -->|no| pos["Support the back; no<br/>sitting too early"]
  op --> pos
  pos --> child["Childhood: ears, hearing, snoring,<br/>weight, school"]
  child --> leg{"Bowed legs with pain, or<br/>legs that tire?"}
  leg -->|yes| orth["Orthopaedic or<br/>spine surgeon"]
  leg -->|no| adult["Adults: narrow spinal canal,<br/>weight, blood pressure"]
```

Point at a box to see the recommendation behind it.

A medicine (vosoritide) can increase growth in children; ask the team. That and the care of adults are general knowledge.
