---
title: 'Screening for adolescent idiopathic scoliosis'
license: uspstf
diagram:
  summary: 'Separate symptoms and visible deformity from screening and distinguish trunk rotation from the spinal curve measured on X-ray.'
  topic: 'Children and adolescents'
  status: draft
  drafted: 2026-12-30
  conditions: [{ name: 'Adolescent idiopathic scoliosis' }]
  specialties: [Paediatrics, Orthopaedics]
  systems: [Musculoskeletal system]
  stages: [Screening]
  patients: [Children, Adolescents]
  boxes:
    start: [uspstf-scoliosis-2018/scope]
    signs: [uspstf-scoliosis-2018/scope]
    assess: [uspstf-scoliosis-2018/scope]
    evidence: [uspstf-scoliosis-2018/evidence]
    test: [uspstf-scoliosis-2018/screen]
    xray: [uspstf-scoliosis-2018/confirm]
    measure: [uspstf-scoliosis-2018/confirm]
columns:
  - kind: text
    id: tx
    title: Diagram
    items:
      - { id: body, body: true, title: 'Screening for adolescent idiopathic scoliosis' }
  - { kind: evidence, id: ev, title: Recommendations }
  - kind: anatomy
    id: an
    title: Anatomy
    items:
      - { id: spine, label: Spine, select: ['TA98BODY:A02.2.00.001'], view: back }
links:
  - { from: 'box:test', to: spine, type: shown-on-body }
  - { from: 'box:xray', to: spine, type: shown-on-body }
---

```mermaid
flowchart TD
  start["Young person aged 10 to 18"] --> signs{"Pain, breathing difficulty,<br/>visible curve or abnormal imaging?"}
  signs -->|Yes| assess(["Assess the presenting problem"])
  signs -->|No| evidence["Long-term benefit of routine<br/>screening is uncertain"]
  evidence -->|If screening| test["Inspect during forward bending<br/>and consider a scoliometer"]
  test -->|Suspected scoliosis| xray["Confirm on radiographs"]
  xray --> measure(["Measure Cobb angle and<br/>assess skeletal maturity"])
```

Many programmes use a trunk rotation threshold of 5° to 7° to consider radiography. The separate Cobb angle on a radiograph must reach at least 10° for scoliosis.
