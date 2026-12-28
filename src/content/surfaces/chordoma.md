---
title: 'Chordoma'
license: nci-text
diagram:
  summary: 'A slow tumour from the skull to the tail bone.'
  topic: Cancer
  status: draft
  drafted: 2026-12-28
  conditions: [{ name: 'Chordoma' }]
  specialties: [Oncology, Neurosurgery, Orthopaedics]
  systems: [Musculoskeletal system, Nervous system]
  stages: [Diagnosis, Treatment]
  patients: [Children, Adults]
  boxes:
    start: [nci-chordoma/a]
    test: [nci-chordoma/b]
    plan: [nci-chordoma/b]
    safe: [nci-chordoma/c]
    all: [nci-chordoma/c]
    part: [nci-chordoma/c]
    rad: [nci-chordoma/d]
    fu: [nci-chordoma/e]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Chordoma' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: spine, label: Spine, latin: 'columna vertebralis', select: ['TA98BODY:A02.2.00.001'], view: back }
      - { id: sacrum, label: Sacrum, latin: 'os sacrum', select: ['ZA:Sacrum'], view: back }
      - { id: skull, label: Skull, latin: 'cranium', select: ['ZA:collection:Cranium'] }
links:
  - { from: 'box:start', to: spine, type: shown-on-body }
  - { from: 'box:start', to: sacrum, type: shown-on-body }
  - { from: 'box:rad', to: skull, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Pain at the tail bone or neck for months,<br/>double vision, trouble with the bladder"] --> test["MRI of the<br/>whole spine"]
  test --> plan["Biopsy planned by the surgeon<br/>who will operate"]
  plan --> safe{"Can all be<br/>removed safely?"}
  safe -->|yes| all["Remove it<br/>in one piece"]
  safe -->|no| part["Remove what<br/>is safe"]
  all --> rad["Radiation, near the skull<br/>with protons"]
  part --> rad
  rad --> fu["MRI for many years: it<br/>often returns late"]
```

Point at a box to see the recommendation behind it.

The options are lists, not a ranking: a cancer team chooses with the patient. Who does the biopsy, removal in one piece and late return are general knowledge. The page is about children; adults are treated much the same.
