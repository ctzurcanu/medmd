---
title: 'Cluster headache'
license: cc-by-4.0
diagram:
  summary: 'Fast referral, treatment of attacks and prevention of the next ones.'
  topic: Brain and nerves
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Cluster headache' }]
  specialties: [General practice, Neurology]
  systems: [Nervous system]
  stages: [Treatment]
  patients: [Adults]
  boxes:
    start: none
    ref: [ehf-headache-2019/cref]
    acute: [ehf-headache-2019/cacute, ehf-headache-2019/cavoid]
    trans: [ehf-headache-2019/ctrans]
    prev: [ehf-headache-2019/cprev]
    type: [ehf-headache-2019/cstop]
    epi: [ehf-headache-2019/cstop]
    chron: [ehf-headache-2019/cstop]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Cluster headache' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: brain, label: Brain, latin: 'encephalon', select: ['ZA:collection:Brain'], view: side }
links:
  - { from: 'box:start', to: brain, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Suspected cluster headache"] --> ref["Fast referral<br/>to a specialist"]
  ref --> acute["Attack: sumatriptan injection<br/>or 100% oxygen by mask"]
  ref --> trans["Bridge: prednisolone or<br/>occipital nerve block"]
  trans --> prev["Prevention: verapamil with<br/>ECG checks; lithium or<br/>topiramate"]
  prev --> type{"Type?"}
  type -->|episodic| epi["Taper off about 2 weeks<br/>after full remission"]
  type -->|chronic| chron["May need long-term<br/>treatment"]
```

Point at a box to see the recommendation behind it.

Prevention starts as early as possible in a new bout. Oral triptans act too slowly to help.
