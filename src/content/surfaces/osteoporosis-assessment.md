---
title: 'Osteoporosis: who is at risk of a fracture'
license: cc-by-4.0
diagram:
  summary: 'Fracture risk with FRAX, bone density and what follows.'
  topic: Bones, joints and pain
  status: draft
  drafted: 2026-12-27
  conditions: [{ name: 'Osteoporosis' }, { name: 'Fragility fracture' }]
  specialties: [General practice, Rheumatology, Geriatrics]
  systems: [Musculoskeletal system]
  stages: [Screening, Diagnosis]
  patients: [Adults, Older people]
  boxes:
    start: [nogg-2024/frax]
    vfa: [nogg-2024/vfa]
    risk: [nogg-2024/frax]
    low: [nogg-2024/low, nogg-2024/life]
    mid: [nogg-2024/mid]
    high: [nogg-2024/bis, nogg-2024/cause]
    vh: [nogg-2024/vhigh]
    again: [nogg-2024/mid]
    all: [nogg-2024/life, nogg-2024/falls]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Osteoporosis: who is at risk of a fracture' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: femur, label: Thigh bone, latin: 'femur', select: ['TA98BODY:A02.5.04.001'], view: front }
      - { id: spine, label: Spine, latin: 'columna vertebralis', select: ['TA98BODY:A02.2.00.001'], view: back }
links:
  - { from: 'box:mid', to: femur, type: shown-on-body }
  - { from: 'box:vfa', to: spine, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Woman after menopause or man over 50<br/>with a risk factor: FRAX"] --> risk{"Risk of fracture?"}
  start --> vfa["Height loss of 4 cm, bent spine or steroids:<br/>look for vertebral fractures"]
  risk -->|low| low["Reassure; lifestyle<br/>advice"]
  risk -->|intermediate| mid["Bone density scan"]
  mid --> again["FRAX again with<br/>the scan result"]
  again -->|low| low
  again -->|high| high
  risk -->|high| high["Find causes; offer<br/>treatment"]
  risk -->|very high| vh["Consider a specialist"]
  high --> all["Calcium, vitamin D, exercise,<br/>falls assessment"]
  vh --> all
```

Point at a box to see the recommendation behind it.

Thresholds depend on age and come from the FRAX and NOGG website for the United Kingdom. Next: [treating osteoporosis](../osteoporosis-treatment/).
