---
title: 'Neuromyelitis optica (NMOSD)'
license: cc-by-4.0
diagram:
  summary: 'Attacks on the eye nerve and the spinal cord.'
  topic: Brain and nerves
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Neuromyelitis optica spectrum disorder' }]
  specialties: [Neurology]
  systems: [Nervous system]
  stages: [Diagnosis, Treatment]
  patients: [Adults]
  boxes:
    start: none
    now: [br-nmosd-2025/attack]
    pex: [br-nmosd-2025/pex]
    ab: [br-nmosd-2025/aqp]
    nmo: [br-nmosd-2025/centre]
    mog: [br-nmosd-2025/aqp]
    vac: [br-nmosd-2025/vac]
    rtx: [br-nmosd-2025/rtx]
    preg: [br-nmosd-2025/preg]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Neuromyelitis optica (NMOSD)' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: spine, label: Spine, latin: 'columna vertebralis', select: ['TA98BODY:A02.2.00.001'], view: back }
      - { id: eyes, label: Eyes, latin: 'bulbi oculi', select: ['LOCAL:bilateral-eyes'], view: front }
links:
  - { from: 'box:start', to: spine, type: shown-on-body }
  - { from: 'box:start', to: eyes, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Loss of sight, weak legs, or days<br/>of hiccups and vomiting"] --> now["MRI; methylprednisolone 1 g a day,<br/>at once"]
  now --> pex["Add plasma exchange early, above<br/>all when severe"]
  pex --> ab{"AQP4<br/>antibodies?"}
  ab -->|yes| nmo["NMOSD:<br/>special centre"]
  ab -->|no| mog["Test MOG antibodies;<br/>think of multiple sclerosis"]
  nmo --> vac["Vaccinate"]
  vac --> rtx["Prevent attacks for years:<br/>rituximab or newer antibodies"]
  rtx --> preg["Wish for a child:<br/>plan the medicine first"]
```

Point at a box to see the recommendation behind it.

First signs, MRI and the newer antibodies are general knowledge.
