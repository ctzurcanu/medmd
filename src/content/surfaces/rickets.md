---
title: 'Rickets'
license: cc-by-4.0
diagram:
  summary: 'Bowed legs: vitamin D, calcium or phosphate?'
  topic: Children and adolescents
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Rickets' }]
  specialties: [Paediatrics, Endocrinology]
  systems: [Musculoskeletal system]
  stages: [Diagnosis, Treatment]
  patients: [Children]
  boxes:
    start: none
    lab: [siedp-rickets-2024/lab]
    phos: [siedp-rickets-2024/phos]
    xlh: [siedp-rickets-2024/phos]
    nut: [siedp-rickets-2024/d, siedp-rickets-2024/ca]
    chk: [siedp-rickets-2024/chk]
    heal: [siedp-rickets-2024/chk]
    keep: [siedp-rickets-2024/keep]
    spec: none
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Rickets' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: tibia, label: Shin bone, latin: 'tibia', select: ['TA98BODY:A02.5.06.001'], view: front }
links:
  - { from: 'box:start', to: tibia, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Bowed legs, thick wrists, late<br/>walking: X-ray of the wrist"] --> lab["Calcium, phosphate, alkaline<br/>phosphatase, PTH, vitamin D"]
  lab --> phos{"Low phosphate with normal<br/>calcium and PTH?"}
  phos -->|yes| xlh["Inherited or kidney kind:<br/>specialist, gene test"]
  phos -->|no| nut["Vitamin D for 3 months<br/>and calcium"]
  nut --> chk["Blood and X-ray after<br/>3 months"]
  chk --> heal{"Healing?"}
  heal -->|yes| keep["400 IU a day, from<br/>1 year 600 IU"]
  heal -->|no| spec["Look for a<br/>rare cause"]
```

Point at a box to see the recommendation behind it.

The first signs are general knowledge.
